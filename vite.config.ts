import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const ROOT_STATIC_FILES = ['CNAME', '.nojekyll'];

export default defineConfig(() => {
  return {
    // Tudo em /public é exposto diretamente na raiz (/) junto com index.html no dev e no build (dist/)
    publicDir: 'public',
    plugins: [
      {
        name: 'serve-public-subpage-indexes',
        configureServer(server) {
          server.middlewares.use((req, _res, next) => {
            if (!req.url) {
              next();
              return;
            }
            const [pathname, query] = req.url.split('?');
            if (pathname && pathname !== '/' && pathname.endsWith('/')) {
              const candidate = path.resolve(
                __dirname,
                'public',
                pathname.slice(1),
                'index.html',
              );
              if (fs.existsSync(candidate)) {
                req.url = `${pathname}index.html${query ? `?${query}` : ''}`;
              }
            }
            next();
          });
        },
      },
      {
        name: 'copy-root-github-pages-files',
        apply: 'build' as const,
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          for (const file of ROOT_STATIC_FILES) {
            const srcFile = path.resolve(__dirname, file);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, path.resolve(distDir, file));
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          notFound: path.resolve(__dirname, '404.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
