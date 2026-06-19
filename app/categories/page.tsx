"use client";

import Link from "next/link";
import { useTestVersion } from "@/components/test-version-provider";
import { Card } from "@/components/ui/card";
import { CATEGORIES, getQuestionsByVersion, type Category } from "@/data/questions";

export default function CategoriesPage() {
  const { testVersion, ready } = useTestVersion();
  const all = ready ? getQuestionsByVersion(testVersion) : [];
  const counts = (Object.keys(CATEGORIES) as Category[]).map((key) => ({
    key,
    info: CATEGORIES[key],
    count: all.filter((q) => q.category === key).length,
  }));

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 p-4 sm:p-6">
      <header className="py-6">
        <h1 className="text-2xl sm:text-3xl font-semibold">By Category</h1>
        <p className="lang-fa text-muted-foreground">بر اساس دسته</p>
      </header>

      <section className="grid gap-3 sm:grid-cols-2">
        {counts.map(({ key, info, count }) => (
          <Link key={key} href={`/categories/${key}`}>
            <Card className="p-5 transition-transform active:scale-[0.98] hover:shadow-md">
              <div className="flex items-center gap-3">
                <span className="text-3xl" aria-hidden>
                  {info.emoji}
                </span>
                <div className="flex-1">
                  <h2 className="font-semibold">{info.en}</h2>
                  <p className="lang-fa text-sm text-muted-foreground">{info.fa}</p>
                </div>
                <span className="text-2xl font-semibold text-muted-foreground tabular-nums">
                  {count}
                </span>
              </div>
            </Card>
          </Link>
        ))}
      </section>
    </main>
  );
}
