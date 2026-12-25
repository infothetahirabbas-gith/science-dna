import type { Metadata } from "next";
export const metadata: Metadata = { title: "Search", description: "Search articles, topics, glossary terms, scientists, research and tools.", robots: { index: false, follow: true } };
export default function SearchLayout({ children }: { children: React.ReactNode }) { return children; }
