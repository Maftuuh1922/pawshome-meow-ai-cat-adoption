import { Hono } from "hono";
import type { Env } from './core-utils';
import { UserEntity, CatEntity, RescueCenterEntity, ApplicationEntity, PostEntity, HealthRecordEntity } from "./entities";
import { ok, bad, notFound, isStr } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.get('/api/test', (c) => c.json({ success: true, data: { name: 'PawsHome API' }}));
  // USERS
  app.get('/api/users', async (c) => {
    await UserEntity.ensureSeed(c.env);
    const page = await UserEntity.list(c.env);
    return ok(c, page);
  });
  // CATS
  app.get('/api/cats', async (c) => {
    await CatEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await CatEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.get('/api/cats/:id', async (c) => {
    const id = c.req.param('id');
    const cat = new CatEntity(c.env, id);
    if (!await cat.exists()) return notFound(c, 'cat not found');
    return ok(c, await cat.getState());
  });
  // ADOPTION APPLICATIONS
  app.post('/api/applications', async (c) => {
    const data = await c.req.json();
    if (!data.catId || !data.userId) return bad(c, 'missing required fields');
    const app = await ApplicationEntity.create(c.env, {
      ...data,
      id: crypto.randomUUID(),
      status: 'Pending',
      timestamp: new Date().toISOString()
    });
    return ok(c, app);
  });
  app.get('/api/applications', async (c) => {
    const userId = c.req.query('userId');
    const { items } = await ApplicationEntity.list(c.env);
    if (userId) {
      return ok(c, items.filter(a => a.userId === userId));
    }
    return ok(c, items);
  });
  // COMMUNITY POSTS
  app.get('/api/posts', async (c) => {
    await PostEntity.ensureSeed(c.env);
    const page = await PostEntity.list(c.env);
    return ok(c, page);
  });
  app.post('/api/posts', async (c) => {
    const data = await c.req.json();
    const post = await PostEntity.create(c.env, {
      ...data,
      id: crypto.randomUUID(),
      likes: 0
    });
    return ok(c, post);
  });
  app.post('/api/posts/:id/like', async (c) => {
    const id = c.req.param('id');
    const entity = new PostEntity(c.env, id);
    if (!await entity.exists()) return notFound(c);
    const updated = await entity.mutate(s => ({ ...s, likes: s.likes + 1 }));
    return ok(c, updated);
  });
  // HEALTH RECORDS
  app.get('/api/health-records/:catId', async (c) => {
    const catId = c.req.param('catId');
    const { items } = await HealthRecordEntity.list(c.env);
    return ok(c, items.filter(r => r.catId === catId));
  });
  // RESCUE CENTERS
  app.get('/api/rescue-centers', async (c) => {
    await RescueCenterEntity.ensureSeed(c.env);
    const page = await RescueCenterEntity.list(c.env);
    return ok(c, page);
  });
}