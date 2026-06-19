"use client";

import { useMemo, useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useTestVersion } from "@/components/test-version-provider";
import { QuestionCard } from "@/components/question-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  CATEGORIES,
  getQuestionsByVersion,
  type Category,
} from "@/data/questions";
import { getAttempts, masteryOf, type Attempt } from "@/lib/storage";
import { cn } from "@/lib/utils";

type Filter = "all" | Category;

export default function BrowsePage() {
  const { testVersion, ready } = useTestVersion();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [attempts, setAttempts] = useState<Attempt[]>([]);

  useEffect(() => {
    setAttempts(getAttempts());
  }, []);

  const all = useMemo(
    () => (ready ? getQuestionsByVersion(testVersion) : []),
    [testVersion, ready],
  );

  const filtered = useMemo(() => {
    let list = all;
    if (filter !== "all") list = list.filter((q) => q.category === filter);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (item) =>
          item.questionEn.toLowerCase().includes(q) ||
          item.questionFa.includes(query.trim()) ||
          item.answersEn.some((a) => a.toLowerCase().includes(q)),
      );
    }
    return list;
  }, [all, filter, query]);

  const toggle = (id: string) => {
    const next = new Set(expanded);
    next.has(id) ? next.delete(id) : next.add(id);
    setExpanded(next);
  };

  const filterChips: { value: Filter; label: string }[] = [
    { value: "all", label: `All (${all.length})` },
    ...(Object.entries(CATEGORIES) as [Category, (typeof CATEGORIES)[Category]][]).map(
      ([key, info]) => ({
        value: key,
        label: `${info.emoji} ${info.en}`,
      }),
    ),
  ];

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 p-4 sm:p-6">
      <header className="space-y-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold">Browse</h1>
          <p className="lang-fa text-muted-foreground">مرور</p>
        </div>

        <div className="relative">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions or answers..."
            className="ps-10 h-11"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto py-1 -mx-1 px-1 no-scrollbar">
          {filterChips.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setFilter(c.value)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                filter === c.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-primary/40",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </header>

      {!ready && (
        <p className="text-muted-foreground text-center py-12">Loading...</p>
      )}

      {ready && filtered.length === 0 && (
        <p className="text-muted-foreground text-center py-12">
          No questions match your filter.
        </p>
      )}

      <section className="mt-4 space-y-3">
        {filtered.map((q) => {
          const m = masteryOf(q.id, attempts);
          const open = expanded.has(q.id);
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
