
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 使用相對路徑，這樣無論你的儲存庫名稱為何，GitHub Pages 都能正確找到 assets
  base: './', 
  define: {
    // 確保在編譯時正確替換 process.env.API_KEY
    'process.env.API_KEY': JSON.stringify(process.env.VITE_API_KEY || process.env.API_KEY || '')
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // 關閉 sourcemap 以減少檔案體積
    sourcemap: false,
    rollupOptions: {
      input: {
        main: './index.html'
      }
    }
  },
  server: {
    port: 3000
  }
});
