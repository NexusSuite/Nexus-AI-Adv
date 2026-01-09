"use strict";
const electron = require("electron");
const utils = require("@electron-toolkit/utils");
const path = require("path");
const url = require("url");
const zod = require("zod");
const preload = require("@electron-toolkit/preload");
const child_process = require("child_process");
const fs = require("fs");
const iconPath = path.join(__dirname, "./chunks/icon-CGaRmsny.png");
function registerResourcesProtocol() {
  electron.protocol.handle("res", async (request) => {
    try {
      const url$1 = new URL(request.url);
      const fullPath = path.join(url$1.hostname, url$1.pathname.slice(1));
      const filePath = path.join(__dirname, "../../resources", fullPath);
      return electron.net.fetch(url.pathToFileURL(filePath).toString());
    } catch (error) {
      console.error("Protocol error:", error);
      return new Response("Resource not found", { status: 404 });
    }
  });
}
const windowIpcSchema = {
  "window-init": {
    args: zod.z.tuple([]),
    return: zod.z.object({
      width: zod.z.number(),
      height: zod.z.number(),
      minimizable: zod.z.boolean(),
      maximizable: zod.z.boolean(),
      platform: zod.z.string()
    })
  },
  "window-is-minimizable": {
    args: zod.z.tuple([]),
    return: zod.z.boolean()
  },
  "window-is-maximizable": {
    args: zod.z.tuple([]),
    return: zod.z.boolean()
  },
  "window-minimize": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "window-maximize": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "window-close": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "window-maximize-toggle": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  // Web content operations
  "web-undo": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-redo": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-cut": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-copy": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-paste": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-delete": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-select-all": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-reload": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-force-reload": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-toggle-devtools": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-actual-size": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-zoom-in": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-zoom-out": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-toggle-fullscreen": {
    args: zod.z.tuple([]),
    return: zod.z.void()
  },
  "web-open-url": {
    args: zod.z.tuple([zod.z.string()]),
    return: zod.z.void()
  }
};
const appIpcSchema = {
  version: {
    args: zod.z.tuple([]),
    return: zod.z.string()
  }
};
const ipcSchemas = {
  ...windowIpcSchema,
  ...appIpcSchema
};
const validateArgs = (channel, args) => {
  return ipcSchemas[channel].args.parse(args);
};
const validateReturn = (channel, data) => {
  return ipcSchemas[channel].return.parse(data);
};
const handle = (channel, handler) => {
  electron.ipcMain.handle(channel, async (_, ...args) => {
    try {
      const validatedArgs = validateArgs(channel, args);
      const result = await handler(...validatedArgs);
      return validateReturn(channel, result);
    } catch (error) {
      console.error(`IPC Error in ${String(channel)}:`, error);
      throw error;
    }
  });
};
const registerWindowHandlers = (window) => {
  handle("window-init", () => {
    const { width, height } = window.getBounds();
    const minimizable = window.isMinimizable();
    const maximizable = window.isMaximizable();
    const platform = preload.electronAPI.process.platform;
    return { width, height, minimizable, maximizable, platform };
  });
  handle("window-is-minimizable", () => window.isMinimizable());
  handle("window-is-maximizable", () => window.isMaximizable());
  handle("window-minimize", () => window.minimize());
  handle("window-maximize", () => window.maximize());
  handle("window-close", () => window.close());
  handle("window-maximize-toggle", () => window.isMaximized() ? window.unmaximize() : window.maximize());
  const webContents = window.webContents;
  handle("web-undo", () => webContents.undo());
  handle("web-redo", () => webContents.redo());
  handle("web-cut", () => webContents.cut());
  handle("web-copy", () => webContents.copy());
  handle("web-paste", () => webContents.paste());
  handle("web-delete", () => webContents.delete());
  handle("web-select-all", () => webContents.selectAll());
  handle("web-reload", () => webContents.reload());
  handle("web-force-reload", () => webContents.reloadIgnoringCache());
  handle("web-toggle-devtools", () => webContents.toggleDevTools());
  handle("web-actual-size", () => webContents.setZoomLevel(0));
  handle("web-zoom-in", () => webContents.setZoomLevel(webContents.zoomLevel + 0.5));
  handle("web-zoom-out", () => webContents.setZoomLevel(webContents.zoomLevel - 0.5));
  handle("web-toggle-fullscreen", () => window.setFullScreen(!window.fullScreen));
  handle("web-open-url", (url2) => electron.shell.openExternal(url2));
};
const registerAppHandlers = (app) => {
  handle("version", () => app.getVersion());
};
function createAppWindow() {
  registerResourcesProtocol();
  const mainWindow2 = new electron.BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    show: false,
    backgroundColor: "#09090b",
    icon: iconPath,
    frame: false,
    titleBarStyle: "hiddenInset",
    title: "Nexus Brain",
    maximizable: true,
    resizable: true,
    webPreferences: {
      preload: path.join(__dirname, "../preload/preload.js"),
      sandbox: false
    }
  });
  registerWindowHandlers(mainWindow2);
  registerAppHandlers(electron.app);
  mainWindow2.on("ready-to-show", () => {
    mainWindow2.show();
  });
  mainWindow2.webContents.setWindowOpenHandler((details) => {
    electron.shell.openExternal(details.url);
    return { action: "deny" };
  });
  if (!electron.app.isPackaged && process.env["ELECTRON_RENDERER_URL"]) {
    mainWindow2.loadURL(process.env["ELECTRON_RENDERER_URL"]);
  } else {
    mainWindow2.loadFile(path.join(__dirname, "../renderer/index.html"));
  }
  return mainWindow2;
}
function setupFeedbackHandler() {
  const PROJECT_ROOT = "c:\\Users\\OMAR\\Desktop\\Nexus-AI";
  const FEEDBACK_PATH = path.join(PROJECT_ROOT, ".trae", "dev", "comments.json");
  let watcher = null;
  function startWatcher(webContents) {
    if (watcher) watcher.close();
    try {
      watcher = fs.watch(FEEDBACK_PATH, (eventType) => {
        if (eventType === "change") {
          console.log("[Feedback] File changed, notifying renderer...");
          webContents.send("feedback-changed");
        }
      });
    } catch (e) {
      console.error("[Feedback] Watcher error:", e);
    }
  }
  electron.ipcMain.handle("save-comments", async (event, feedback) => {
    try {
      if (!watcher) startWatcher(event.sender);
      console.log("[Feedback] Saving to:", FEEDBACK_PATH);
      const dir = path.dirname(FEEDBACK_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(FEEDBACK_PATH, JSON.stringify(feedback, null, 2));
      return { success: true };
    } catch (error) {
      console.error("[Feedback] Save Error:", error);
      return { success: false, error };
    }
  });
  electron.ipcMain.handle("load-comments", async () => {
    try {
      if (fs.existsSync(FEEDBACK_PATH)) {
        const data = fs.readFileSync(FEEDBACK_PATH, "utf-8");
        return JSON.parse(data);
      }
      return [];
    } catch (error) {
      console.error("[Feedback] Load Error:", error);
      return [];
    }
  });
  electron.ipcMain.handle("apply-tailwind-change", async (_, { filePath, line, tagName, newClasses }) => {
    try {
      const fullPath = path.isAbsolute(filePath) ? filePath : path.join(PROJECT_ROOT, filePath);
      if (!fs.existsSync(fullPath)) return { success: false, error: "File not found" };
      const content = fs.readFileSync(fullPath, "utf-8");
      const lines = content.split("\n");
      let targetIdx = line - 1;
      const tagRegex = new RegExp(`<${tagName}\\b`, "i");
      if (!lines[targetIdx] || !tagRegex.test(lines[targetIdx])) {
        console.log(`[Feedback] Line drift detected at ${line}. Searching neighborhood...`);
        let found = false;
        for (let offset = 1; offset <= 5; offset++) {
          if (lines[targetIdx + offset] && tagRegex.test(lines[targetIdx + offset])) {
            targetIdx += offset;
            found = true;
            break;
          }
          if (lines[targetIdx - offset] && tagRegex.test(lines[targetIdx - offset])) {
            targetIdx -= offset;
            found = true;
            break;
          }
        }
        if (!found) {
          console.error(`[Feedback] Could not find tag <${tagName}> near line ${line}`);
          return { success: false, error: `Element <${tagName}> moved too far or deleted.` };
        }
        console.log(`[Feedback] Recovered! Target found at line ${targetIdx + 1}`);
      }
      const lineContent = lines[targetIdx];
      const classNameRegex = /className=(["'])(.*?)\1|className=\{([`"'])(.*?)\3\}/;
      if (classNameRegex.test(lineContent)) {
        lines[targetIdx] = lineContent.replace(classNameRegex, (match, q1, val1, q2, val2) => {
          const quote = q1 || q2;
          const prefix = match.startsWith("className={") ? "className={" : "className=";
          const suffix = match.startsWith("className={") ? "}" : "";
          return `${prefix}${quote}${newClasses}${quote}${suffix}`;
        });
      } else {
        lines[targetIdx] = lineContent.replace(new RegExp(`(<${tagName})\\b`, "i"), `$1 className="${newClasses}"`);
      }
      fs.writeFileSync(fullPath, lines.join("\n"));
      return { success: true };
    } catch (error) {
      console.error("[Feedback] Tailwind Apply Error:", error);
      return { success: false, error };
    }
  });
  electron.ipcMain.handle("open-in-code", async (_, { filePath, line, column }) => {
    try {
      const IDE_PATH = `"C:\\Users\\OMAR\\AppData\\Local\\Programs\\TRAE\\TRAE.exe"`;
      const fullPath = path.isAbsolute(filePath) ? filePath : path.join(PROJECT_ROOT, filePath);
      const uri = `TRAE://file/${fullPath.replace(/\\/g, "/")}:${line || 1}:1:${line || 1}:500`;
      console.log("[Feedback] Opening via URI:", uri);
      try {
        await electron.shell.openExternal(uri);
        return { success: true };
      } catch (uriError) {
        console.warn("[Feedback] URI Open failed, falling back to CLI:", uriError);
        const location = `${fullPath}${line ? `:${line}${column ? `:${column}` : ""}` : ""}`;
        const command = `${IDE_PATH} -g "${location}"`;
        child_process.exec(command, (error) => {
          if (error) console.error("[Feedback] IDE CLI Open Error:", error);
        });
      }
      return { success: true };
    } catch (error) {
      console.error("[Feedback] Open Error:", error);
      return { success: false };
    }
  });
}
setupFeedbackHandler();
let tray = null;
let mainWindow = null;
let isQuitting = false;
electron.app.whenReady().then(() => {
  utils.electronApp.setAppUserModelId("com.electron");
  mainWindow = createAppWindow();
  const icon = electron.nativeImage.createFromPath(iconPath);
  tray = new electron.Tray(icon);
  tray.setToolTip("Nexus Brain");
  const contextMenu = electron.Menu.buildFromTemplate([
    {
      label: "Show/Hide",
      click: () => {
        if (mainWindow) {
          if (mainWindow.isVisible()) {
            mainWindow.hide();
          } else {
            mainWindow.show();
          }
        }
      }
    },
    { type: "separator" },
    {
      label: "Quit",
      click: () => {
        isQuitting = true;
        electron.app.quit();
      }
    }
  ]);
  tray.setContextMenu(contextMenu);
  tray.on("click", () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.hide();
      } else {
        mainWindow.show();
      }
    }
  });
  mainWindow.on("close", (event) => {
    if (!isQuitting) {
      event.preventDefault();
      mainWindow?.hide();
      return false;
    }
    return true;
  });
  electron.app.on("browser-window-created", (_, window) => {
    utils.optimizer.watchWindowShortcuts(window);
  });
  electron.app.on("activate", function() {
    if (electron.BrowserWindow.getAllWindows().length === 0) {
      mainWindow = createAppWindow();
      mainWindow.on("close", (event) => {
        if (!isQuitting) {
          event.preventDefault();
          mainWindow?.hide();
          return false;
        }
        return true;
      });
    } else {
      mainWindow?.show();
    }
  });
});
electron.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    if (isQuitting) {
      electron.app.quit();
    }
  }
});
electron.app.on("before-quit", () => {
  isQuitting = true;
});
