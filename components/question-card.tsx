"use client";

import { Star, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TTSButton } from "@/components/tts-button";
import type { Question } from "@/data/questions";
import { CATEGORIES } from "@/data/questions";
import { cn } from "@/lib/utils";

type Props = {
  question: Question;
  showAnswer?: boolean;
  compact?: boolean;
  mastery?: "unseen" | "learning" | "mastered";
};

export function QuestionCard({
  question: q,
  showAnswer = false,
  compact = false,
  mastery,
}: Props) {
  const cat = CATEGORIES[q.category];

  return (
    <Card className="w-full">
      <CardHeader className="gap-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span aria-hidden>{cat.emoji}</span>
          <span>{cat.en}</span>
          <span className="ms-auto flex items-center gap-1.5">
            {q.isSeniorEligible && (
              <Badge variant="secondary" className="gap-1 px-1.5 py-0">
                <Star className="h-3 w-3" aria-hidden /> 65/20
              </Badge>
            )}
            {q.isDynamic && (
              <Badge variant="outline" className="gap-1 px-1.5 py-0">
                <AlertCircle className="h-3 w-3" aria-hidden /> Verify
              </Badge>
            )}
            {mastery === "mastered" && (
              <Badge className="px-1.5 py-0 bg-emerald-500 hover:bg-emerald-500 text-white">
                Mastered
              </Badge>
            )}
            {mastery === "learning" && (
              <Badge variant="outline" className="px-1.5 py-0">
                Learning
              </Badge>
            )}
          </span>
        </div>

        <div className="flex items-start gap-3">
          <p
            className={cn(
              "font-semibold leading-snug",
              compact ? "text-lg" : "text-xl",
            )}
          >
            {q.questionEn}
          </p>
          <TTSButton text={q.questionEn} className="mt-0.5" />
        </div>
        <p className={cn("lang-fa text-muted-foreground", compact ? "text-base" : "text-lg")}>
          {q.questionFa}
        </p>
      </CardHeader>

      {showAnswer && (
        <CardContent className="border-t pt-4">
          <div className="space-y-3">
            {q.answersEn.map((ans, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-start gap-3">
                  <p className="font-medium flex-1">• {ans}</p>
                  <TTSButton text={ans} size="icon" />
                </div>
                {q.answersFa[i] && (
                  <p className="lang-fa text-muted-foreground text-sm ms-4">
                    • {q.answersFa[i]}
                  </p>
                )}
              </div>
            ))}
            {q.notesEn && (
              <p className="text-xs text-muted-foreground italic mt-2">
                Note: {q.notesEn}
              </p>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
