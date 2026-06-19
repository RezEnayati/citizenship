"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, Trophy, X } from "lucide-react";
import { useTestVersion } from "@/components/test-version-provider";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  CATEGORIES,
  getQuestionById,
  getQuestionsByVersion,
  type Category,
} from "@/data/questions";
import {
  getAttempts,
  getSessions,
  masteryOf,
  type Attempt,
  type QuizSession,
} from "@/lib/storage";
import { cn } from "@/lib/utils";

export default function ProgressPage() {
  const { testVersion, ready } = useTestVersion();
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [sessions, setSessions] = useState<QuizSession[]>([]);

  useEffect(() => {
    setAttempts(getAttempts());
    setSessions(getSessions());
  }, []);

  const pool = useMemo(
    () => (ready ? getQuestionsByVersion(testVersion) : []),
    [testVersion, ready],
  );

  const masteryCounts = useMemo(() => {
    const counts = { mastered: 0, learning: 0, unseen: 0 };
    for (const q of pool) counts[masteryOf(q.id, attempts)]++;
    return counts;
  }, [pool, attempts]);

  const percentMastered = pool.length
    ? Math.round((masteryCounts.mastered / pool.length) * 100)
    : 0;

  const byCategory = useMemo(() => {
    return (Object.keys(CATEGORIES) as Category[]).map((key) => {
      const inCat = pool.filter((q) => q.category === key);
      const mastered = inCat.filter((q) => masteryOf(q.id, attempts) === "mastered").length;
      return {
        key,
        info: CATEGORIES[key],
        total: inCat.length,
        mastered,
        pct: inCat.length ? Math.round((mastered / inCat.length) * 100) : 0,
      };
    });
  }, [pool, attempts]);

  const recentSessions = useMemo(
    () =>
      sessions
        .filter((s) => s.testVersion === testVersion && s.finishedAt)
        .sort((a, b) => (b.finishedAt ?? 0) - (a.finishedAt ?? 0))
        .slice(0, 5),
    [sessions, testVersion],
  );

  const strugglers = useMemo(() => {
    const wrongCounts = new Map<string, number>();
    for (const a of attempts) {
      if (!a.wasCorrect) wrongCounts.set(a.questionId, (wrongCounts.get(a.questionId) ?? 0) + 1);
    }
    return Array.from(wrongCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id, n]) => ({ q: getQuestionById(id), missed: n }))
      .filter((x): x is { q: NonNullable<ReturnType<typeof getQuestionById>>; missed: number } =>
        Boolean(x.q),
      );
  }, [attempts]);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 p-4 sm:p-6 space-y-6">
      <header className="py-2">
        <h1 className="text-2xl sm:text-3xl font-semibold">Your Progress</h1>
        <p className="lang-fa text-muted-foreground">پیشرفت شما</p>
      </header>

      <Card className="p-6">
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 shrink-0">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="8" fill="none" className="text-muted" />
              <circle
                cx="40"
                cy="40"
                r="34"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={213.6}
                strokeDashoffset={213.6 - (213.6 * percentMastered) / 100}
                strokeLinecap="round"
                className="text-emerald-500 transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-bold text-lg tabular-nums">
              {percentMastered}%
            </div>
          </div>
          <div>
            <p className="font-semibold text-lg">
              {masteryCounts.mastered} / {pool.length} mastered
            </p>
            <p className="text-sm text-muted-foreground">
              {masteryCounts.learning} learning · {masteryCounts.unseen} unseen
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Mastered = answered correctly in last 3 attempts
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">By category</h2>
        </CardHeader>
        <CardContent className="space-y-3">
          {byCategory.map((c) => (
            <Link key={c.key} href={`/categories/${c.key}`} className="block space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span aria-hidden>{c.info.emoji}</span>
                  <span className="font-medium">{c.info.en}</span>
                </span>
                <span className="text-muted-foreground tabular-nums">
                  {c.mastered}/{c.total}
                </span>
              </div>
              <Progress value={c.pct} className="h-2" />
            </Link>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold flex items-center gap-2">
            <Trophy className="h-5 w-5" /> Last quizzes
          </h2>
        </CardHeader>
        <CardContent>
          {recentSessions.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No quizzes finished yet. <Link className="underline" href="/quiz">Take one</Link>.
            </p>
          ) : (
            <ul className="space-y-2">
              {recentSessions.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between rounded-md border p-3"
                >
                  <span className="text-sm text-muted-foreground">
                    {new Date(s.finishedAt!).toLocaleString()}
                  </span>
                  <Badge
                    className={cn(
                      s.passed
                        ? "bg-emerald-500 hover:bg-emerald-500"
                        : "bg-rose-500 hover:bg-rose-500",
                      "text-white",
                    )}
                  >
                    {s.score}/{s.totalAsked} {s.passed ? "PASS" : "FAIL"}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {strugglers.length > 0 && (
        <Card>
          <CardHeader>
            <h2 className="font-semibold flex items-center gap-2">
              <X className="h-5 w-5 text-rose-500" /> Questions you keep missing
            </h2>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {strugglers.map((s) => (
                <li key={s.q.id}>
                  <Link
                    href={`/categories/${s.q.category}`}
                    className="block rounded-md border p-3 hover:border-primary/50"
                  >
                    <p className="font-medium">{s.q.questionEn}</p>
                    <p className="lang-fa text-sm text-muted-foreground">
                      {s.q.questionFa}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Missed {s.missed} time{s.missed === 1 ? "" : "s"}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {pool.length > 0 && masteryCounts.mastered === pool.length && (
        <Card className="bg-emerald-500/10 border-emerald-500/30">
          <CardContent className="flex items-center gap-3 p-6">
            <Check className="h-8 w-8 text-emerald-600" />
            <div>
              <p className="font-semibold">You've mastered everything!</p>
              <p className="text-sm text-muted-foreground">
                Schedule the interview when you're ready.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </main>
  );
}
