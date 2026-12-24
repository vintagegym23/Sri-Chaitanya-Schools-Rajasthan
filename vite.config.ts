import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Bracketed "waiting on the school" text shows in development and is hidden in
// production builds. Override with SHOW_PLACEHOLDERS=1 or 0.
export default defineConfig(({ command }) => {
  const env = process.env.SHOW_PLACEHOLDERS;
  const show = env === undefined ? command === 'serve' : env === '1';
  return {
    plugins: [react(), tailwindcss()],
    define: { __SHOW_PLACEHOLDERS__: JSON.stringify(show) },
  };
});
