/**
 * USCIS Naturalization Civics Test — question pool.
 *
 * Two versions coexist (see CITIZENSHIP-TEST-GUIDE.md):
 *   - 2008 test (100 questions): filed N-400 before Oct 20, 2025
 *   - 2025 test (128 questions): filed N-400 on or after Oct 20, 2025
 *
 * Question content sourced from the public USCIS question banks:
 *   https://www.uscis.gov/citizenship/find-study-materials-and-resources
 *
 * For state/officeholder questions, answers are marked DYNAMIC — those
 * must be verified against the current USCIS PDF or usa.gov near the
 * interview date.
 *
 * Farsi translations are study aids ONLY — the test is oral and the
 * applicant must answer in English (unless 65/20 exempt).
 */

export type Category =
  | "government"
  | "history"
  | "geography"
  | "symbols"
  | "holidays";

export type TestVersion = "2008" | "2025";

export type Question = {
  /** Stable slug used as ID across versions. */
  id: string;
  testVersion: TestVersion;
  /** Original USCIS question number within its test version. */
  number: number;
  category: Category;
  questionEn: string;
  questionFa: string;
  answersEn: string[];
  answersFa: string[];
  /** Marked subset for 65+ / 20-year LPR special-consideration applicants. */
  isSeniorEligible?: boolean;
  /** For dynamic answers (current president, governor, etc). */
  isDynamic?: boolean;
  notesEn?: string;
};

// Reusable answer fragments (DRY)
const BRANCHES_EN = [
  "Congress (legislative)",
  "President (executive)",
  "the courts (judicial)",
];
const BRANCHES_FA = [
  "کنگره (قانون‌گذاری)",
  "رئیس‌جمهور (اجرایی)",
  "دادگاه‌ها (قضایی)",
];

/* ----------------------------------------------------------------------
 * 2025 TEST (128-question pool) — current for N-400 filed on/after Oct 20, 2025
 *
 * NOTE: This file ships with a curated subset (~30) to demo the app.
 * Run scripts/expand-questions.ts (or open a PR with the full PDF data)
 * to expand to the full 128 from the USCIS source.
 * ---------------------------------------------------------------------- */

const test2025: Question[] = [
  // === American Government — Principles of Democracy ===
  {
    id: "2025-1",
    testVersion: "2025",
    number: 1,
    category: "government",
    questionEn: "What is the form of government of the United States?",
    questionFa: "شکل دولت ایالات متحده چیست؟",
    answersEn: ["Republic", "Constitution-based federal republic", "Representative democracy"],
    answersFa: ["جمهوری", "جمهوری فدرال مبتنی بر قانون اساسی", "دموکراسی نمایندگی"],
    isSeniorEligible: true,
  },
  {
    id: "2025-3",
    testVersion: "2025",
    number: 3,
    category: "government",
    questionEn: "Name one important idea found in the Declaration of Independence.",
    questionFa: "یک ایده مهم را که در اعلامیه استقلال یافت می‌شود، نام ببرید.",
    answersEn: [
      "People are born with natural rights",
      "The power of government comes from the people",
      "The people can change their government if it hurts their natural rights",
      "All people are created equal",
    ],
    answersFa: [
      "مردم با حقوق طبیعی متولد می‌شوند",
      "قدرت دولت از مردم می‌آید",
      "مردم می‌توانند دولت خود را تغییر دهند اگر به حقوق طبیعی آن‌ها آسیب برساند",
      "همه مردم برابر آفریده شده‌اند",
    ],
  },
  {
    id: "2025-4",
    testVersion: "2025",
    number: 4,
    category: "government",
    questionEn: "What is the supreme law of the land?",
    questionFa: "قانون عالی کشور چیست؟",
    answersEn: ["(U.S.) Constitution"],
    answersFa: ["قانون اساسی (ایالات متحده)"],
    isSeniorEligible: true,
  },
  {
    id: "2025-5",
    testVersion: "2025",
    number: 5,
    category: "government",
    questionEn: "What does the Constitution do?",
    questionFa: "قانون اساسی چه می‌کند؟",
    answersEn: [
      "Forms the government",
      "Defines powers of government",
      "Defines the parts of government",
      "Protects the rights of the people",
    ],
    answersFa: [
      "دولت را تشکیل می‌دهد",
      "اختیارات دولت را تعریف می‌کند",
      "اجزای دولت را تعریف می‌کند",
      "از حقوق مردم محافظت می‌کند",
    ],
  },
  {
    id: "2025-7",
    testVersion: "2025",
    number: 7,
    category: "government",
    questionEn: "What are the first three words of the Constitution?",
    questionFa: "سه کلمه اول قانون اساسی چیست؟",
    answersEn: ["We the People"],
    answersFa: ["ما مردم"],
    isSeniorEligible: true,
  },
  {
    id: "2025-12",
    testVersion: "2025",
    number: 12,
    category: "government",
    questionEn: "What is the Bill of Rights?",
    questionFa: "منشور حقوق چیست؟",
    answersEn: ["The first ten amendments to the Constitution"],
    answersFa: ["ده اصلاحیه اول قانون اساسی"],
  },

  // === American Government — System of Government ===
  {
    id: "2025-26",
    testVersion: "2025",
    number: 26,
    category: "government",
    questionEn: "Name the three branches of the government.",
    questionFa: "سه قوه دولت را نام ببرید.",
    answersEn: BRANCHES_EN,
    answersFa: BRANCHES_FA,
    notesEn: "Must name all three.",
  },
  {
    id: "2025-28",
    testVersion: "2025",
    number: 28,
    category: "government",
    questionEn: "Name one power of the U.S. Congress.",
    questionFa: "یک اختیار کنگره ایالات متحده را نام ببرید.",
    answersEn: ["Writes laws", "Declares war", "Makes the federal budget"],
    answersFa: ["قوانین را می‌نویسد", "اعلام جنگ می‌کند", "بودجه فدرال را تهیه می‌کند"],
  },
  {
    id: "2025-29",
    testVersion: "2025",
    number: 29,
    category: "government",
    questionEn: "How many U.S. Senators are there?",
    questionFa: "چند سناتور ایالات متحده وجود دارد؟",
    answersEn: ["100 (one hundred)"],
    answersFa: ["۱۰۰ (یکصد)"],
    isSeniorEligible: true,
  },
  {
    id: "2025-31",
    testVersion: "2025",
    number: 31,
    category: "government",
    questionEn: "Who is one of your state's U.S. Senators now?",
    questionFa: "اکنون یکی از سناتورهای ایالتی شما در ایالات متحده کیست؟",
    answersEn: ["Answer varies by state — check senate.gov"],
    answersFa: ["پاسخ بسته به ایالت متفاوت است — senate.gov را بررسی کنید"],
    isDynamic: true,
    notesEn: "Verify the current senator for your dad's state of residence.",
  },
  {
    id: "2025-33",
    testVersion: "2025",
    number: 33,
    category: "government",
    questionEn: "The House of Representatives has how many voting members?",
    questionFa: "مجلس نمایندگان چند نماینده با حق رأی دارد؟",
    answersEn: ["435 (four hundred thirty-five)"],
    answersFa: ["۴۳۵ (چهارصد و سی و پنج)"],
  },
  {
    id: "2025-43",
    testVersion: "2025",
    number: 43,
    category: "government",
    questionEn: "What is the name of the President of the United States now?",
    questionFa: "نام رئیس‌جمهور فعلی ایالات متحده چیست؟",
    answersEn: ["Visit uscis.gov or usa.gov for the current officeholder"],
    answersFa: ["برای دیدن رئیس‌جمهور فعلی به uscis.gov یا usa.gov مراجعه کنید"],
    isDynamic: true,
    isSeniorEligible: true,
  },
  {
    id: "2025-44",
    testVersion: "2025",
    number: 44,
    category: "government",
    questionEn: "What is the name of the Vice President of the United States now?",
    questionFa: "نام معاون رئیس‌جمهور فعلی ایالات متحده چیست؟",
    answersEn: ["Visit uscis.gov or usa.gov for the current officeholder"],
    answersFa: ["برای دیدن معاون رئیس‌جمهور فعلی به uscis.gov یا usa.gov مراجعه کنید"],
    isDynamic: true,
  },
  {
    id: "2025-50",
    testVersion: "2025",
    number: 50,
    category: "government",
    questionEn: "Who is the Commander in Chief of the military?",
    questionFa: "فرمانده کل نیروهای نظامی کیست؟",
    answersEn: ["The President"],
    answersFa: ["رئیس‌جمهور"],
    isSeniorEligible: true,
  },
  {
    id: "2025-52",
    testVersion: "2025",
    number: 52,
    category: "government",
    questionEn: "What is the highest court in the United States?",
    questionFa: "بالاترین دادگاه ایالات متحده کدام است؟",
    answersEn: ["The Supreme Court"],
    answersFa: ["دیوان عالی کشور"],
    isSeniorEligible: true,
  },
  {
    id: "2025-53",
    testVersion: "2025",
    number: 53,
    category: "government",
    questionEn: "How many Justices are on the Supreme Court?",
    questionFa: "دیوان عالی چند قاضی دارد؟",
    answersEn: ["9 (nine)"],
    answersFa: ["۹ (نه)"],
  },

  // === American Government — Rights and Responsibilities ===
  {
    id: "2025-65",
    testVersion: "2025",
    number: 65,
    category: "government",
    questionEn: "What is one right or freedom from the First Amendment?",
    questionFa: "یک حق یا آزادی از اصلاحیه اول چیست؟",
    answersEn: ["Speech", "Religion", "Assembly", "Press", "Petition the government"],
    answersFa: ["گفتار (بیان)", "دین", "اجتماع", "مطبوعات", "درخواست از دولت"],
    isSeniorEligible: true,
  },
  {
    id: "2025-71",
    testVersion: "2025",
    number: 71,
    category: "government",
    questionEn: "What is one promise you make when you become a United States citizen?",
    questionFa: "یک قول که هنگام شهروند ایالات متحده شدن می‌دهید چیست؟",
    answersEn: [
      "Give up loyalty to other countries",
      "Defend the Constitution and laws of the United States",
      "Obey the laws of the United States",
      "Serve in the U.S. military if needed",
      "Serve (do important work for) the nation if needed",
      "Be loyal to the United States",
    ],
    answersFa: [
      "از وفاداری به کشورهای دیگر دست بکشید",
      "از قانون اساسی و قوانین ایالات متحده دفاع کنید",
      "از قوانین ایالات متحده اطاعت کنید",
      "در صورت نیاز در ارتش ایالات متحده خدمت کنید",
      "در صورت نیاز برای کشور کار مهم انجام دهید",
      "به ایالات متحده وفادار باشید",
    ],
  },

  // === American History — Colonial Period and Independence ===
  {
    id: "2025-79",
    testVersion: "2025",
    number: 79,
    category: "history",
    questionEn: "When was the Declaration of Independence adopted?",
    questionFa: "اعلامیه استقلال چه زمانی تصویب شد؟",
    answersEn: ["July 4, 1776"],
    answersFa: ["۴ ژوئیه ۱۷۷۶"],
    isSeniorEligible: true,
  },
  {
    id: "2025-80",
    testVersion: "2025",
    number: 80,
    category: "history",
    questionEn: "Who wrote the Declaration of Independence?",
    questionFa: "اعلامیه استقلال را چه کسی نوشت؟",
    answersEn: ["(Thomas) Jefferson"],
    answersFa: ["(توماس) جفرسون"],
  },
  {
    id: "2025-87",
    testVersion: "2025",
    number: 87,
    category: "history",
    questionEn: "Why did the colonists fight the British?",
    questionFa: "چرا مهاجران علیه بریتانیا جنگیدند؟",
    answersEn: [
      "Because of high taxes (taxation without representation)",
      "Because the British army stayed in their houses (boarding, quartering)",
      "Because they didn't have self-government",
    ],
    answersFa: [
      "به خاطر مالیات‌های بالا (مالیات بدون نمایندگی)",
      "زیرا ارتش بریتانیا در خانه‌های آنها می‌ماند",
      "زیرا خودگردانی نداشتند",
    ],
  },

  // === American History — 1800s ===
  {
    id: "2025-99",
    testVersion: "2025",
    number: 99,
    category: "history",
    questionEn: "Name one war fought by the United States in the 1800s.",
    questionFa: "یک جنگ را که ایالات متحده در قرن نوزدهم به آن پرداخت نام ببرید.",
    answersEn: ["War of 1812", "Mexican-American War", "Civil War", "Spanish-American War"],
    answersFa: ["جنگ ۱۸۱۲", "جنگ مکزیک-آمریکا", "جنگ داخلی", "جنگ اسپانیا-آمریکا"],
  },
  {
    id: "2025-101",
    testVersion: "2025",
    number: 101,
    category: "history",
    questionEn: "What did the Emancipation Proclamation do?",
    questionFa: "اعلامیه آزادی بردگان چه کرد؟",
    answersEn: [
      "Freed the slaves",
      "Freed slaves in the Confederacy",
      "Freed slaves in most Southern states",
    ],
    answersFa: [
      "بردگان را آزاد کرد",
      "بردگان را در کنفدراسیون آزاد کرد",
      "بردگان را در بیشتر ایالت‌های جنوبی آزاد کرد",
    ],
  },

  // === American History — Recent History ===
  {
    id: "2025-110",
    testVersion: "2025",
    number: 110,
    category: "history",
    questionEn: "Name one U.S. military conflict after the September 11, 2001 attacks.",
    questionFa: "یک درگیری نظامی ایالات متحده پس از حملات ۱۱ سپتامبر ۲۰۰۱ نام ببرید.",
    answersEn: ["(Global) War on Terror", "War in Afghanistan", "War in Iraq"],
    answersFa: ["جنگ (جهانی) با ترور", "جنگ افغانستان", "جنگ عراق"],
  },

  // === Integrated Civics — Geography ===
  {
    id: "2025-115",
    testVersion: "2025",
    number: 115,
    category: "geography",
    questionEn: "Name one of the two longest rivers in the United States.",
    questionFa: "یکی از دو رود بلند ایالات متحده را نام ببرید.",
    answersEn: ["Missouri (River)", "Mississippi (River)"],
    answersFa: ["رود میسوری", "رود می‌سی‌سی‌پی"],
  },
  {
    id: "2025-117",
    testVersion: "2025",
    number: 117,
    category: "geography",
    questionEn: "What ocean is on the West Coast of the United States?",
    questionFa: "کدام اقیانوس در ساحل غربی ایالات متحده است؟",
    answersEn: ["Pacific (Ocean)"],
    answersFa: ["اقیانوس آرام"],
  },
  {
    id: "2025-118",
    testVersion: "2025",
    number: 118,
    category: "geography",
    questionEn: "What ocean is on the East Coast of the United States?",
    questionFa: "کدام اقیانوس در ساحل شرقی ایالات متحده است؟",
    answersEn: ["Atlantic (Ocean)"],
    answersFa: ["اقیانوس اطلس"],
  },
  {
    id: "2025-121",
    testVersion: "2025",
    number: 121,
    category: "geography",
    questionEn: "What is the capital of the United States?",
    questionFa: "پایتخت ایالات متحده چیست؟",
    answersEn: ["Washington, D.C."],
    answersFa: ["واشینگتن، دی.سی."],
    isSeniorEligible: true,
  },

  // === Integrated Civics — Symbols ===
  {
    id: "2025-123",
    testVersion: "2025",
    number: 123,
    category: "symbols",
    questionEn: "Why does the flag have 13 stripes?",
    questionFa: "چرا پرچم ۱۳ خط دارد؟",
    answersEn: [
      "Because there were 13 original colonies",
      "Because the stripes represent the original colonies",
    ],
    answersFa: [
      "زیرا ۱۳ مستعمره اصلی وجود داشت",
      "زیرا خطوط نمایانگر مستعمرات اصلی هستند",
    ],
  },
  {
    id: "2025-124",
    testVersion: "2025",
    number: 124,
    category: "symbols",
    questionEn: "Why does the flag have 50 stars?",
    questionFa: "چرا پرچم ۵۰ ستاره دارد؟",
    answersEn: ["There is one star for each state"],
    answersFa: ["برای هر ایالت یک ستاره وجود دارد"],
    isSeniorEligible: true,
  },

  // === Integrated Civics — Holidays ===
  {
    id: "2025-127",
    testVersion: "2025",
    number: 127,
    category: "holidays",
    questionEn: "When do we celebrate Independence Day?",
    questionFa: "روز استقلال را چه زمانی جشن می‌گیریم؟",
    answersEn: ["July 4"],
    answersFa: ["۴ ژوئیه"],
    isSeniorEligible: true,
  },
  {
    id: "2025-128",
    testVersion: "2025",
    number: 128,
    category: "holidays",
    questionEn: "Name two national U.S. holidays.",
    questionFa: "دو تعطیلات ملی ایالات متحده را نام ببرید.",
    answersEn: [
      "New Year's Day",
      "Martin Luther King, Jr. Day",
      "Presidents' Day",
      "Memorial Day",
      "Juneteenth",
      "Independence Day",
      "Labor Day",
      "Columbus Day / Indigenous Peoples' Day",
      "Veterans Day",
      "Thanksgiving",
      "Christmas",
    ],
    answersFa: [
      "روز سال نو",
      "روز مارتین لوتر کینگ جونیور",
      "روز رؤسای جمهور",
      "روز یادبود",
      "جون‌تینث",
      "روز استقلال",
      "روز کارگر",
      "روز کلمبوس / روز مردمان بومی",
      "روز کهنه‌سربازان",
      "روز شکرگزاری",
      "کریسمس",
    ],
  },
];

/* ----------------------------------------------------------------------
 * 2008 TEST (100-question pool) — for N-400 filed before Oct 20, 2025
 *
 * Curated subset (~25). Expand from
 * https://www.uscis.gov/citizenship/find-study-materials-and-resources
 * ---------------------------------------------------------------------- */

const test2008: Question[] = [
  {
    id: "2008-1",
    testVersion: "2008",
    number: 1,
    category: "government",
    questionEn: "What is the supreme law of the land?",
    questionFa: "قانون عالی کشور چیست؟",
    answersEn: ["the Constitution"],
    answersFa: ["قانون اساسی"],
    isSeniorEligible: true,
  },
  {
    id: "2008-2",
    testVersion: "2008",
    number: 2,
    category: "government",
    questionEn: "What does the Constitution do?",
    questionFa: "قانون اساسی چه می‌کند؟",
    answersEn: [
      "sets up the government",
      "defines the government",
      "protects basic rights of Americans",
    ],
    answersFa: [
      "دولت را تشکیل می‌دهد",
      "دولت را تعریف می‌کند",
      "از حقوق اساسی آمریکایی‌ها محافظت می‌کند",
    ],
  },
  {
    id: "2008-3",
    testVersion: "2008",
    number: 3,
    category: "government",
    questionEn:
      "The idea of self-government is in the first three words of the Constitution. What are these words?",
    questionFa:
      "ایده خودگردانی در سه کلمه اول قانون اساسی است. این کلمات چیستند؟",
    answersEn: ["We the People"],
    answersFa: ["ما مردم"],
    isSeniorEligible: true,
  },
  {
    id: "2008-4",
    testVersion: "2008",
    number: 4,
    category: "government",
    questionEn: "What is an amendment?",
    questionFa: "اصلاحیه چیست؟",
    answersEn: ["a change (to the Constitution)", "an addition (to the Constitution)"],
    answersFa: ["تغییر (در قانون اساسی)", "افزودنی (به قانون اساسی)"],
  },
  {
    id: "2008-5",
    testVersion: "2008",
    number: 5,
    category: "government",
    questionEn: "What do we call the first ten amendments to the Constitution?",
    questionFa: "ده اصلاحیه اول قانون اساسی را چه می‌نامیم؟",
    answersEn: ["the Bill of Rights"],
    answersFa: ["منشور حقوق"],
  },
  {
    id: "2008-6",
    testVersion: "2008",
    number: 6,
    category: "government",
    questionEn: "What is one right or freedom from the First Amendment?",
    questionFa: "یک حق یا آزادی از اصلاحیه اول چیست؟",
    answersEn: ["speech", "religion", "assembly", "press", "petition the government"],
    answersFa: ["گفتار", "دین", "اجتماع", "مطبوعات", "درخواست از دولت"],
    isSeniorEligible: true,
  },
  {
    id: "2008-13",
    testVersion: "2008",
    number: 13,
    category: "government",
    questionEn: "Name one branch or part of the government.",
    questionFa: "یک قوه یا بخش دولت را نام ببرید.",
    answersEn: BRANCHES_EN,
    answersFa: BRANCHES_FA,
    isSeniorEligible: true,
  },
  {
    id: "2008-16",
    testVersion: "2008",
    number: 16,
    category: "government",
    questionEn: "Who makes federal laws?",
    questionFa: "چه کسی قوانین فدرال را تصویب می‌کند؟",
    answersEn: ["Congress", "Senate and House (of Representatives)", "(U.S. or national) legislature"],
    answersFa: ["کنگره", "سنا و مجلس (نمایندگان)", "قوه مقننه (ملی)"],
  },
  {
    id: "2008-17",
    testVersion: "2008",
    number: 17,
    category: "government",
    questionEn: "What are the two parts of the U.S. Congress?",
    questionFa: "دو بخش کنگره ایالات متحده چیست؟",
    answersEn: ["the Senate and House (of Representatives)"],
    answersFa: ["سنا و مجلس (نمایندگان)"],
  },
  {
    id: "2008-18",
    testVersion: "2008",
    number: 18,
    category: "government",
    questionEn: "How many U.S. Senators are there?",
    questionFa: "چند سناتور ایالات متحده وجود دارد؟",
    answersEn: ["one hundred (100)"],
    answersFa: ["یکصد (۱۰۰)"],
  },
  {
    id: "2008-20",
    testVersion: "2008",
    number: 20,
    category: "government",
    questionEn: "Who is one of your state's U.S. Senators now?",
    questionFa: "اکنون یکی از سناتورهای ایالتی شما در ایالات متحده کیست؟",
    answersEn: ["Answer varies by state — check senate.gov"],
    answersFa: ["پاسخ بسته به ایالت متفاوت است — senate.gov را بررسی کنید"],
    isDynamic: true,
  },
  {
    id: "2008-28",
    testVersion: "2008",
    number: 28,
    category: "government",
    questionEn: "What is the name of the President of the United States now?",
    questionFa: "نام رئیس‌جمهور فعلی ایالات متحده چیست؟",
    answersEn: ["Visit uscis.gov or usa.gov for the current officeholder"],
    answersFa: ["برای دیدن رئیس‌جمهور فعلی به uscis.gov یا usa.gov مراجعه کنید"],
    isDynamic: true,
    isSeniorEligible: true,
  },
  {
    id: "2008-32",
    testVersion: "2008",
    number: 32,
    category: "government",
    questionEn: "Who is the Commander in Chief of the military?",
    questionFa: "فرمانده کل نیروهای نظامی کیست؟",
    answersEn: ["the President"],
    answersFa: ["رئیس‌جمهور"],
    isSeniorEligible: true,
  },
  {
    id: "2008-36",
    testVersion: "2008",
    number: 36,
    category: "government",
    questionEn: "What are two Cabinet-level positions?",
    questionFa: "دو سمت کابینه را نام ببرید.",
    answersEn: [
      "Secretary of State",
      "Secretary of the Treasury",
      "Secretary of Defense",
      "Attorney General",
      "Secretary of Education",
      "Secretary of Labor",
      "Vice President",
    ],
    answersFa: [
      "وزیر امور خارجه",
      "وزیر خزانه‌داری",
      "وزیر دفاع",
      "دادستان کل",
      "وزیر آموزش",
      "وزیر کار",
      "معاون رئیس‌جمهور",
    ],
  },
  {
    id: "2008-39",
    testVersion: "2008",
    number: 39,
    category: "government",
    questionEn: "How many justices are on the Supreme Court?",
    questionFa: "دیوان عالی چند قاضی دارد؟",
    answersEn: ["nine (9)"],
    answersFa: ["نه (۹)"],
  },
  {
    id: "2008-50",
    testVersion: "2008",
    number: 50,
    category: "government",
    questionEn: "Name one right only for United States citizens.",
    questionFa: "یک حق منحصر به شهروندان ایالات متحده را نام ببرید.",
    answersEn: ["vote in a federal election", "run for federal office"],
    answersFa: ["رأی دادن در انتخابات فدرال", "نامزد شدن برای دفتر فدرال"],
    isSeniorEligible: true,
  },
  {
    id: "2008-56",
    testVersion: "2008",
    number: 56,
    category: "government",
    questionEn: "When is the last day you can send in federal income tax forms?",
    questionFa: "آخرین روز ارسال فرم‌های مالیات بر درآمد فدرال چه روزی است؟",
    answersEn: ["April 15"],
    answersFa: ["۱۵ آوریل"],
    isSeniorEligible: true,
  },
  {
    id: "2008-58",
    testVersion: "2008",
    number: 58,
    category: "history",
    questionEn: "What is one reason colonists came to America?",
    questionFa: "یک دلیل آمدن مهاجران به آمریکا چیست؟",
    answersEn: ["freedom", "political liberty", "religious freedom", "economic opportunity", "practice their religion", "escape persecution"],
    answersFa: ["آزادی", "آزادی سیاسی", "آزادی مذهبی", "فرصت اقتصادی", "تمرین دین خود", "فرار از آزار"],
  },
  {
    id: "2008-65",
    testVersion: "2008",
    number: 65,
    category: "history",
    questionEn: "What happened at the Constitutional Convention?",
    questionFa: "در کنوانسیون قانون اساسی چه اتفاقی افتاد؟",
    answersEn: ["The Constitution was written", "The Founding Fathers wrote the Constitution"],
    answersFa: ["قانون اساسی نوشته شد", "بنیان‌گذاران قانون اساسی را نوشتند"],
  },
  {
    id: "2008-70",
    testVersion: "2008",
    number: 70,
    category: "history",
    questionEn: "Who was the first President?",
    questionFa: "اولین رئیس‌جمهور که بود؟",
    answersEn: ["(George) Washington"],
    answersFa: ["(جورج) واشینگتن"],
    isSeniorEligible: true,
  },
  {
    id: "2008-75",
    testVersion: "2008",
    number: 75,
    category: "history",
    questionEn: "What was one important thing that Abraham Lincoln did?",
    questionFa: "یک کار مهم که آبراهام لینکلن انجام داد چه بود؟",
    answersEn: [
      "freed the slaves (Emancipation Proclamation)",
      "saved (or preserved) the Union",
      "led the United States during the Civil War",
    ],
    answersFa: [
      "بردگان را آزاد کرد (اعلامیه آزادی)",
      "اتحادیه را نجات داد (یا حفظ کرد)",
      "ایالات متحده را در طول جنگ داخلی رهبری کرد",
    ],
  },
  {
    id: "2008-88",
    testVersion: "2008",
    number: 88,
    category: "geography",
    questionEn: "Name one of the two longest rivers in the United States.",
    questionFa: "یکی از دو رود بلند ایالات متحده را نام ببرید.",
    answersEn: ["Missouri (River)", "Mississippi (River)"],
    answersFa: ["رود میسوری", "رود می‌سی‌سی‌پی"],
  },
  {
    id: "2008-89",
    testVersion: "2008",
    number: 89,
    category: "geography",
    questionEn: "What ocean is on the West Coast of the United States?",
    questionFa: "کدام اقیانوس در ساحل غربی ایالات متحده است؟",
    answersEn: ["Pacific (Ocean)"],
    answersFa: ["اقیانوس آرام"],
  },
  {
    id: "2008-90",
    testVersion: "2008",
    number: 90,
    category: "geography",
    questionEn: "What ocean is on the East Coast of the United States?",
    questionFa: "کدام اقیانوس در ساحل شرقی ایالات متحده است؟",
    answersEn: ["Atlantic (Ocean)"],
    answersFa: ["اقیانوس اطلس"],
  },
  {
    id: "2008-94",
    testVersion: "2008",
    number: 94,
    category: "geography",
    questionEn: "What is the capital of the United States?",
    questionFa: "پایتخت ایالات متحده چیست؟",
    answersEn: ["Washington, D.C."],
    answersFa: ["واشینگتن، دی.سی."],
    isSeniorEligible: true,
  },
  {
    id: "2008-96",
    testVersion: "2008",
    number: 96,
    category: "symbols",
    questionEn: "Why does the flag have 13 stripes?",
    questionFa: "چرا پرچم ۱۳ خط دارد؟",
    answersEn: [
      "because there were 13 original colonies",
      "because the stripes represent the original colonies",
    ],
    answersFa: [
      "زیرا ۱۳ مستعمره اصلی وجود داشت",
      "زیرا خطوط نمایانگر مستعمرات اصلی هستند",
    ],
  },
  {
    id: "2008-97",
    testVersion: "2008",
    number: 97,
    category: "symbols",
    questionEn: "Why does the flag have 50 stars?",
    questionFa: "چرا پرچم ۵۰ ستاره دارد؟",
    answersEn: ["because there is one star for each state"],
    answersFa: ["برای هر ایالت یک ستاره وجود دارد"],
    isSeniorEligible: true,
  },
  {
    id: "2008-99",
    testVersion: "2008",
    number: 99,
    category: "holidays",
    questionEn: "When do we celebrate Independence Day?",
    questionFa: "روز استقلال را چه زمانی جشن می‌گیریم؟",
    answersEn: ["July 4"],
    answersFa: ["۴ ژوئیه"],
    isSeniorEligible: true,
  },
  {
    id: "2008-100",
    testVersion: "2008",
    number: 100,
    category: "holidays",
    questionEn: "Name two national U.S. holidays.",
    questionFa: "دو تعطیلات ملی ایالات متحده را نام ببرید.",
    answersEn: [
      "New Year's Day",
      "Martin Luther King, Jr. Day",
      "Presidents' Day",
      "Memorial Day",
      "Independence Day",
      "Labor Day",
      "Columbus Day",
      "Veterans Day",
      "Thanksgiving",
      "Christmas",
    ],
    answersFa: [
      "روز سال نو",
      "روز مارتین لوتر کینگ جونیور",
      "روز رؤسای جمهور",
      "روز یادبود",
      "روز استقلال",
      "روز کارگر",
      "روز کلمبوس",
      "روز کهنه‌سربازان",
      "روز شکرگزاری",
      "کریسمس",
    ],
  },
];

export const ALL_QUESTIONS: Question[] = [...test2025, ...test2008];

export const CATEGORIES: Record<Category, { en: string; fa: string; emoji: string }> = {
  government: { en: "American Government", fa: "دولت آمریکا", emoji: "🏛️" },
  history: { en: "American History", fa: "تاریخ آمریکا", emoji: "📜" },
  geography: { en: "Geography", fa: "جغرافیا", emoji: "🗺️" },
  symbols: { en: "Symbols", fa: "نمادها", emoji: "🇺🇸" },
  holidays: { en: "Holidays", fa: "تعطیلات", emoji: "🎉" },
};

export const TEST_META: Record<
  TestVersion,
  {
    label: string;
    labelFa: string;
    poolSize: number;
    questionsAsked: number;
    passingScore: number;
    eligibility: string;
    eligibilityFa: string;
  }
> = {
  "2025": {
    label: "2025 Test (128 questions)",
    labelFa: "آزمون ۲۰۲۵ (۱۲۸ سؤال)",
    poolSize: 128,
    questionsAsked: 20,
    passingScore: 12,
    eligibility: "For N-400 filed on or after Oct 20, 2025",
    eligibilityFa: "برای N-400 ارسال‌شده در تاریخ ۲۰ اکتبر ۲۰۲۵ یا پس از آن",
  },
  "2008": {
    label: "2008 Test (100 questions)",
    labelFa: "آزمون ۲۰۰۸ (۱۰۰ سؤال)",
    poolSize: 100,
    questionsAsked: 10,
    passingScore: 6,
    eligibility: "For N-400 filed before Oct 20, 2025",
    eligibilityFa: "برای N-400 ارسال‌شده قبل از ۲۰ اکتبر ۲۰۲۵",
  },
};

export function getQuestionsByVersion(version: TestVersion): Question[] {
  return ALL_QUESTIONS.filter((q) => q.testVersion === version);
}

export function getQuestionById(id: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}
