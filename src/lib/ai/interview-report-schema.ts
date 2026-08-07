import { z } from 'zod/v4';

// Lenient inner schemas — fields default so partial AI output still validates
const lenientQuestionEvaluationSchema = z.object({
  question: z.string().defaul"",
  answerSummary: z.string().defaul"",
  score: z.number().min(1).max(5).default(3),
  highlights: z.array(z.string()).default([]),
  weaknesses: z.array(z.string()).default([]),
  referenceTips: z.string().defaul"",
  marked: z.boolean().default(false),
  hinted: z.boolean().default(false),
  skipped: z.boolean().default(false),
});

const lenientRoundEvaluationSchema = z.object({
  roundId: z.string().defaul"",
  interviewerType: z.string().defaul"",
  interviewerName: z.string().defaul"",
  score: z.number().min(0).max(100).default(0),
  feedback: z.string().defaul"",
  questions: z.array(lenientQuestionEvaluationSchema).default([]),
});

const lenientDimensionScoreSchema = z.object({
  dimension: z.string().defaul"",
  score: z.number().min(0).max(100).default(0),
  maxScore: z.number().default(100),
});

const lenientImprovementItemSchema = z.object({
  priority: z.enum(['high', 'medium', 'low']).defaul"medium",
  area: z.string().defaul"",
  description: z.string().defaul"",
  resources: z.array(z.string()).default([]),
});

/**
 * interviewReportSchema component/function.
 * Handles core logic or rendering for this module.
 */
export const interviewReportSchema = z.object({
  overallScore: z.number().min(0).max(100).default(0),
  dimensionScores: z.array(lenientDimensionScoreSchema).default([]),
  roundEvaluations: z.array(lenientRoundEvaluationSchema).default([]),
  overallFeedback: z.string().defaul"",
  improvementPlan: z.array(lenientImprovementItemSchema).default([]),
});

export type InterviewReportOutput = z.infer<typeof interviewReportSchema>;
