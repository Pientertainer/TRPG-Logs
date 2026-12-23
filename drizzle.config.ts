import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  out: './worker/db/drizzle',
  schema: './worker/db/schema.ts',
  dialect: 'sqlite',
})