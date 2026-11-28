import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

function copyShowcaseAssets() {
  return {
    name: 'copy-showcase-and-designer-assets',
    apply: 'build' as const,
    closeBundle() {
      const dist = path.resolve(projectRoot, 'dist');
      const copy = (source: string, destination: string) => {
        if (fs.existsSync(source)) {
          fs.mkdirSync(path.dirname(destination), { recursive: true });
          fs.cpSync(source, destination, { recursive: true, force: true });
        }
      };

      // Static assets and the original 11-design preview remain unchanged.
      for (const entry of [
        'assets',
        'templates',
        'invite',
        'petal-atelier',
        'gilded-keepsake',
      ]) {
        copy(path.resolve(projectRoot, entry), path.resolve(dist, entry));
      }
      for (const file of [
        'showcase.css',
        'showcase.js',
        'template-designs.css',
        'template-designs.js',
      ]) {
        copy(path.resolve(projectRoot, file), path.resolve(dist, file));
      }

      // The complete source-app media and imported image assets are served under /templates-app/.
      copy(
        path.resolve(projectRoot, 'templates-app/assets'),
        path.resolve(dist, 'templates-app/assets'),
      );
      copy(
        path.resolve(projectRoot, 'templates-app/src/assets'),
        path.resolve(dist, 'templates-app/src/assets'),
      );
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), copyShowcaseAssets()],
  resolve: {
    alias: {
      '@': path.resolve(projectRoot, 'templates-app'),
    },
  },
  server: {
    host: '0.0.0.0',
  },
  build: {
    rollupOptions: {
      input: {
        showcase: path.resolve(projectRoot, 'index.html'),
        designerTemplates: path.resolve(projectRoot, 'templates-app/index.html'),
      },
    },
  },
});
