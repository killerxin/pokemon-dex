import express from 'express';
import path from 'node:path';
import { lab } from './services/lab.js';
import { cardThumb } from './services/cardThumb.js';
import { cardRoute } from './services/cards.js';

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 4173;
  app.get(['/api/ptcg-search', '/api/ptcg/search'], cardRoute(false));
  app.get(['/api/ptcg-detail', '/api/ptcg/detail'], cardRoute(true));
  app.get('/api/ptcg-thumb', cardThumb);
  app.use(lab);
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: '未找到该接口' });
  });
  // Serve static assets or mount Vite dev server
  if (process.env.NODE_ENV !== 'production') {
    console.log('Mounting Vite dev server middleware...');
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(
      express.static(distPath, {
        setHeaders(res, file) {
          if (/\.(webp|mp3|png|json)$/.test(file)) res.setHeader('Cache-Control', 'public, max-age=86400');
        },
      }),
    );
    app.get('*', (req, res) => {
      if (path.extname(req.path)) {
        res.sendStatus(404);
        return;
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, process.env.HOST || '127.0.0.1', () => {
    console.log(`🚀 Full-stack Pokemon App running at http://127.0.0.1:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal error starting server:', err);
});
