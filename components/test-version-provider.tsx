"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { getPrefs, setPrefs } from "@/lib/storage";
import type { TestVersion } from "@/data/questions";

type Ctx = {
  testVersion: TestVersion;
  setTestVersion: (v: TestVersion) => void;
  ready: boolean;
};

const TestVersionContext = createContext<Ctx | null>(null);

export function TestVersionProvider({ children }: { children: React.ReactNode }) {
  const [testVersion, setVersion] = useState<TestVersion>("2025");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setVersion(getPrefs().testVersion);
    setReady(true);
  }, []);

  const setTestVersion = useCallback((v: TestVersion) => {
    setPrefs({ testVersion: v });
    setVersion(v);
  }, []);

  return (
    <TestVersionContext.Provider value={{ testVersion, setTestVersion, ready }}>
      {children}
    </TestVersionContext.Provider>
  );
}

export function useTestVersion(): Ctx {
  const ctx = useContext(TestVersionContext);
  if (!ctx) throw new Error("useTestVersion must be used inside TestVersionProvider");
  return ctx;
}
