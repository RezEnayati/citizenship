"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, X, RotateCw, ArrowRight, Volume2 } from "lucide-react";
import { useTestVersion } from "@/components/test-version-provider";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  CATEGORIES,
  getQuestionsByVersion,
  type Question,
} from "@/data/questions";
import { recordAttempt } from "@/lib/storage";
import { speak } from "@/lib/tts";
import { cn } from "@/lib/utils";

const DECK_SIZE = 10;

function shuffle<T>(arr: T[]): T[] {
  const c = arr.slice();
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export default function FlashcardsPage() {
  const { testVersion, ready } = useTestVersion();
  const [deck, setDeck] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [stats, setStats] = useState({ knew: 0, didnt: 0 });
  const [done, setDone] = useState(false);

  const buildDeck = useMemo(
    () => () => {
      if (!ready) return;
      const pool = getQuestionsByVersion(testVersion);
      setDeck(shuffle(pool).slice(0, Math.min(DECK_SIZE, pool.length)));
      setIdx(0);
      setFlipped(false);
      setStats({ knew: 0, didnt: 0 });
      setDone(false);
    },
    [testVersion, ready],
  );

  useEffect(() => {
    buildDeck();
  }, [buildDeck]);

  if (!ready) {
    return <main className="p-6 text-center text-muted-foreground">Loading...</main>;
  }

  if (done) {
    return (
      <main className="mx-auto w-full max-w-xl flex-1 p-6 flex flex-col items-center justify-center gap-6">
        <div className="text-center">
          <h1 className="text-3xl font-semibold">Deck complete!</h1>
          <p className="lang-fa text-muted-foreground mt-1">دسته تمام شد</p>
          <p className="mt-4 text-lg">
            You knew <strong className="text-emerald-600">{stats.knew}</strong>{" "}
            of <strong>{deck.length}</strong>.
          </p>
        </div>
        <Button onClick={buildDeck} size="lg" className="gap-2">
          <RotateCw className="h-4 w-4" /> New deck
        </Button>
      </main>
    );
  }

  if (deck.length === 0) {
    return <main className="p-6 text-center text-muted-foreground">No questions.</main>;
  }

  const q = deck[idx];
  const cat = CATEGORIES[q.category];
  const progress = ((idx + (flipped ? 0.5 : 0)) / deck.length) * 100;

  const respond = (knew: boolean) => {
    recordAttempt({ questionId: q.id, mode: "flashcard", wasCorrect: knew });
    setStats((s) => (knew ? { ...s, knew: s.knew + 1 } : { ...s, didnt: s.didnt + 1 }));
    if (idx + 1 >= deck.length) {
      setDone(true);
    } else {
      setIdx(idx + 1);
      setFlipped(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-xl flex-1 p-4 sm:p-6 flex flex-col gap-4">
      <header className="space-y-2">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            Card {idx + 1} / {deck.length}
          </span>
          <span>
            ✓ {stats.knew} · ✗ {stats.didnt}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </header>

      <button
        type="button"
        onClick={() => {
          setFlipped((f) => {
            const nf = !f;
            if (nf) speak(q.answersEn[0]);
            return nf;
          });
        }}
        className="flex-1 text-start min-h-[60vh]"
        aria-label={flipped ? "Hide answer" : "Show answer"}
      >
        <Card className="h-full flex flex-col p-6 sm:p-8 cursor-pointer transition-transform active:scale-[0.99]">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Badge variant="secondary" className="gap-1">
              <span aria-hidden>{cat.emoji}</span> {cat.en}
            </Badge>
            {q.isSeniorEligible && <Badge variant="outline">65/20</Badge>}
            {q.isDynamic && <Badge variant="outline">Verify</Badge>}
          </div>

          <div className="flex-1 flex flex-col justify-center gap-6 mt-6">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <p className="text-2xl sm:text-3xl font-semibold leading-snug">
                  {q.questionEn}
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    speak(q.questionEn);
                  }}
                  className="shrink-0 rounded-full"
                  aria-label="Speak question"
                >
                  <Volume2 className="h-5 w-5" />
                </Button>
              </div>
              <p className="lang-fa text-lg text-muted-foreground">{q.questionFa}</p>
            </div>

            {flipped ? (
              <div className="space-y-3 border-t pt-6">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">
                  Answer
                </p>
                {q.answersEn.map((ans, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-start gap-3">
                      <p className="text-xl font-medium flex-1">• {ans}</p>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          speak(ans);
                        }}
                        className="shrink-0 rounded-full h-9 w-9"
                        aria-label={`Speak: ${ans}`}
                      >
                        <Volume2 className="h-4 w-4" />
                      </Button>
                    </div>
                    {q.answersFa[i] && (
                      <p className="lang-fa text-muted-foreground ms-4">
                        • {q.answersFa[i]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground italic">
                Tap card to reveal answer
              </p>
            )}
          </div>
        </Card>
      </button>

      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={() => respond(false)}
          variant="outline"
          size="lg"
          className={cn(
            "h-14 gap-2 border-2",
            flipped && "border-rose-500/30 hover:bg-rose-500/5",
          )}
        >
          <X className="h-5 w-5 text-rose-500" /> Don't know
        </Button>
        <Button
          onClick={() => respond(true)}
          size="lg"
          className={cn("h-14 gap-2", flipped ? "bg-emerald-600 hover:bg-emerald-600/90" : "")}
        >
          <Check className="h-5 w-5" /> I knew it
        </Button>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          if (idx + 1 >= deck.length) setDone(true);
          else {
            setIdx(idx + 1);
            setFlipped(false);
          }
        }}
        className="self-center text-muted-foreground gap-1"
      >
        Skip <ArrowRight className="h-3.5 w-3.5" />
      </Button>
    </main>
  );
}
