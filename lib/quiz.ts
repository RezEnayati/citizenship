// Quiz logic: pick N random questions, generate distractors, score.

import { getQuestionsByVersion, type Question, type TestVersion } from "@/data/questions";

export type QuizQuestion = {
  question: Question;
  options: string[]; // shuffled — includes one correct + 3 distractors
  correctOption: string;
};

function shuffle<T>(arr: T[]): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildQuiz(version: TestVersion, n: number): QuizQuestion[] {
  const pool = getQuestionsByVersion(version);
  if (pool.length === 0) return [];
  const picked = shuffle(pool).slice(0, Math.min(n, pool.length));
  return picked.map((q) => {
    const correct = q.answersEn[0];
    // Pull distractors from other questions in same category, then any.
    const sameCat = pool
      .filter((other) => other.id !== q.id && other.category === q.category)
      .flatMap((other) => other.answersEn);
    const anyOther = pool
      .filter((other) => other.id !== q.id)
      .flatMap((other) => other.answersEn);
    const distractorPool = Array.from(new Set([...sameCat, ...anyOther])).filter(
      (a) =>
        !q.answersEn.includes(a) &&
        a.length > 1 &&
        // Filter out dynamic "verify on USCIS" placeholders so they aren't picked as wrong answers.
        !/uscis\.gov|usa\.gov|varies by state/i.test(a),
    );
    const distractors = shuffle(distractorPool).slice(0, 3);
    const options = shuffle([correct, ...distractors]);
    return { question: q, options, correctOption: correct };
  });
}

export type QuizResult = {
  correct: number;
  total: number;
  passed: boolean;
  passingScore: number;
};

export function scoreQuiz(
  answers: { question: Question; chosen: string; correctOption: string }[],
  passingScore: number,
): QuizResult {
  const correct = answers.filter((a) => a.chosen === a.correctOption).length;
  return {
    correct,
    total: answers.length,
    passed: correct >= passingScore,
    passingScore,
  };
}
