"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, X, RotateCw, ChevronRight, Volume2 } from "lucide-react";
import { useTestVersion } from "@/components/test-version-provider";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TEST_META } from "@/data/questions";
import { buildQuiz, type QuizQuestion } from "@/lib/quiz";
import { recordAttempt, saveSession } from "@/lib/storage";
import { speak } from "@/lib/tts";
import { cn } from "@/lib/utils";

type Answer = { question: QuizQuestion["question"]; chosen: string; correctOption: string };

function nanoid() {
  return (
    Date.now().toString(36) + Math.random().toString(36).slice(2, 10)
  );
}

export default function QuizPage() {
  const { testVersion, ready } = useTestVersion();
  const meta = TEST_META[testVersion];

  const [started, setStarted] = useState(false);
  const [sessionId, setSessionId] = useState<string>("");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [chosen, setChosen] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!started || !ready) return;
    const id = nanoid();
    setSessionId(id);
    const built = buildQuiz(testVersion, meta.questionsAsked);
    setQuestions(built);
    saveSession({
      id,
      testVersion,
      startedAt: Date.now(),
      finishedAt: null,
      score: 0,
      totalAsked: built.length,
      passed: false,
    });
  }, [started, ready, testVersion, meta.questionsAsked]);

  const finished = started && questions.length > 0 && idx >= questions.length;
  const correctCount = useMemo(
    () => answers.filter((a) => a.chosen === a.correctOption).length,
    [answers],
  );

  useEffect(() => {
    if (!finished || !sessionId) return;
    saveSession({
      id: sessionId,
      testVersion,
      startedAt: Date.now(),
      finishedAt: Date.now(),
      score: correctCount,
      totalAsked: questions.length,
      passed: correctCount >= meta.passingScore,
    });
  }, [finished, sessionId, testVersion, correctCount, questions.length, meta.passingScore]);

  if (!ready) {
    return <main className="p-6 text-center text-muted-foreground">Loading...</main>;
  }

  if (!started) {
    return (
      <main className="mx-auto w-full max-w-xl flex-1 p-6 flex flex-col items-center justify-center gap-6 text-center">
        <h1 className="text-3xl font-semibold">Practice Quiz</h1>
        <p className="lang-fa text-muted-foreground -mt-4">آزمون تمرینی</p>
        <Card className="p-6 space-y-3 text-start">
          <p>
            You'll get <strong>{meta.questionsAsked} questions</strong> from the{" "}
            <strong>{meta.label}</strong>.
          </p>
          <p>
            Need <strong>{meta.passingScore} correct</strong> to pass.
          </p>
          <p className="text-sm text-muted-foreground">
            The real exam is oral and free-response. Multiple choice here is just
            for practice.
          </p>
        </Card>
        <Button size="lg" onClick={() => setStarted(true)} className="w-full h-14 text-base">
          Start quiz
        </Button>
      </main>
    );
  }

  if (questions.length === 0) {
    return <main className="p-6 text-center text-muted-foreground">Building quiz...</main>;
  }

  if (finished) {
    const passed = correctCount >= meta.passingScore;
    return (
      <main className="mx-auto w-full max-w-2xl flex-1 p-4 sm:p-6 space-y-6">
        <section className="text-center py-8">
          <div
            className={cn(
              "inline-flex items-center justify-center w-24 h-24 rounded-full text-4xl",
              passed
                ? "bg-emerald-500/15 text-emerald-600"
                : "bg-rose-500/15 text-rose-600",
            )}
          >
            {passed ? "🎉" : "📚"}
          </div>
          <h1 className="text-3xl font-semibold mt-4">
            {passed ? "Passed!" : "Not quite"}
          </h1>
          <p className="lang-fa text-muted-foreground">
            {passed ? "قبول شدید!" : "هنوز نه"}
          </p>
          <p className="text-2xl mt-4">
            <strong className={cn(passed ? "text-emerald-600" : "text-rose-600")}>
              {correctCount}
            </strong>{" "}
            / {questions.length}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Pass at {meta.passingScore}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold">Review</h2>
          {answers.map((a, i) => {
            const correct = a.chosen === a.correctOption;
            return (
              <Card key={i} className="p-4">
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "shrink-0 rounded-full w-7 h-7 flex items-center justify-center",
                      correct ? "bg-emerald-500/15 text-emerald-600" : "bg-rose-500/15 text-rose-600",
                    )}
                  >
                    {correct ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="font-medium">{a.question.questionEn}</p>
                    <p className="lang-fa text-sm text-muted-foreground">
                      {a.question.questionFa}
                    </p>
                    {!correct && (
                      <p className="text-sm">
                        <span className="text-rose-600">Your answer:</span> {a.chosen}
                      </p>
                    )}
                    <p className="text-sm">
                      <span className="text-emerald-600">Correct:</span>{" "}
                      {a.correctOption}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </section>

        <Button
          onClick={() => {
            setStarted(false);
            setQuestions([]);
            setIdx(0);
            setAnswers([]);
            setChosen(null);
            setRevealed(false);
          }}
          size="lg"
          className="w-full h-14 gap-2"
        >
          <RotateCw className="h-4 w-4" /> Take another
        </Button>
      </main>
    );
  }

  const q = questions[idx];
  const progress = (idx / questions.length) * 100;

  const handlePick = (opt: string) => {
    if (revealed) return;
    setChosen(opt);
    setRevealed(true);
    const wasCorrect = opt === q.correctOption;
    recordAttempt({ questionId: q.question.id, mode: "quiz", wasCorrect });
  };

  const handleNext = () => {
    if (!chosen) return;
    setAnswers((arr) => [
      ...arr,
      { question: q.question, chosen, correctOption: q.correctOption },
    ]);
    setIdx(idx + 1);
    setChosen(null);
    setRevealed(false);
  };

  return (
    <main className="mx-auto w-full max-w-xl flex-1 p-4 sm:p-6 flex flex-col gap-4">
      <header className="space-y-2">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            Question {idx + 1} / {questions.length}
          </span>
          <Badge variant="outline">{correctCount} correct</Badge>
        </div>
        <Progress value={progress} className="h-2" />
      </header>

      <Card className="p-6 space-y-4 flex-1">
        <div className="flex items-start gap-3">
          <p className="text-xl sm:text-2xl font-semibold leading-snug flex-1">
            {q.question.questionEn}
          </p>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => speak(q.question.questionEn)}
            className="shrink-0 rounded-full"
            aria-label="Speak question"
          >
            <Volume2 className="h-5 w-5" />
          </Button>
        </div>
        <p className="lang-fa text-muted-foreground">{q.question.questionFa}</p>

        <div className="space-y-2 pt-2">
          {q.options.map((opt) => {
            const isCorrect = opt === q.correctOption;
            const isChosen = opt === chosen;
            const showCorrect = revealed && isCorrect;
            const showWrong = revealed && isChosen && !isCorrect;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handlePick(opt)}
                disabled={revealed}
                className={cn(
                  "w-full text-start rounded-lg border-2 p-4 transition-colors",
                  "min-h-[56px]",
                  !revealed && "hover:border-primary/50",
                  showCorrect && "border-emerald-500 bg-emerald-500/10",
                  showWrong && "border-rose-500 bg-rose-500/10",
                  revealed && !isCorrect && !isChosen && "opacity-60",
                )}
              >
                <span className="font-medium">{opt}</span>
              </button>
            );
          })}
        </div>
      </Card>

      <Button
        onClick={handleNext}
        disabled={!revealed}
        size="lg"
        className="h-14 gap-2"
      >
        {idx + 1 === questions.length ? "See results" : "Next"}
        <ChevronRight className="h-4 w-4" />
      </Button>
    </main>
  );
}
