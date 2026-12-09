import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://example.com',
  // Bind ke semua interface supaya HMR WebSocket tidak gagal saat diakses
  // lewat 127.0.0.1 maupun IP LAN (sebelumnya hanya [::1]).
  devToolbar: { enabled: false },
  server: {
    host: true,
    port: 4321,
    strictPort: true,
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      hmr: {
        protocol: 'ws',
      },
    },
  },
});
