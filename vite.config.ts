import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.tsx'],
            ssr: 'resources/js/ssr.tsx',
            refresh: true,
        }),
        react(),
        tailwindcss(),
        wayfinder({
            formVariants: true,
        }),
    ],
    esbuild: {
        jsx: 'automatic',
    },
    server: {
        host: '0.0.0.0',
        port: 3000,
        hmr: {
            protocol: 'ws', // Use WebSocket protocol for HMR
            host: 'localhost', // Set to your host IP or domain if necessary
            port: 3000, // Ensure this matches the port exposed in the docker-compose.yml
        },
        watch: {
            usePolling: true, // Enable polling to detect file changes within Docker container
            interval: 100, // You can adjust this for better performance
        },
    },
});
