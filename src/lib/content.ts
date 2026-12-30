export type { Article } from "./content-articles-1";
import { articles1 } from "./content-articles-1";
import { articles2 } from "./content-articles-2";
import { articlesDay1A } from "./content-day1-a";
import { articlesDay1B } from "./content-day1-b";
export const articles = [...articlesDay1A, ...articlesDay1B, ...articles1, ...articles2];
export * from "./content-rest";
