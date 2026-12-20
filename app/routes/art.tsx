import type { Route } from "./+types/art";
import { useState, useEffect } from "react";
import Navbar from "../components/navbar";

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

// Placeholder gallery. Swap these for real artwork later.
const artworks: Artwork[] = Array.from({ length: 6 }, (_, i) => ({
  id: `piece-${i + 1}`,
  src: `https://picsum.photos/seed/art-${i + 1}/800/600`,
  title: `Untitled #${i + 1}`,
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder description for this piece.",
}));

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

      <main className="min-h-screen bg-nlpgrey px-6 py-8 sm:px-12 sm:py-10">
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
            <p className="px-4 py-3 text-base sm:text-lg">{active.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
