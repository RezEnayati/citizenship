import {
  pgTable,
  uuid,
  integer,
  text,
  boolean,
  timestamp,
  pgEnum,
  index,
} from "drizzle-orm/pg-core";

export const testVersionEnum = pgEnum("test_version", ["2008", "2025"]);

export const categoryEnum = pgEnum("category", [
  "government",
  "history",
  "geography",
  "symbols",
  "holidays",
]);

export const studyModeEnum = pgEnum("study_mode", [
  "flashcard",
  "quiz",
  "browse",
]);

export const questions = pgTable(
  "questions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    testVersion: testVersionEnum("test_version").notNull(),
    number: integer("number").notNull(),
    category: categoryEnum("category").notNull(),
    questionEn: text("question_en").notNull(),
    questionFa: text("question_fa").notNull(),
    answersEn: text("answers_en").array().notNull(),
    answersFa: text("answers_fa").array().notNull(),
    isSeniorEligible: boolean("is_senior_eligible").default(false).notNull(),
    notesEn: text("notes_en"),
  },
  (t) => [
    index("questions_test_version_idx").on(t.testVersion),
    index("questions_test_version_category_idx").on(t.testVersion, t.category),
  ],
);

export const userPrefs = pgTable("user_prefs", {
  userId: text("user_id").primaryKey(),
  testVersion: testVersionEnum("test_version").notNull().default("2025"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const questionAttempts = pgTable(
  "question_attempts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id").notNull(),
    questionId: uuid("question_id")
      .notNull()
      .references(() => questions.id, { onDelete: "cascade" }),
    mode: studyModeEnum("mode").notNull(),
    wasCorrect: boolean("was_correct").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [
    index("attempts_user_question_idx").on(t.userId, t.questionId),
    index("attempts_user_created_idx").on(t.userId, t.createdAt),
  ],
);

export const quizSessions = pgTable("quiz_sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull(),
  testVersion: testVersionEnum("test_version").notNull(),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  finishedAt: timestamp("finished_at"),
  score: integer("score"),
  totalAsked: integer("total_asked"),
  passed: boolean("passed"),
});

export type Question = typeof questions.$inferSelect;
export type NewQuestion = typeof questions.$inferInsert;
export type UserPref = typeof userPrefs.$inferSelect;
export type QuestionAttempt = typeof questionAttempts.$inferSelect;
export type QuizSession = typeof quizSessions.$inferSelect;
