
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `defineConfig` is a small helper that gives us nice auto-complete/type hints.
export default defineConfig({
  plugins: [react()],
});