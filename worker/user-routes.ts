import { Hono } from "hono";
import type { Env } from './core-utils';
import { UserEntity, CatEntity, RescueCenterEntity } from "./entities";
import { ok, bad, notFound, isStr } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // HEALTH & TEST
  app.get('/api/test', (c) => c.json({ success: true, data: { name: 'PawsHome API' }}));
  // USERS
  app.get('/api/users', async (c) => {
    await UserEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await UserEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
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
  // RESCUE CENTERS
  app.get('/api/rescue-centers', async (c) => {
    await RescueCenterEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await RescueCenterEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  // DELETE HELPERS
  app.delete('/api/cats/:id', async (c) => ok(c, { id: c.req.param('id'), deleted: await CatEntity.delete(c.env, c.req.param('id')) }));
}