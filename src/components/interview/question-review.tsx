'use client';

import { Star, Bookmark, Lightbulb, SkipForward } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { QuestionEvaluation } from '@/types/interview';

interface QuestionReviewProps {
  evaluation: QuestionEvaluation;
  index: number;
}

/**
 * QuestionReview component/function.
 * Handles core logic or rendering for this module.
 */
export function QuestionReview({ evaluation, index }: QuestionReviewProps) {
  
  return (
    <div className="rounded-md border p-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="text-sm font-medium text-zinc-500">Q{index + 1}</span>
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn('h-3 w-3', i < evaluation.score ? 'fill-yellow-400 text-yellow-400' : 'text-zinc-200')}
            />
          ))}
        </div>
        {evaluation.marked && (
          <Badge variant="outline" className="text-xs text-yellow-600">
            <Bookmark className="mr-1 h-3 w-3" />
            {"Marked for Review"}
          </Badge>
        )}
        {evaluation.hinted && (
          <Badge variant="outline" className="text-xs text-amber-600">
            <Lightbulb className="mr-1 h-3 w-3" />
            {"Used Hint"}
          </Badge>
        )}
        {evaluation.skipped && (
          <Badge variant="outline" className="text-xs text-zinc-500">
            <SkipForward className="mr-1 h-3 w-3" />
            {"Skipped"}
          </Badge>
        )}
      </div>
      <p className="mb-2 text-sm font-medium">{evaluation.question}</p>
      <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">{evaluation.answerSummary}</p>
      {evaluation.highlights.length > 0 && (
        <div className="mb-1">
          <span className="text-xs font-medium text-green-600">{"Highlights"}:</span>
          <ul className="ml-4 list-disc text-xs text-zinc-600">{evaluation.highlights.map((h, i) => <li key={i}>{h}</li>)}</ul>
        </div>
      )}
      {evaluation.weaknesses.length > 0 && (
        <div className="mb-1">
          <span className="text-xs font-medium text-red-600">{"Weaknesses"}:</span>
          <ul className="ml-4 list-disc text-xs text-zinc-600">{evaluation.weaknesses.map((w, i) => <li key={i}>{w}</li>)}</ul>
        </div>
      )}
      <div>
        <span className="text-xs font-medium text-blue-600">{"Reference"}:</span>
        <p className="text-xs text-zinc-500">{evaluation.referenceTips}</p>
      </div>
    </div>
  );
}
