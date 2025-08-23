import { defineConfig } from 'vite'
import path from 'node:path'
import electron from 'vite-plugin-electron/simple'
import react from '@vitejs/plugin-react'
import { viteMockServe } from 'vite-plugin-mock'
import { ChildProcessWithoutNullStreams } from 'node:child_process'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    electron({
      main: {
        // Shortcut of `build.lib.entry`.
        entry: 'electron/main.ts',         
        // onstart: async ({ startup }) => {
        //   await startup(undefined, { stdio: ['inherit', 'inherit', 'pipe', 'ipc'] })
        //   const elec = (process as unknown as { electronApp: ChildProcessWithoutNullStreams }).electronApp
        //   elec.stderr.addListener('data', (data: Buffer) => {
        //     const message = data.toString()
        //     if (!/"code":-32601/.test(message)) {
        //       console.error(message,123)
        //     }
        //   })
        // }
      },
      preload: {
        // Shortcut of `build.rollupOptions.input`.
        // Preload scripts may contain Web assets, so use the `build.rollupOptions.input` instead `build.lib.entry`.
        input: path.join(__dirname, 'electron/preload.ts'),
      },
      // Ployfill the Electron and Node.js API for Renderer process.
      // If you want use Node.js in Renderer process, the `nodeIntegration` needs to be enabled in the Main process.
      // See 👉 https://github.com/electron-vite/vite-plugin-electron-renderer
      renderer: process.env.NODE_ENV === 'test'
        // https://github.com/electron-vite/vite-plugin-electron-renderer/issues/78#issuecomment-2053600808
        ? undefined
        : {},
    }),
    viteMockServe({
        logger: true,
        mockPath: 'mock', // mock文件夹路径
        enable: true // 只有开发环境才开启mock
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
})
