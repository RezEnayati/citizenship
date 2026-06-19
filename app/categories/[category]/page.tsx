"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { useTestVersion } from "@/components/test-version-provider";
import { QuestionCard } from "@/components/question-card";
import { Button } from "@/components/ui/button";
import {
  CATEGORIES,
  getQuestionsByVersion,
  type Category,
} from "@/data/questions";
import { getAttempts, masteryOf, type Attempt } from "@/lib/storage";

const VALID = new Set<string>(Object.keys(CATEGORIES));

export default function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = use(params);
  const { testVersion, ready } = useTestVersion();
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [attempts, setAttempts] = useState<Attempt[]>([]);

  useEffect(() => {
    setAttempts(getAttempts());
  }, []);

  if (!VALID.has(category)) notFound();
  const cat = category as Category;
  const info = CATEGORIES[cat];
  const questions = ready
    ? getQuestionsByVersion(testVersion).filter((q) => q.category === cat)
    : [];

  const toggle = (id: string) => {
    const next = new Set(expanded);
    next.has(id) ? next.delete(id) : next.add(id);
    setExpanded(next);
  };

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 p-4 sm:p-6">
      <Link
        href="/categories"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="h-4 w-4" /> All categories
      </Link>

      <header className="py-4">
        <h1 className="text-2xl sm:text-3xl font-semibold flex items-center gap-3">
          <span aria-hidden>{info.emoji}</span>
          {info.en}
        </h1>
        <p className="lang-fa text-muted-foreground">{info.fa}</p>
        <p className="text-sm text-muted-foreground mt-1">
          {questions.length} questions in this category
        </p>
      </header>

      <section className="space-y-3">
        {questions.map((q) => {
          const open = expanded.has(q.id);
          const m = masteryOf(q.id, attempts);
          return (
            <div key={q.id}>
              <button
                type="button"
                onClick={() => toggle(q.id)}
                className="w-full text-start"
                aria-expanded={open}
              >
                <QuestionCard question={q} showAnswer={open} mastery={m} />
              </button>
              {!open && (
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => toggle(q.id)}
                  className="px-3 -mt-1 text-muted-foreground"
                >
                  Show answer
                </Button>
              )}
            </div>
          );
        })}
      </section>
    </main>
  );
}
