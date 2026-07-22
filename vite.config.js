import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative assets keep the production build working when opened from a folder
// or deployed beneath a subpath instead of a domain root.
export default defineConfig({
  base: './',
  plugins: [react()],
});
