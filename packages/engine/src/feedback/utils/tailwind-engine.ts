export interface ToolbarState {
    tag: string;
    status: string;
    width: string;
    height: string;
    minWidth: string;
    minHeight: string;
    maxWidth: string;
    maxHeight: string;
    display: string;
    flexDirection: string;
    flexWrap: string;
    alignItems: string;
    justifyContent: string;
    alignContent: string;
    rowGap: string;
    columnGap: string;
    padding: string;
    paddingTop: string;
    paddingRight: string;
    paddingBottom: string;
    paddingLeft: string;
    margin: string;
    marginTop: string;
    marginRight: string;
    marginBottom: string;
    marginLeft: string;
    borderRadius: string;
    typographyCategory: string;
    fontFamily: string;
    fontSize: string;
    fontWeight: string;
    lineHeight: string;
    letterSpacing: string;
    textAlign: string;
    textDecoration: string;
    fontStyle: string;
    textTransform: string;
    backgroundColor: string;
    textColor: string;
    borderColor: string;
    borderStyle: string;
    borderWidth: string;
    shadow: string;
    src?: string;
    target?: string;
}

export const INITIAL_STATE: ToolbarState = {
    tag: 'div',
    status: 'default',
    width: '', height: '', minWidth: '', minHeight: '', maxWidth: '', maxHeight: '',
    display: '', flexDirection: 'row', flexWrap: 'nowrap',
    alignItems: 'stretch', justifyContent: 'flex-start', alignContent: 'stretch',
    rowGap: '', columnGap: '',
    padding: '', paddingTop: '', paddingRight: '', paddingBottom: '', paddingLeft: '',
    margin: '', marginTop: '', marginRight: '', marginBottom: '', marginLeft: '',
    borderRadius: '',
    typographyCategory: 'none', fontFamily: '', fontSize: '', fontWeight: '', lineHeight: '', letterSpacing: '',
    textAlign: 'left', textDecoration: 'none', fontStyle: 'normal', textTransform: 'none',
    backgroundColor: '', textColor: '',
    borderColor: '', borderStyle: 'none', borderWidth: '',
    shadow: '',
};

export function parseClasses(className: string, tagName: string): ToolbarState {
    const state = { ...INITIAL_STATE, tag: tagName.toLowerCase() };
    if (!className) return state;
    const classes = className.split(/\s+/).filter(Boolean);

    const extractExact = (cls: string, prefix: string) => {
        const parts = cls.split(':');
        const main = parts[parts.length - 1];
        if (main === prefix) return 'default';
        if (main.startsWith(prefix + '-')) return main.slice(prefix.length + 1);
        if (main.startsWith(prefix)) return main.slice(prefix.length);
        return null;
    };

    classes.forEach(c => {
        const parts = c.split(':');
        const main = parts[parts.length - 1];

        if (['block', 'flex', 'grid', 'inline-flex', 'none', 'hidden'].includes(main)) {
            state.display = main;
        }

        const width = extractExact(c, 'w'); if (width) state.width = width;
        const height = extractExact(c, 'h'); if (height) state.height = height;
        const minW = extractExact(c, 'min-w'); if (minW) state.minWidth = minW;
        const maxW = extractExact(c, 'max-w'); if (maxW) state.maxWidth = maxW;

        if (main.startsWith('flex-')) {
            const val = main.slice(5);
            if (['row', 'col', 'row-reverse', 'col-reverse'].includes(val)) state.flexDirection = val;
            if (['wrap', 'nowrap', 'wrap-reverse'].includes(val)) state.flexWrap = val;
        }

        const items = extractExact(c, 'items'); if (items) state.alignItems = items;
        const justify = extractExact(c, 'justify'); if (justify) state.justifyContent = justify;

        const p = extractExact(c, 'p'); if (p) state.padding = p;
        const pt = extractExact(c, 'pt'); if (pt) state.paddingTop = pt;
        const pr = extractExact(c, 'pr'); if (pr) state.paddingRight = pr;
        const pb = extractExact(c, 'pb'); if (pb) state.paddingBottom = pb;
        const pl = extractExact(c, 'pl'); if (pl) state.paddingLeft = pl;

        const m = extractExact(c, 'm'); if (m) state.margin = m;
        const mt = extractExact(c, 'mt'); if (mt) state.marginTop = mt;
        const mr = extractExact(c, 'mr'); if (mr) state.marginRight = mr;
        const mb = extractExact(c, 'mb'); if (mb) state.marginBottom = mb;
        const ml = extractExact(c, 'ml'); if (ml) state.marginLeft = ml;

        const gap = extractExact(c, 'gap'); if (gap) { state.rowGap = gap; state.columnGap = gap; }
        const rgap = extractExact(c, 'gap-y'); if (rgap) state.rowGap = rgap;
        const cgap = extractExact(c, 'gap-x'); if (cgap) state.columnGap = cgap;

        const rounded = extractExact(c, 'rounded'); if (rounded) state.borderRadius = rounded;

        const bgColor = extractExact(c, 'bg');
        if (bgColor && !['auto', 'cover', 'contain', 'no-repeat'].includes(bgColor)) {
            state.backgroundColor = bgColor.replace(/^\[|\]$/g, '');
        }

        const borderW = extractExact(c, 'border');
        if (borderW) {
            if (!isNaN(parseInt(borderW))) state.borderWidth = borderW;
            else if (borderW !== 'none') state.borderColor = borderW.replace(/^\[|\]$/g, '');
        }

        const textC = extractExact(c, 'text');
        if (textC) {
            if (['left', 'center', 'right', 'justify'].includes(textC)) state.textAlign = textC;
            else if (['xs', 'sm', 'base', 'lg', 'xl', '2xl'].some(s => textC.startsWith(s)) || textC.startsWith('[')) state.fontSize = textC.replace(/^\[|\]$/g, '');
            else state.textColor = textC.replace(/^\[|\]$/g, '');
        }

        const textW = extractExact(c, 'font'); if (textW) state.fontWeight = textW;
    });
    return state;
}

export function buildClasses(state: ToolbarState, originalClasses: string): string {
    const rawClasses = originalClasses.split(/\s+/).filter(Boolean);
    const managedPrefixes = [
        'w-', 'h-', 'min-w-', 'max-w-', 'flex-', 'items-', 'justify-', 'content-',
        'p-', 'pt-', 'pr-', 'pb-', 'pl-', 'm-', 'mt-', 'mr-', 'mb-', 'ml-',
        'text-', 'font-', 'bg-', 'rounded-', 'border-', 'shadow-', 'gap-'
    ];
    const currentStatus = state.status === 'default' ? '' : `${state.status}:`;
    const remainingClasses = rawClasses.filter(c => {
        const parts = c.split(':');
        const modifier = parts.length > 1 ? parts.slice(0, -1).join(':') + ':' : '';
        const main = parts[parts.length - 1];
        const isDisplay = ['block', 'flex', 'grid', 'inline-flex', 'none', 'hidden'].includes(main);
        if (modifier === currentStatus) {
            const isManaged = managedPrefixes.some(p => main.startsWith(p)) || isDisplay;
            return !isManaged;
        }
        return true;
    });
    const newClasses: string[] = [...remainingClasses];
    const p = currentStatus;
    if (state.display) newClasses.push(`${p}${state.display}`);
    if (state.display.includes('flex')) {
        if (state.flexDirection) newClasses.push(`${p}flex-${state.flexDirection}`);
        if (state.flexWrap && state.flexWrap !== 'nowrap') newClasses.push(`${p}flex-${state.flexWrap}`);
        if (state.alignItems) newClasses.push(`${p}items-${state.alignItems}`);
        if (state.justifyContent) newClasses.push(`${p}justify-${state.justifyContent}`);
        if (state.rowGap === state.columnGap && state.rowGap) newClasses.push(`${p}gap-${state.rowGap}`);
        else {
            if (state.rowGap) newClasses.push(`${p}gap-y-${state.rowGap}`);
            if (state.columnGap) newClasses.push(`${p}gap-x-${state.columnGap}`);
        }
    }
    if (state.width) newClasses.push(`${p}w-${state.width}`);
    if (state.height) newClasses.push(`${p}h-${state.height}`);
    if (state.minWidth) newClasses.push(`${p}min-w-${state.minWidth}`);
    if (state.maxWidth) newClasses.push(`${p}max-w-${state.maxWidth}`);
    if (state.padding) newClasses.push(`${p}p-${state.padding}`);
    else {
        if (state.paddingTop) newClasses.push(`${p}pt-${state.paddingTop}`);
        if (state.paddingRight) newClasses.push(`${p}pr-${state.paddingRight}`);
        if (state.paddingBottom) newClasses.push(`${p}pb-${state.paddingBottom}`);
        if (state.paddingLeft) newClasses.push(`${p}pl-${state.paddingLeft}`);
    }
    if (state.margin) newClasses.push(`${p}m-${state.margin}`);
    else {
        if (state.marginTop) newClasses.push(`${p}mt-${state.marginTop}`);
        if (state.marginRight) newClasses.push(`${p}mr-${state.marginRight}`);
        if (state.marginBottom) newClasses.push(`${p}mb-${state.marginBottom}`);
        if (state.marginLeft) newClasses.push(`${p}ml-${state.marginLeft}`);
    }
    if (state.borderRadius) {
        const r = state.borderRadius === 'default' ? '' : `-${state.borderRadius}`;
        newClasses.push(`${p}rounded${r}`);
    }
    if (state.backgroundColor) {
        const val = state.backgroundColor.startsWith('#') ? `[${state.backgroundColor}]` : state.backgroundColor;
        newClasses.push(`${p}bg-${val}`);
    }
    if (state.borderWidth) newClasses.push(`${p}border-${state.borderWidth}`);
    if (state.borderColor) {
        const val = state.borderColor.startsWith('#') ? `[${state.borderColor}]` : state.borderColor;
        newClasses.push(`${p}border-${val}`);
    }
    if (state.borderStyle && state.borderStyle !== 'none') newClasses.push(`${p}border-${state.borderStyle}`);
    if (state.shadow) newClasses.push(`${p}shadow-${state.shadow}`);
    if (state.fontSize) newClasses.push(`${p}text-${state.fontSize}`);
    if (state.fontWeight) newClasses.push(`${p}font-${state.fontWeight}`);
    if (state.textColor) {
        const val = state.textColor.startsWith('#') ? `[${state.textColor}]` : state.textColor;
        newClasses.push(`${p}text-${val}`);
    }
    if (state.textAlign) newClasses.push(`${p}text-${state.textAlign}`);
    return Array.from(new Set(newClasses.filter(Boolean))).join(' ');
}
