import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Base path matches the GitHub Pages project URL:
// https://shan-sc.github.io/pepsi-scrollable-website/
export default defineConfig({
    base: '/pepsi-scrollable-website/',
    plugins: [react(), tailwindcss()],
});
