import { app, ensureInitialized } from '../server/index.js';

export default async function handler(req: Parameters<typeof app>[0], res: Parameters<typeof app>[1]) {
  await ensureInitialized();
  return app(req, res);
}
