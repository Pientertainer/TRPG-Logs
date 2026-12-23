import { sql } from 'drizzle-orm';
import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

// 1. メンバー・ユーザー管理テーブル
export const members = sqliteTable('members', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  isUser: integer('is_user', { mode: 'boolean' }).notNull().default(false),
  pinCode: text('pin_code'),
  createdAt: text('created_at').default(sql`(CURRENT_TIMESTAMP)`),
});

// 2. TRPGシステム管理テーブル
export const systems = sqliteTable('systems', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull().unique(),
});

// 3. シナリオ管理テーブル
export const scenarios = sqliteTable('scenarios', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  systemId: integer('system_id')
    .notNull()
    .references(() => systems.id),
  trailerImageUrl: text('trailer_image_url'),
  createdAt: text('created_at').default(sql`(CURRENT_TIMESTAMP)`),
});

// 4. 卓（セッション）記録テーブル
export const sessions = sqliteTable('sessions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  scenarioId: integer('scenario_id')
    .notNull()
    .references(() => scenarios.id),
  systemId: integer('system_id')
    .notNull()
    .references(() => systems.id),
  endedAt: text('ended_at').notNull(), // 'YYYY-MM-DD' 形式で保存
  daysCount: integer('days_count').notNull().default(1),
  ending: text('ending'),
  memo: text('memo'),
  imageUrl: text('image_url'),
  createdAt: text('created_at').default(sql`(CURRENT_TIMESTAMP)`),
});

// 5. 卓参加者（KP / PL・探索者）テーブル
export const sessionParticipants = sqliteTable('session_participants', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  sessionId: integer('session_id')
    .notNull()
    .references(() => sessions.id),
  memberId: integer('member_id')
    .notNull()
    .references(() => members.id),
  role: text('role').notNull(), // 'KP' または 'PL'
  characterName: text('character_name'),
  isLost: integer('is_lost', { mode: 'boolean' }).notNull().default(false),
});
