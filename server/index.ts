import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import {
  COMPLEXITY_TIERS,
  DELIVERY_PACES,
  FEATURE_MODULES,
  INDUSTRIES,
  SERVICE_PILLARS,
  USD_TO_INR_RATE,
} from './data/catalog.js';
import { calculateEstimate } from './estimator.js';
import { createBlueprint, deleteBlueprint, readBlueprints, updateBlueprint } from './store.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json({ limit: '256kb' }));

// Lightweight security headers for production hygiene
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Simple in-memory rate limiter for POST submissions (30 per 10 min per IP)
const submissionBuckets = new Map<string, { count: number; resetAt: number }>();
function rateLimitSubmissions(req: Request, res: Response, next: NextFunction): void {
  const key = req.ip ?? 'unknown';
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const entry = submissionBuckets.get(key);

  if (!entry || now > entry.resetAt) {
    submissionBuckets.set(key, { count: 1, resetAt: now + windowMs });
    next();
    return;
  }

  if (entry.count >= 30) {
    res.status(429).json({
      error: 'Too many blueprint submissions. Please wait a few minutes and try again.',
    });
    return;
  }

  entry.count += 1;
  next();
}

const scopeSchema = z.object({
  pillarId: z.enum(['ai-agents', 'full-stack', 'cloud-realtime', 'growth-seo']),
  moduleIds: z.array(z.string()).max(12),
  tierId: z.enum(['mvp', 'growth', 'enterprise']),
  paceId: z.enum(['standard', 'accelerated']),
});

const createBlueprintSchema = z.object({
  currencyPreference: z.enum(['USD', 'INR']).default('USD'),
  scope: scopeSchema,
  lead: z.object({
    fullName: z.string().trim().min(2, 'Please enter your full name').max(120),
    email: z.string().trim().email('Please enter a valid email address').max(160),
    company: z.string().trim().max(120).optional().default(''),
    industry: z.string().trim().min(2, 'Please choose an industry').max(80),
    message: z.string().trim().max(1500).optional().default(''),
  }),
});

const updateBlueprintSchema = z.object({
  status: z.enum(['New', 'Reviewed', 'Qualified', 'Proposal Sent']).optional(),
  internalNote: z.string().trim().max(1000).optional(),
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'cynbit-blueprint-engine',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/catalog', (_req, res) => {
  res.json({
    pillars: SERVICE_PILLARS,
    modules: FEATURE_MODULES,
    tiers: COMPLEXITY_TIERS,
    paces: DELIVERY_PACES,
    industries: INDUSTRIES,
    exchangeRate: USD_TO_INR_RATE,
  });
});

app.post('/api/estimate', (req, res) => {
  const parsed = scopeSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Invalid scope parameters',
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const estimate = calculateEstimate(parsed.data);
    res.json(estimate);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Estimate failed' });
  }
});

app.get('/api/blueprints', async (_req, res) => {
  try {
    const records = await readBlueprints();
    res.json(records);
  } catch {
    res.status(500).json({ error: 'Unable to load blueprints' });
  }
});

app.post('/api/blueprints', rateLimitSubmissions, async (req, res) => {
  const parsed = createBlueprintSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Please check the highlighted form fields.',
      details: parsed.error.flatten(),
    });
    return;
  }

  try {
    const record = await createBlueprint(parsed.data);
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Could not save blueprint' });
  }
});

app.patch('/api/blueprints/:id', async (req, res) => {
  const parsed = updateBlueprintSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Invalid update payload',
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const updated = await updateBlueprint(req.params.id, parsed.data);
    if (!updated) {
      res.status(404).json({ error: 'Blueprint not found' });
      return;
    }
    res.json(updated);
  } catch {
    res.status(500).json({ error: 'Unable to update blueprint' });
  }
});

app.delete('/api/blueprints/:id', async (req, res) => {
  try {
    const deleted = await deleteBlueprint(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: 'Blueprint not found' });
      return;
    }
    res.status(204).end();
  } catch {
    res.status(500).json({ error: 'Unable to delete blueprint' });
  }
});

// Serve production Vite build when present
const distDir = path.resolve(__dirname, '../dist');
app.use(express.static(distDir));
app.get('/{*splat}', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    next();
    return;
  }
  res.sendFile(path.join(distDir, 'index.html'), (err) => {
    if (err) {
      res.status(200).json({
        message: 'Cynbit Blueprint Engine API is running. Run `npm run build` to serve the web UI.',
      });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Cynbit Blueprint Engine API listening on http://localhost:${PORT}`);
});
