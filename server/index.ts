import 'dotenv/config';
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
import { connectDatabase, getDatabaseStatus } from './db.js';
import { calculateEstimate } from './estimator.js';
import { ApplicationModel, ContactModel, NewsletterModel } from './models.js';
import {
  createBlueprint,
  deleteBlueprint,
  readBlueprints,
  seedBlueprintsIfEmpty,
  updateBlueprint,
} from './store.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json({ limit: '256kb' }));

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Simple in-memory rate limiter for public POST forms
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

  if (entry.count >= 40) {
    res.status(429).json({
      error: 'Too many submissions. Please wait a few minutes and try again.',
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

const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(120).optional().default(''),
  topic: z.string().trim().min(2).max(80),
  message: z.string().trim().min(5).max(2000),
});

const applicationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  roleTitle: z.string().trim().min(2).max(120),
  track: z.string().trim().min(2).max(80),
  portfolioUrl: z.string().trim().max(300).optional().default(''),
  note: z.string().trim().max(1500).optional().default(''),
});

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').max(160),
});

// Health endpoint with live MongoDB status
app.get('/api/health', (_req, res) => {
  const db = getDatabaseStatus();
  res.json({
    status: db.connected ? 'ok' : 'degraded',
    service: 'cynbit-blueprint-engine',
    mongodb: db,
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

// Blueprints CRUD (MongoDB)
app.get('/api/blueprints', async (_req, res) => {
  try {
    const records = await readBlueprints();
    res.json(records);
  } catch (err) {
    console.error('[API] GET /api/blueprints failed:', err);
    res.status(500).json({ error: 'Unable to load blueprints from MongoDB' });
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
    console.error('[API] POST /api/blueprints failed:', err);
    res.status(500).json({ error: 'Could not save blueprint to MongoDB' });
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
  } catch (err) {
    console.error('[API] PATCH /api/blueprints failed:', err);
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
  } catch (err) {
    console.error('[API] DELETE /api/blueprints failed:', err);
    res.status(500).json({ error: 'Unable to delete blueprint' });
  }
});

// Contact inquiries (MongoDB)
app.get('/api/contacts', async (_req, res) => {
  try {
    const items = await ContactModel.find({}, { _id: 0 }).sort({ createdAt: -1 }).lean();
    res.json(items);
  } catch {
    res.status(500).json({ error: 'Unable to fetch contact inquiries' });
  }
});

app.post('/api/contacts', rateLimitSubmissions, async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Please fill in all required fields accurately.',
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const doc = {
      id: `MSG-2026-${Math.floor(1100 + Math.random() * 8800)}`,
      ...parsed.data,
      createdAt: new Date().toISOString(),
    };
    await ContactModel.create(doc);
    res.status(201).json(doc);
  } catch (err) {
    console.error('[API] POST /api/contacts failed:', err);
    res.status(500).json({ error: 'Unable to save inquiry to MongoDB' });
  }
});

// Careers / BitElevate Applications (MongoDB)
app.get('/api/applications', async (_req, res) => {
  try {
    const items = await ApplicationModel.find({}, { _id: 0 }).sort({ createdAt: -1 }).lean();
    res.json(items);
  } catch {
    res.status(500).json({ error: 'Unable to fetch applications' });
  }
});

app.post('/api/applications', rateLimitSubmissions, async (req, res) => {
  const parsed = applicationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Please check your application fields.',
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const doc = {
      id: `APP-2026-${Math.floor(1100 + Math.random() * 8800)}`,
      ...parsed.data,
      createdAt: new Date().toISOString(),
    };
    await ApplicationModel.create(doc);
    res.status(201).json(doc);
  } catch (err) {
    console.error('[API] POST /api/applications failed:', err);
    res.status(500).json({ error: 'Unable to save application to MongoDB' });
  }
});

// Blog Newsletter (MongoDB)
app.get('/api/newsletter', async (_req, res) => {
  try {
    const items = await NewsletterModel.find({}, { _id: 0 }).sort({ subscribedAt: -1 }).lean();
    res.json(items);
  } catch {
    res.status(500).json({ error: 'Unable to fetch subscribers' });
  }
});

app.post('/api/newsletter', rateLimitSubmissions, async (req, res) => {
  const parsed = newsletterSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  try {
    const email = parsed.data.email.toLowerCase();
    const existing = await NewsletterModel.findOne({ email }, { _id: 0 }).lean();
    if (existing) {
      res.status(200).json({ ...existing, alreadySubscribed: true });
      return;
    }

    const doc = { email, subscribedAt: new Date().toISOString() };
    await NewsletterModel.create(doc);
    res.status(201).json({ ...doc, alreadySubscribed: false });
  } catch (err) {
    console.error('[API] POST /api/newsletter failed:', err);
    res.status(500).json({ error: 'Unable to save subscription to MongoDB' });
  }
});

// Serve production Vite build when present (SPA fallback for all multi-page routes)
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
        message: 'Cynbit API is running. Run `npm run build` to serve the web UI.',
      });
    }
  });
});

let dbInitPromise: Promise<void> | null = null;
export function ensureInitialized(): Promise<void> {
  if (getDatabaseStatus().connected) {
    return Promise.resolve();
  }
  if (!dbInitPromise) {
    dbInitPromise = (async () => {
      const connected = await connectDatabase();
      if (connected) {
        await seedBlueprintsIfEmpty().catch((err) => {
          console.error('[DB] Seed warning:', err instanceof Error ? err.message : err);
        });
      } else {
        // Allow retry on next request instead of caching a failed promise forever
        dbInitPromise = null;
      }
    })();
  }
  return dbInitPromise;
}

// Ensure MongoDB connects cleanly on serverless cold starts
app.use(async (req, _res, next) => {
  if (req.path.startsWith('/api/')) {
    await ensureInitialized();
  }
  next();
});

export { app };

if (process.env.VERCEL !== '1') {
  void ensureInitialized().then(() => {
    app.listen(PORT, () => {
      console.log(`Cynbit Blueprint Engine API listening on http://localhost:${PORT}`);
    });
  });
}
