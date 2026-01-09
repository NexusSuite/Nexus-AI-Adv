import { app, BrowserWindow, Tray, Menu, nativeImage } from 'electron'
import { electronApp, optimizer } from '@electron-toolkit/utils'
import { createAppWindow } from './app'
import { setupFeedbackHandler } from './feedback'
import iconPath from '@/app/assets/icon.png?asset'

setupFeedbackHandler()

let tray: Tray | null = null
let mainWindow: BrowserWindow | null = null
let isQuitting = false

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Create app window
  mainWindow = createAppWindow()

  // Create Tray Icon
  // Ensure we have a valid icon path. 
  // If iconPath is not a valid fs path (e.g. if vite magic makes it weird), 
  // we might need path.join, but usually ?asset returns a valid path in main process build.
  const icon = nativeImage.createFromPath(iconPath)
  tray = new Tray(icon)
  tray.setToolTip('Nexus Brain')

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Show/Hide',
      click: () => {
        if (mainWindow) {
          if (mainWindow.isVisible()) {
            mainWindow.hide()
          } else {
            mainWindow.show()
          }
        }
      }
    },
    { type: 'separator' },
    {
      label: 'Quit',
      click: () => {
        isQuitting = true
        app.quit()
      }
    }
  ])

  tray.setContextMenu(contextMenu)

  // Toggle on click
  tray.on('click', () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.hide()
      } else {
        mainWindow.show()
      }
    }
  })

  // Prevent closing, hide instead
  // This handles the "X" button on the window titlebar
  mainWindow.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault()
      mainWindow?.hide()
      return false
    }
    return true
  })

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) {
      mainWindow = createAppWindow()
      // Re-attach close handler if window was recreated
      mainWindow.on('close', (event) => {
        if (!isQuitting) {
          event.preventDefault()
          mainWindow?.hide()
          return false
        }
        return true
      })
    } else {
      // If window exists but might be hidden, show it
      mainWindow?.show()
    }
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    // We only quit if explicit quit action was taken
    if (isQuitting) {
      app.quit()
    }
  }
})

// Ensure isQuitting is true before quitting
app.on('before-quit', () => {
  isQuitting = true
})

// In this file, you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
