import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Must match your GitHub repository name: https://<user>.github.io/<repo>/
export default defineConfig({
  plugins: [react()],
  base: '/veris-website/',
});
