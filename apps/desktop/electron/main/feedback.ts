import { ipcMain, shell } from 'electron'
import { exec } from 'child_process'
import fs from 'fs'
import path from 'path'

export function setupFeedbackHandler() {
    const PROJECT_ROOT = 'c:\\Users\\OMAR\\Desktop\\Nexus-AI'
    const FEEDBACK_PATH = path.join(PROJECT_ROOT, '.trae', 'dev', 'comments.json')

    // Watch for file changes to notify renderer
    let watcher: fs.FSWatcher | null = null;

    function startWatcher(webContents: Electron.WebContents) {
        if (watcher) watcher.close();

        try {
            watcher = fs.watch(FEEDBACK_PATH, (eventType) => {
                if (eventType === 'change') {
                    console.log('[Feedback] File changed, notifying renderer...')
                    webContents.send('feedback-changed')
                }
            })
        } catch (e) {
            console.error('[Feedback] Watcher error:', e)
        }
    }

    ipcMain.handle('save-comments', async (event, feedback: any[]) => {
        try {
            if (!watcher) startWatcher(event.sender);
            console.log('[Feedback] Saving to:', FEEDBACK_PATH)

            const dir = path.dirname(FEEDBACK_PATH)
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true })
            }

            fs.writeFileSync(FEEDBACK_PATH, JSON.stringify(feedback, null, 2))
            return { success: true }
        } catch (error) {
            console.error('[Feedback] Save Error:', error)
            return { success: false, error }
        }
    })

    ipcMain.handle('load-comments', async () => {
        try {
            if (fs.existsSync(FEEDBACK_PATH)) {
                const data = fs.readFileSync(FEEDBACK_PATH, 'utf-8')
                return JSON.parse(data)
            }
            return []
        } catch (error) {
            console.error('[Feedback] Load Error:', error)
            return []
        }
    })

    ipcMain.handle('apply-tailwind-change', async (_, { filePath, line, tagName, newClasses }: { filePath: string, line: number, tagName: string, newClasses: string }) => {
        try {
            const fullPath = path.isAbsolute(filePath) ? filePath : path.join(PROJECT_ROOT, filePath)
            if (!fs.existsSync(fullPath)) return { success: false, error: 'File not found' }

            const content = fs.readFileSync(fullPath, 'utf-8')
            const lines = content.split('\n')

            // 1-indexed to 0-indexed
            let targetIdx = line - 1

            // FUZZY VERIFICATION: Check if the tag at this line matches. 
            // If not, look +/- 5 lines for a match.
            const tagRegex = new RegExp(`<${tagName}\\b`, 'i');

            if (!lines[targetIdx] || !tagRegex.test(lines[targetIdx])) {
                console.log(`[Feedback] Line drift detected at ${line}. Searching neighborhood...`)
                let found = false
                for (let offset = 1; offset <= 5; offset++) {
                    if (lines[targetIdx + offset] && tagRegex.test(lines[targetIdx + offset])) {
                        targetIdx += offset
                        found = true
                        break
                    }
                    if (lines[targetIdx - offset] && tagRegex.test(lines[targetIdx - offset])) {
                        targetIdx -= offset
                        found = true
                        break
                    }
                }
                if (!found) {
                    console.error(`[Feedback] Could not find tag <${tagName}> near line ${line}`)
                    return { success: false, error: `Element <${tagName}> moved too far or deleted.` }
                }
                console.log(`[Feedback] Recovered! Target found at line ${targetIdx + 1}`)
            }

            const lineContent = lines[targetIdx]
            const classNameRegex = /className=(["'])(.*?)\1|className=\{([`"'])(.*?)\3\}/

            if (classNameRegex.test(lineContent)) {
                lines[targetIdx] = lineContent.replace(classNameRegex, (match, q1, val1, q2, val2) => {
                    const quote = q1 || q2
                    const prefix = match.startsWith('className={') ? 'className={' : 'className='
                    const suffix = match.startsWith('className={') ? '}' : ''
                    return `${prefix}${quote}${newClasses}${quote}${suffix}`
                })
            } else {
                lines[targetIdx] = lineContent.replace(new RegExp(`(<${tagName})\\b`, 'i'), `$1 className="${newClasses}"`)
            }

            fs.writeFileSync(fullPath, lines.join('\n'))
            return { success: true }
        } catch (error) {
            console.error('[Feedback] Tailwind Apply Error:', error)
            return { success: false, error }
        }
    })

    ipcMain.handle('open-in-code', async (_, { filePath, line, column }: { filePath: string, line?: number, column?: number }) => {
        try {
            const IDE_PATH = `"C:\\Users\\OMAR\\AppData\\Local\\Programs\\TRAE\\TRAE.exe"`
            const fullPath = path.isAbsolute(filePath) ? filePath : path.join(PROJECT_ROOT, filePath)

            // Try opening via URI Protocol first 
            // We append a range to try and select the entire line (col 1 to 500)
            const uri = `TRAE://file/${fullPath.replace(/\\/g, '/')}:${line || 1}:1:${line || 1}:500`
            console.log('[Feedback] Opening via URI:', uri)

            try {
                await shell.openExternal(uri)
                return { success: true }
            } catch (uriError) {
                console.warn('[Feedback] URI Open failed, falling back to CLI:', uriError)

                // Fallback to CLI -g which the user confirmed works
                const location = `${fullPath}${line ? `:${line}${column ? `:${column}` : ''}` : ''}`
                const command = `${IDE_PATH} -g "${location}"`

                exec(command, (error) => {
                    if (error) console.error('[Feedback] IDE CLI Open Error:', error)
                })
            }

            return { success: true }
        } catch (error) {
            console.error('[Feedback] Open Error:', error)
            return { success: false }
        }
    })
}
