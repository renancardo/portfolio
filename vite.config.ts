import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vitejs.dev/config/
// GitHub project pages: set VITE_BASE_PATH=/repo-name/ at build time (see .github/workflows).
// User/org site (username.github.io repo): use base: '/' (omit or set VITE_BASE_PATH=/).
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
