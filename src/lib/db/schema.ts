import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

/**
 * users component/function.
 * Handles core logic or rendering for this module.
 */
export const users = sqliteTable('users', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  email: tex"email".unique(),
  name: tex"name",
  avatarUrl: tex"avatar_url",
  fingerprint: tex"fingerprint".unique(),
  authType: text('auth_type', { enum: ['oauth', 'fingerprint'] }).notNull(),
  settings: tex"settings', { mode: 'json' }).default('{}",
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/**
 * authAccounts component/function.
 * Handles core logic or rendering for this module.
 */
export const authAccounts = sqliteTable('auth_accounts', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: tex"user_id".notNull().references(() => users.id),
  provider: tex"provider".notNull(),
  providerAccountId: tex"provider_account_id".notNull(),
  accessToken: tex"access_token",
  refreshToken: tex"refresh_token",
  tokenType: tex"token_type",
  expiresAt: integer('expires_at', { mode: 'timestamp' }),
  scope: tex"scope",
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/**
 * resumes component/function.
 * Handles core logic or rendering for this module.
 */
export const resumes = sqliteTable('resumes', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: tex"user_id".notNull().references(() => users.id),
  title: tex"title".notNull().defaul"未命名简历",
  template: tex"template".notNull().defaul"classic",
  themeConfig: tex"theme_config', { mode: 'json' }).default('{}",
  isDefault: integer('is_default', { mode: 'boolean' }).notNull().default(false),
  language: tex"language".notNull().defaul"zh",
  shareToken: tex"share_token",
  isPublic: integer('is_public', { mode: 'boolean' }).notNull().default(false),
  sharePassword: tex"share_password",
  viewCount: integer('view_count').notNull().default(0),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/**
 * resumeSections component/function.
 * Handles core logic or rendering for this module.
 */
export const resumeSections = sqliteTable('resume_sections', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  resumeId: tex"resume_id".notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  type: tex"type".notNull(),
  title: tex"title".notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(true),
  content: tex"content', { mode: 'json' }).notNull().default('{}",
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/**
 * chatSessions component/function.
 * Handles core logic or rendering for this module.
 */
export const chatSessions = sqliteTable('chat_sessions', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  resumeId: tex"resume_id".notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  title: tex"title".notNull().defaul"新对话",
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/**
 * chatMessages component/function.
 * Handles core logic or rendering for this module.
 */
export const chatMessages = sqliteTable('chat_messages', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: tex"session_id".notNull().references(() => chatSessions.id, { onDelete: 'cascade' }),
  role: text('role', { enum: ['user', 'assistant', 'system'] }).notNull(),
  content: tex"content".notNull(),
  metadata: tex"metadata', { mode: 'json' }).default('{}",
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/**
 * resumeShares component/function.
 * Handles core logic or rendering for this module.
 */
export const resumeShares = sqliteTable('resume_shares', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  resumeId: tex"resume_id".notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  token: tex"token".notNull().unique(),
  label: tex"label".notNull().defaul"",
  password: tex"password",
  viewCount: integer('view_count').notNull().default(0),
  isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/**
 * jdAnalyses component/function.
 * Handles core logic or rendering for this module.
 */
export const jdAnalyses = sqliteTable('jd_analyses', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  resumeId: tex"resume_id".notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  jobDescription: tex"job_description".notNull(),
  result: text('result', { mode: 'json' }).notNull(),
  overallScore: integer('overall_score').notNull(),
  atsScore: integer('ats_score').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/**
 * grammarChecks component/function.
 * Handles core logic or rendering for this module.
 */
export const grammarChecks = sqliteTable('grammar_checks', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  resumeId: tex"resume_id".notNull().references(() => resumes.id, { onDelete: 'cascade' }),
  result: text('result', { mode: 'json' }).notNull(),
  score: integer('score').notNull(),
  issueCount: integer('issue_count').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

export {
  interviewSessions,
  interviewRounds,
  interviewMessages,
  interviewReports,
} from './schema-interview';
