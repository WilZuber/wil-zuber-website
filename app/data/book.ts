import raw from "./ophias-choice.txt?raw";

export type Chapter = {
  // Chapter number word as written ("One", "Two", ...).
  number: string;
  // The short POV/title line that follows each chapter number in the manuscript.
  subtitle: string;
  paragraphs: string[];
};

export type Episode = {
  title: string;
  chapters: Chapter[];
};

const CHAPTER_WORDS = new Set([
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
]);

// Parse the manuscript (exported from Google Docs as plain text) into
// episodes -> chapters -> paragraphs. Each paragraph is a single line in the
// source; blank lines are separators; chapter numbers are standalone number
// words, each followed by a short subtitle line.
function parse(text: string): Episode[] {
  const lines = text.replace(/^﻿/, "").split(/\r?\n/);
  const episodes: Episode[] = [];
  let episode: Episode | null = null;
  let chapter: Chapter | null = null;
  let needSubtitle = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (/^Episode\b/i.test(line)) {
      episode = { title: line, chapters: [] };
      episodes.push(episode);
      chapter = null;
      needSubtitle = false;
    } else if (CHAPTER_WORDS.has(line)) {
      if (!episode) {
        episode = { title: "", chapters: [] };
        episodes.push(episode);
      }
      chapter = { number: line, subtitle: "", paragraphs: [] };
      episode.chapters.push(chapter);
      needSubtitle = true;
    } else if (needSubtitle && chapter) {
      chapter.subtitle = line;
      needSubtitle = false;
    } else {
      if (!chapter) {
        if (!episode) {
          episode = { title: "", chapters: [] };
          episodes.push(episode);
        }
        chapter = { number: "", subtitle: "", paragraphs: [] };
        episode.chapters.push(chapter);
      }
      chapter.paragraphs.push(line);
    }
  }

  return episodes;
}

export const book = {
  id: "ophias-choice",
  title: "Ophia's Choice",
  note: "An unfinished sci-fi novel, written for NaNoWriMo 2018.",
  episodes: parse(raw),
};
