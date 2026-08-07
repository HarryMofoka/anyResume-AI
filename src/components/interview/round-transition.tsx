'use client';

import { Button } from '@/components/ui/button';
import { InterviewerBanner } from './interviewer-banner';
import type { InterviewerConfig } from '@/types/interview';

interface RoundTransitionProps {
  nextInterviewer: InterviewerConfig;
  onContinue: () => void;
  isLastRound?: boolean;
}

/**
 * RoundTransition component/function.
 * Handles core logic or rendering for this module.
 */
export function RoundTransition({ nextInterviewer, onContinue, isLastRound }: RoundTransitionProps) {
  
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-12">
      <p className="text-lg font-medium text-zinc-600 dark:text-zinc-400">
        {isLastRound ? "All interview rounds completed" : "This round is complete"
      </p>
      {!isLastRound && (
        <>
          <div className="w-full max-w-md px-4">
            <InterviewerBanner config={nextInterviewer} questionCount={0} />
          </div>
          <Button onClick={onContinue} size="lg">
            {"Next Round"}
          </Button>
        </>
      )}
      {isLastRound && (
        <Button onClick={onContinue} size="lg">
          {"Generate Report"}
        </Button>
      )}
    </div>
  );
}
