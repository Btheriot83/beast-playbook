export type LessonCategory = "viral" | "money";

export type Source = {
  title: string;
  url: string;
  date?: string | null;
  note?: string;
};

export type Lesson = {
  slug: string;
  title: string;
  category: LessonCategory;
  claim: string;
  whyItWorks: string;
  howToApply: string[];
  sources: Source[];
};
