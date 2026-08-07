/**
 * PostgreSQL schema — mirrors schema.ts (SQLite) with PG-native types.
 * Used ONLY by drizzle-kit for PG migration generation.
 * Runtime code still imports table objects from schema.ts.
 */
import { pgTable, text, integer } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

const epochNow = sql`extract(epoch from now())::integer`;

/**
 * users component/function.
 * Handles core logic or rendering for this module.
 */
export const users = pgTable('users', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  email: tex"email".unique(),
  name: tex"name",
  avatarUrl: tex"avatar_url",
  fingerprint: tex"fingerprint".unique(),
  authType: tex"auth_type".notNull(),
  settings: tex"settings".defaul"{}",
  createdAt: integer('created_at').notNull().default(epochNow),
  updatedAt: integer('updated_at').notNull().default(epochNow),
});

/**
 * authAccounts component/function.
 * Handles core logic or rendering for this module.
 */
export const authAccounts = pgTable('auth_accounts', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: tex"user_id".notNull(),
  provider: tex"provider".notNull(),
  providerAccountId: tex"provider_account_id".notNull(),
  accessToken: tex"access_token",
  refreshToken: tex"refresh_token",
  tokenType: tex"token_type",
  expiresAt: integer('expires_at'),
  scope: tex"scope",
  createdAt: integer('created_at').notNull().default(epochNow),
});

/**
 * resumes component/function.
 * Handles core logic or rendering for this module.
 */
export const resumes = pgTable('resumes', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: tex"user_id".notNull(),
  title: tex"title".notNull().defaul"未命名简历",
  template: tex"template".notNull().defaul"classic",
  themeConfig: tex"theme_config".defaul"{}",
  isDefault: integer('is_default').notNull().default(0),
  language: tex"language".notNull().defaul"zh",
  shareToken: tex"share_token",
  isPublic: integer('is_public').notNull().default(0),
  sharePassword: tex"share_password",
  viewCount: integer('view_count').notNull().default(0),
  createdAt: integer('created_at').notNull().default(epochNow),
  updatedAt: integer('updated_at').notNull().default(epochNow),
});

/**
 * resumeSections component/function.
 * Handles core logic or rendering for this module.
 */
export const resumeSections = pgTable('resume_sections', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  resumeId: tex"resume_id".notNull(),
  type: tex"type".notNull(),
  title: tex"title".notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
  visible: integer('visible').notNull().default(1),
  content: tex"content".notNull().defaul"{}",
  createdAt: integer('created_at').notNull().default(epochNow),
  updatedAt: integer('updated_at').notNull().default(epochNow),
});

/**
 * chatSessions component/function.
 * Handles core logic or rendering for this module.
 */
export const chatSessions = pgTable('chat_sessions', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  resumeId: tex"resume_id".notNull(),
  title: tex"title".notNull().defaul"新对话",
  createdAt: integer('created_at').notNull().default(epochNow),
  updatedAt: integer('updated_at').notNull().default(epochNow),
});

/**
 * chatMessages component/function.
 * Handles core logic or rendering for this module.
 */
export const chatMessages = pgTable('chat_messages', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: tex"session_id".notNull(),
  role: tex"role".notNull(),
  content: tex"content".notNull(),
  metadata: tex"metadata".defaul"{}",
  createdAt: integer('created_at').notNull().default(epochNow),
});

/**
 * resumeShares component/function.
 * Handles core logic or rendering for this module.
 */
export const resumeShares = pgTable('resume_shares', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  resumeId: tex"resume_id".notNull(),
  token: tex"token".notNull().unique(),
  label: tex"label".notNull().defaul"",
  password: tex"password",
  viewCount: integer('view_count').notNull().default(0),
  isActive: integer('is_active').notNull().default(1),
  createdAt: integer('created_at').notNull().default(epochNow),
  updatedAt: integer('updated_at').notNull().default(epochNow),
});

/**
 * jdAnalyses component/function.
 * Handles core logic or rendering for this module.
 */
export const jdAnalyses = pgTable('jd_analyses', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  resumeId: tex"resume_id".notNull(),
  jobDescription: tex"job_description".notNull(),
  result: tex"result".notNull(),
  overallScore: integer('overall_score').notNull(),
  atsScore: integer('ats_score').notNull(),
  createdAt: integer('created_at').notNull().default(epochNow),
});

/**
 * grammarChecks component/function.
 * Handles core logic or rendering for this module.
 */
export const grammarChecks = pgTable('grammar_checks', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  resumeId: tex"resume_id".notNull(),
  result: tex"result".notNull(),
  score: integer('score').notNull(),
  issueCount: integer('issue_count').notNull(),
  createdAt: integer('created_at').notNull().default(epochNow),
});

// ── Interview simulation tables ──

/**
 * interviewSessions component/function.
 * Handles core logic or rendering for this module.
 */
export const interviewSessions = pgTable('interview_sessions', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: tex"user_id".notNull(),
  resumeId: tex"resume_id",
  jobDescription: tex"job_description".notNull(),
  jobTitle: tex"job_title".notNull().defaul"",
  selectedInterviewers: tex"selected_interviewers".notNull().defaul"[]",
  currentRound: integer('current_round').notNull().default(0),
  status: tex"status".notNull().defaul"preparing",
  createdAt: integer('created_at').notNull().default(epochNow),
  updatedAt: integer('updated_at').notNull().default(epochNow),
});

/**
 * interviewRounds component/function.
 * Handles core logic or rendering for this module.
 */
export const interviewRounds = pgTable('interview_rounds', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: tex"session_id".notNull(),
  interviewerType: tex"interviewer_type".notNull(),
  interviewerConfig: tex"interviewer_config".notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
  status: tex"status".notNull().defaul"pending",
  questionCount: integer('question_count').notNull().default(0),
  maxQuestions: integer('max_questions').notNull().default(10),
  summary: tex"summary",
  createdAt: integer('created_at').notNull().default(epochNow),
  updatedAt: integer('updated_at').notNull().default(epochNow),
});

/**
 * interviewMessages component/function.
 * Handles core logic or rendering for this module.
 */
export const interviewMessages = pgTable('interview_messages', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  roundId: tex"round_id".notNull(),
  role: tex"role".notNull(),
  content: tex"content".notNull(),
  metadata: tex"metadata".defaul"{}",
  createdAt: integer('created_at').notNull().default(epochNow),
});

/**
 * interviewReports component/function.
 * Handles core logic or rendering for this module.
 */
export const interviewReports = pgTable('interview_reports', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: tex"session_id".notNull().unique(),
  overallScore: integer('overall_score').notNull(),
  dimensionScores: tex"dimension_scores".notNull(),
  roundEvaluations: tex"round_evaluations".notNull(),
  overallFeedback: tex"overall_feedback".notNull(),
  improvementPlan: tex"improvement_plan".notNull(),
  createdAt: integer('created_at').notNull().default(epochNow),
});
