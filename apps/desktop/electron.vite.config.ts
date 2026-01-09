import { resolve } from 'path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'

// Shared alias configuration
const aliases = {
  '@/app': resolve(__dirname, 'app'),
  '@/lib': resolve(__dirname, 'electron'),
  '@/conveyor': resolve(__dirname, 'electron/conveyor'),
  '@/resources': resolve(__dirname, 'electron/resources'),
  '@nexus/config': resolve(__dirname, '../../packages/shared/config/src'),
  '@nexus/hooks': resolve(__dirname, '../../packages/shared/hooks/src'),
  '@nexus/store': resolve(__dirname, '../../packages/shared/store/src'),
  '@nexus/types': resolve(__dirname, '../../packages/shared/types/src'),
  '@nexus/lib': resolve(__dirname, '../../packages/shared/lib/src'),
  '@nexus/icons': resolve(__dirname, '../../packages/foundations/icons/src'),
  '@nexus/theme': resolve(__dirname, '../../packages/foundations/theme/src/index.css'),
  '@nexus/ui': resolve(__dirname, '../../packages/foundations/ui/src'),
  '@nexus/engine': resolve(__dirname, '../../packages/engine/src'),
}

const injectSourceInfo = () => ({
  name: 'inject-source-info',
  enforce: 'pre' as const, // CRITICAL: Run before React transform
  transform(code: string, id: string) {
    // Target only our source files
    if (!id.match(/\.[jt]sx$/) || id.includes('node_modules')) return

    // Normalize path for Windows/Unix
    const filePath = id.replace(/\\/g, '/')

    const lines = code.split('\n')
    const transformedLines = lines.map((line, index) => {
      // Improved Regex:
      // 1. Matches < followed by a tag name
      // 2. Ensures it's NOT preceded by a character that makes it look like a generic (like ComponentProps<Type)
      // 3. We look for a boundary or space before the <
      return line.replace(/(^|[\s(({,])<([a-zA-Z][a-zA-Z0-9.-]*)(?=\s|>)/g, (match, prefix, tagName) => {
        if (['Fragment', 'React.Fragment', 'StrictMode'].includes(tagName)) return match
        // Return prefix + tag + injected attributes
        return `${prefix}<${tagName} data-n-path="${filePath}" data-n-line="${index + 1}"`
      })
    })

    return transformedLines.join('\n')
  }
})

export default defineConfig(async () => ({
  main: {
    build: {
      outDir: 'output/main',
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'electron/main/main.ts'),
        },
      },
    },
    resolve: {
      alias: aliases,
    },
    plugins: [externalizeDepsPlugin()],
  },
  preload: {
    build: {
      outDir: 'output/preload',
      rollupOptions: {
        input: {
          preload: resolve(__dirname, 'electron/preload/preload.ts'),
        },
      },
    },
    resolve: {
      alias: aliases,
    },
    plugins: [externalizeDepsPlugin()],
  },
  renderer: {
    root: './app',
    server: {
      port: 7847,
    },
    build: {
      outDir: 'output/renderer',
      rollupOptions: {
        input: {
          index: resolve(__dirname, 'app/index.html'),
        },
      },
    },
    resolve: {
      alias: aliases,
    },
    plugins: [
      injectSourceInfo(),
      tailwindcss(),
      react({
        babel: {
          plugins: process.env.MIGHTYMELD ? ['mightymeld/babel-plugin-mightymeld'] : []
        }
      }),
    ].filter(Boolean) as any,
  },
}))
