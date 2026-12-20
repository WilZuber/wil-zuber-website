import type { Route } from "./+types/art";
import { useState, useEffect } from "react";
import Navbar from "../components/navbar";

import perspective from "../data/Perspective_in_the_Sand_Dunes.jpg";
import me from "../data/me.png";
import melabelle from "../data/melabelle.png";
import aurora from "../data/aurora.png";
import funk from "../data/funk.png";
import goo from "../data/goo.png";
import bobross from "../data/bobrossmspaint.png";
import slowpoke from "../data/slona_pisa.png";
import jester from "../data/jester.png";
import smilingperson from "../data/smilingperson.png";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Art | Wil Zuber" },
    { name: "description", content: "A gallery of artwork by Wil Zuber." },
  ];
}

type Artwork = {
  id: string;
  src: string;
  title: string;
  description: string;
};

const artworks: Artwork[] = [
  {
    id: "perspective-in-the-sand-dunes",
    src: perspective,
    title: "Perspective in the Sand Dunes",
    description: "Acrylic on canvas, 2025 — shown on display.",
  },
  {
    id: "me",
    src: me,
    title: "Me",
    description: "A self-portrait.",
  },
  {
    id: "melabelle",
    src: melabelle,
    title: "Melabelle",
    description: "A character from my writing.",
  },
  {
    id: "jester",
    src: jester,
    title: "Jester",
    description: "A harlequin character.",
  },
  {
    id: "smiling-person",
    src: smilingperson,
    title: "Smiling Person",
    description: "A character with a two-toned face.",
  },
  {
    id: "aurora",
    src: aurora,
    title: "Aurora, Legacy of Tempest",
    description: "A custom trading-card design — the Lightning Runeblade Hero.",
  },
  {
    id: "funk",
    src: funk,
    title: "Funk",
    description: "A pastel portrait.",
  },
  {
    id: "goo",
    src: goo,
    title: "Goo",
    description: "A two-toned figure on candy stripes.",
  },
  {
    id: "bob-ross-ms-paint",
    src: bobross,
    title: "Bob Ross (MS Paint)",
    description: "A misty mountain landscape painted in MS Paint.",
  },
  {
    id: "slowpoke",
    src: slowpoke,
    title: "The Slona Pisa",
    description: "What the Mona Lisa would be in the world of Pokemon.",
  },
];

export default function Art() {
  const [active, setActive] = useState<Artwork | null>(null);

  // Close the lightbox on Escape.
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setActive(null);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="flex flex-col">
      <Navbar title="Art"></Navbar>

      <main className="min-h-screen px-6 py-8 sm:px-12 sm:py-10">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-2xl sm:text-3xl font-bold mt-4">Art</h1>
          <p className="text-base sm:text-lg mt-1 text-nlpdim">Click any piece to view it larger.</p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {artworks.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => setActive(art)}
                className="group overflow-hidden rounded bg-nlpdarkgrey focus:outline-none focus:ring-2 focus:ring-nlppurple"
              >
                <img
                  src={art.src}
                  alt={art.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-200 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </main>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-3xl flex-col overflow-hidden rounded bg-nlpdarkgrey"
          >
            <div className="flex items-center justify-between px-4 py-2">
              <h2 className="text-xl sm:text-2xl font-bold">{active.title}</h2>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="text-2xl leading-none text-nlppurple hover:text-nlplight"
              >
                ×
              </button>
            </div>
            <img
              src={active.src}
              alt={active.title}
              className="max-h-[70vh] w-full object-contain bg-black"
            />
            {active.description && (
              <p className="px-4 py-3 text-base sm:text-lg">{active.description}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
