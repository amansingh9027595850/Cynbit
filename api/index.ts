import { app, ensureInitialized } from '../server/index.js';

const NO_DB_PATHS = ['/api/catalog', '/api/estimate'];

export default async function handler(req: Parameters<typeof app>[0], res: Parameters<typeof app>[1]) {
  const urlPath = (req.url ?? '').split('?')[0];
  if (!NO_DB_PATHS.includes(urlPath)) {
    await ensureInitialized();
  }
  return app(req, res);
}
