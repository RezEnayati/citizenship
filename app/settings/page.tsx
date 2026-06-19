"use client";

import { useRouter } from "next/navigation";
import { Check, RotateCcw } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTestVersion } from "@/components/test-version-provider";
import { TEST_META } from "@/data/questions";
import { clearAll } from "@/lib/storage";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { testVersion, setTestVersion } = useTestVersion();
  const router = useRouter();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 p-4 sm:p-6 space-y-6">
      <header>
        <h1 className="text-2xl sm:text-3xl font-semibold">Settings</h1>
        <p className="lang-fa text-muted-foreground">تنظیمات</p>
      </header>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold">Which test are you taking?</h2>
          <p className="lang-fa text-sm text-muted-foreground">
            کدام آزمون را می‌دهید؟
          </p>
          <p className="text-sm text-muted-foreground">
            Determined by when you filed Form N-400.
          </p>
        </CardHeader>
        <CardContent className="grid gap-3">
          {(["2025", "2008"] as const).map((v) => {
            const m = TEST_META[v];
            const active = v === testVersion;
            return (
              <button
                key={v}
                type="button"
                onClick={() => setTestVersion(v)}
                className={cn(
                  "w-full text-start rounded-lg border-2 p-4 transition-colors",
                  active
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/40",
                )}
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{m.label}</span>
                  {active && <Check className="h-4 w-4 text-primary ms-auto" />}
                </div>
                <p className="lang-fa text-sm text-muted-foreground mt-1">
                  {m.labelFa}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{m.eligibility}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {m.questionsAsked} questions asked · {m.passingScore} correct to pass
                </p>
              </button>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold">Reset all progress</h2>
          <p className="text-sm text-muted-foreground">
            Erases every attempt and quiz session saved on this device.
          </p>
        </CardHeader>
        <CardContent>
          <Button
            variant="destructive"
            onClick={() => {
              if (confirm("Erase all study progress on this device?")) {
                clearAll();
                router.push("/");
                router.refresh();
              }
            }}
            className="gap-2"
          >
            <RotateCcw className="h-4 w-4" /> Reset
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
