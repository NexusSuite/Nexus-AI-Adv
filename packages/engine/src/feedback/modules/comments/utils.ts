export const getSourceInfo = (el: HTMLElement) => {
    let current: HTMLElement | null = el;

    while (current) {
        const rawPath = current.getAttribute('data-n-path');
        const rawLine = current.getAttribute('data-n-line');

        if (rawPath && (rawPath.includes('/') || rawPath.includes('\\') || rawPath.includes('.'))) {
            return {
                filePath: rawPath,
                line: rawLine ? parseInt(rawLine) : 1,
                column: 0
            };
        }
        current = current.parentElement;
    }

    current = el;
    while (current) {
        const fiberKey = Object.keys(current).find(k => k.startsWith('__reactFiber$'));
        if (fiberKey) {
            let fiber = (current as any)[fiberKey];
            while (fiber) {
                const debug = fiber._debugSource || fiber._debugOwner?._debugSource;
                if (debug && debug.fileName && (debug.fileName.includes('/') || debug.fileName.includes('\\'))) {
                    return {
                        filePath: debug.fileName,
                        line: debug.lineNumber,
                        column: debug.columnNumber || 0
                    };
                }
                fiber = fiber.return;
            }
        }
        current = current.parentElement;
    }

    return undefined;
}

export interface ElementMetadata {
    type: 'component' | 'layout' | 'text' | 'input' | 'button' | 'image' | 'element';
    name: string;
    isComponent: boolean;
}

export function getElementMetadata(el: HTMLElement): ElementMetadata {
    const tagName = el.tagName.toLowerCase();
    let name = tagName;
    let isComponent = false;

    // 1. Strict Component Detection
    // A "Component" must either have a data-oid (our system) OR be a custom element,
    // OR have a React Fiber with a valid component name that isn't a native HTML tag.
    const oid = el.getAttribute('data-oid');
    if (oid) {
        isComponent = true;
        name = oid.split(':').pop() || oid;
    } else {
        const fiberKey = Object.keys(el).find(k => k.startsWith('__reactFiber$'));
        if (fiberKey) {
            let fiber = (el as any)[fiberKey];
            
            // Look for the nearest functional/class component owner
            while (fiber) {
                const fiberType = fiber.type;
                if (typeof fiberType === 'function' || (typeof fiberType === 'object' && fiberType !== null)) {
                    const compName = fiberType.displayName || fiberType.name || fiberType.render?.displayName || fiberType.render?.name;
                    
                    // If we found a name and it's NOT a native tag name, it's a component
                    if (compName && !['div', 'span', 'p', 'button', 'a', 'img', 'svg', 'section', 'main', 'nav', 'header', 'footer', 'aside', 'article'].includes(compName.toLowerCase())) {
                        // Check if this fiber actually corresponds to this specific element or is just an owner
                        // If the fiber's stateNode is this element, it's likely the component that rendered it
                        if (fiber.stateNode === el) {
                            name = compName;
                            isComponent = true;
                            break;
                        }
                    }
                }
                fiber = fiber.return;
            }
        }
    }

    // 2. Categorize Type based on STRICT rules
    let type: ElementMetadata['type'] = 'element';
    
    if (isComponent) {
        type = 'component';
    } else if (['div', 'section', 'main', 'aside', 'nav', 'article', 'header', 'footer'].includes(tagName)) {
        type = 'layout';
    } else if (['p', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'label', 'b', 'i', 'strong', 'em'].includes(tagName)) {
        type = 'text';
    } else if (['input', 'select', 'textarea'].includes(tagName)) {
        type = 'input';
    } else if (tagName === 'button') {
        type = 'button';
    } else if (['img', 'svg', 'video', 'canvas'].includes(tagName)) {
        type = 'image';
    }

    return { type, name, isComponent };
}

/**
 * Generates a unique "DNA" fingerprint for an element to ensure 100% precision.
 * Combines Tag Tree, Sibling Index, and OID.
 */
export function getElementFingerprint(el: HTMLElement): string {
    const path: string[] = [];
    let current: HTMLElement | null = el;

    while (current && current.nodeType === Node.ELEMENT_NODE) {
        let selector = current.nodeName.toLowerCase();

        // 1. If it has a data-oid, include it
        const oid = current.getAttribute('data-oid');
        if (oid) {
            selector += `[data-oid="${oid}"]`;
        }

        // 2. Identify by index among siblings of same type
        const index = getSiblingIndex(current);
        if (index > 0) {
            selector += `:nth-of-type(${index + 1})`;
        }

        path.unshift(selector);

        // Break early if we hit a unique ID or at least something with data-oid
        if (current.id) {
            path[0] = `#${current.id}`;
            break;
        }

        current = current.parentElement;
        if (!current || current === document.body) break;
    }

    return path.join(' > ');
}

function getSiblingIndex(el: HTMLElement): number {
    let index = 0;
    let sibling = el.previousElementSibling;
    while (sibling) {
        if (sibling.nodeName === el.nodeName) {
            index++;
        }
        sibling = sibling.previousElementSibling;
    }
    return index;
}

export function findElementByFingerprint(fingerprint: string): HTMLElement | null {
    if (!fingerprint) return null;
    try {
        return document.querySelector(fingerprint) as HTMLElement;
    } catch (e) {
        console.warn('[Nexus] Fingerprint resolution failed:', fingerprint);
        return null;
    }
}
