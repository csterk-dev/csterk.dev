import { BASE_URL } from "../constants/site.config";

const WORDS_PER_MINUTE = 200;

export const readingTimeMinutes = (rawBody: string): number => {
  const words = rawBody
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};

export const absoluteUrl = (path: string) => path.startsWith("http") ? path : `${BASE_URL}${path}`;
