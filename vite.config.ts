import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import vitePluginEditor from 'vite-plugin-monaco-editor'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(),
  vitePluginEditor({  // 必须传递配置对象
    languageWorkers: ['typescript'], // 示例：启用 TS 语言支持
    customDistPath: (root) => resolve(root, 'assets/monaco-editor') // 自定义输出路径
  })
  ],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/variables.scss";`
      }
    }
  },
  resolve: {
    alias: {
      // ====== 添加或修改以下行 ======
      '@': resolve(__dirname, 'src'), // 将 '@' 别名指向 'src' 目录
      // ===========================
    },
  },
})
