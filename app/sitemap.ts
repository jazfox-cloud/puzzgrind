import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl("/"), changeFrequency: "daily", priority: 1 },
    { url: siteUrl("/games/mini-sudoku"), changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl("/games/nonogram"), changeFrequency: "daily", priority: 0.9 },
    { url: siteUrl("/guides"), changeFrequency: "weekly", priority: 0.7 },
    { url: siteUrl("/guides/6x6-sudoku-single-candidate"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/guides/6x6-sudoku-conflicts"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/guides/6x6-sudoku-notes"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/guides/6x6-sudoku-hidden-single"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/guides/6x6-sudoku-naked-pairs"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/guides/6x6-sudoku-box-line"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/guides/6x6-sudoku-hidden-pairs"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/guides/mini-sudoku-save-progress"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/guides/6x6-sudoku-boxes"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/guides/mini-sudoku-keyboard-controls"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/guides/sudoku-single-candidate"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/guides/lexi-repeated-letters"), changeFrequency: "monthly", priority: 0.6 },
    { url: siteUrl("/sudoku"), changeFrequency: "daily", priority: 0.9 },
    { url: siteUrl("/games/lexi-daily"), changeFrequency: "daily", priority: 0.9 },
    { url: siteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
