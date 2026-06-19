"use client";

import { Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { isTTSSupported, speak } from "@/lib/tts";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  lang?: string;
  label?: string;
  size?: "sm" | "default" | "icon";
  className?: string;
};

export function TTSButton({ text, lang = "en-US", label, size = "icon", className }: Props) {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(isTTSSupported());
  }, []);

  if (!supported) return null;

  return (
    <Button
      type="button"
      variant="outline"
      size={size}
      aria-label={label ?? `Speak: ${text.slice(0, 40)}`}
      onClick={(e) => {
        e.stopPropagation();
        speak(text, lang);
      }}
      className={cn("shrink-0 rounded-full active:scale-95 transition-transform", className)}
    >
      <Volume2 className="h-5 w-5" aria-hidden />
      {size !== "icon" && <span className="ms-2">Listen</span>}
    </Button>
  );
}
