import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// Tailwind v4: ayrı tailwind.config.js / postcss.config.js gerekmez.
// Vite eklentisi CSS içindeki `@import "tailwindcss";` satırını işler.
export default defineConfig({
  plugins: [tailwindcss()],
});