import { defineConfig } from 'vite';

export default defineConfig({
    base: '/newform/',
    server: {
        host: true,
        port: 5173,
        open: true,
        strictPort: true
    }
});
