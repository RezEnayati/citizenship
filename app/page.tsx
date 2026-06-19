"use client";

import Link from "next/link";
import { BookOpen, Layers, FileQuestion, BarChart3, ListTree } from "lucide-react";
import { useTestVersion } from "@/components/test-version-provider";
import { Card } from "@/components/ui/card";
import { TEST_META } from "@/data/questions";

const TILES = [
  {
    href: "/browse",
    title: "Browse Questions",
    titleFa: "مرور سؤالات",
    desc: "Read every question with Farsi translation.",
    icon: BookOpen,
    color: "from-blue-500/15 to-blue-500/5",
  },
  {
    href: "/flashcards",
    title: "Flashcards",
    titleFa: "فلش‌کارت",
    desc: "Tap to flip. Mark what you know.",
    icon: Layers,
    color: "from-amber-500/15 to-amber-500/5",
  },
  {
    href: "/quiz",
    title: "Practice Quiz",
    titleFa: "آزمون تمرینی",
    desc: "Take a practice test like the real exam.",
    icon: FileQuestion,
    color: "from-red-500/15 to-red-500/5",
  },
  {
    href: "/categories",
    title: "By Category",
    titleFa: "بر اساس دسته",
    desc: "Drill one topic at a time.",
    icon: ListTree,
    color: "from-emerald-500/15 to-emerald-500/5",
  },
  {
    href: "/progress",
    title: "Your Progress",
    titleFa: "پیشرفت شما",
    desc: "See what you've mastered.",
    icon: BarChart3,
    color: "from-violet-500/15 to-violet-500/5",
  },
] as const;

export default function Home() {
  const { testVersion, ready } = useTestVersion();
  const meta = TEST_META[testVersion];

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 p-4 sm:p-6">
      <section className="py-6 sm:py-10">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Pass the US citizenship test.
        </h1>
        <p className="lang-fa text-muted-foreground text-lg mt-2">
          آزمون شهروندی آمریکا را قبول شوید.
        </p>
        {ready && (
          <p className="text-muted-foreground mt-4">
            You're studying for the <strong>{meta.label}</strong>. You'll be
            asked up to {meta.questionsAsked} questions and need{" "}
            <strong>{meta.passingScore} correct to pass</strong>.{" "}
            <Link href="/settings" className="underline underline-offset-4">
              Change
            </Link>
          </p>
        )}
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {TILES.map(({ href, title, titleFa, desc, icon: Icon, color }) => (
          <Link key={href} href={href} className="group">
            <Card
              className={`relative overflow-hidden bg-gradient-to-br ${color} transition-transform active:scale-[0.98] hover:shadow-md p-5 min-h-[120px]`}
            >
              <div className="flex items-start gap-4">
                <Icon className="h-8 w-8 shrink-0 text-foreground/70" aria-hidden />
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold leading-snug">{title}</h2>
                  <p className="lang-fa text-sm text-muted-foreground">{titleFa}</p>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </section>
    </main>
  );
}
