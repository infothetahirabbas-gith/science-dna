export type { Article } from "./content-articles-1";
import { articles1 } from "./content-articles-1";
import { articles2 } from "./content-articles-2";
export const articles = [...articles1, ...articles2];
export * from "./content-rest";
