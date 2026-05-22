import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [plugin()],
    server: {
        port: 54160,
        proxy: {
            '/api': {
                target: 'http://localhost:5104',
                changeOrigin: true,
            },
        },
    },
})
