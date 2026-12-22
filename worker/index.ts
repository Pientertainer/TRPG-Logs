import { Hono } from "hono";
import { drizzle, type DrizzleD1Database } from 'drizzle-orm/d1'

import { members } from '../src/db/schema.ts'

type HonoEnv = {
  Bindings: Env
  Variables: { db: DrizzleD1Database }
}


const app = new Hono<HonoEnv>().basePath("/api");

app.use(async (c, next) => {
  c.set('db', drizzle(c.env.DB))
  await next()
})


app.get('/users', async (c) => {
  const allUsers = await c.var.db.select().from(members).all(
  )
  return c.json(allUsers)
})

export default app;
