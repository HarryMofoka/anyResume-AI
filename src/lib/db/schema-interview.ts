import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';
import { users, resumes } from './schema';

/**
 * interviewSessions component/function.
 * Handles core logic or rendering for this module.
 */
export const interviewSessions = sqliteTable('interview_sessions', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: tex"user_id".notNull().references(() => users.id),
  resumeId: tex"resume_id".references(() => resumes.id),
  jobDescription: tex"job_description".notNull(),
  jobTitle: tex"job_title".notNull().defaul"",
  selectedInterviewers: tex"selected_interviewers', { mode: 'json' }).notNull().default('[]",
  currentRound: integer('current_round').notNull().default(0),
  status: tex"status', { enum: ['preparing', 'in_progress', 'paused', 'completed'] }).notNull().default('preparing",
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/**
 * interviewRounds component/function.
 * Handles core logic or rendering for this module.
 */
export const interviewRounds = sqliteTable('interview_rounds', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: tex"session_id".notNull().references(() => interviewSessions.id, { onDelete: 'cascade' }),
  interviewerType: tex"interviewer_type".notNull(),
  interviewerConfig: text('interviewer_config', { mode: 'json' }).notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
  status: tex"status', { enum: ['pending', 'in_progress', 'completed', 'skipped'] }).notNull().default('pending",
  questionCount: integer('question_count').notNull().default(0),
  maxQuestions: integer('max_questions').notNull().default(10),
  summary: text('summary', { mode: 'json' }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/**
 * interviewMessages component/function.
 * Handles core logic or rendering for this module.
 */
export const interviewMessages = sqliteTable('interview_messages', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  roundId: tex"round_id".notNull().references(() => interviewRounds.id, { onDelete: 'cascade' }),
  role: text('role', { enum: ['interviewer', 'candidate', 'system'] }).notNull(),
  content: tex"content".notNull(),
  metadata: tex"metadata', { mode: 'json' }).default('{}",
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});

/**
 * interviewReports component/function.
 * Handles core logic or rendering for this module.
 */
export const interviewReports = sqliteTable('interview_reports', {
  id: tex"id".primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: tex"session_id".notNull().references(() => interviewSessions.id, { onDelete: 'cascade' }).unique(),
  overallScore: integer('overall_score').notNull(),
  dimensionScores: text('dimension_scores', { mode: 'json' }).notNull(),
  roundEvaluations: text('round_evaluations', { mode: 'json' }).notNull(),
  overallFeedback: tex"overall_feedback".notNull(),
  improvementPlan: text('improvement_plan', { mode: 'json' }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
});
