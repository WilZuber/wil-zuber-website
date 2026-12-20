import type { Route } from "./+types/book";
import { useState } from "react";
import { NavLink } from "react-router";
import Navbar from "../components/navbar";
import { book } from "../data/book";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${book.title} | Wil Zuber` },
    { name: "description", content: book.note },
  ];
}

function chapterId(ei: number, ci: number): string {
  return `chapter-${ei}-${ci}`;
}

// Scroll straight to the chapter on a single click. Relying on the hash link
// alone takes two clicks because <ScrollRestoration> resets scroll on the
// first hash navigation, so we jump directly instead.
function jumpTo(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Book() {
  const [navOpen, setNavOpen] = useState(true);

  return (
    <div className="flex flex-col">
      <Navbar title={book.title}></Navbar>

      <main className="min-h-screen bg-nlpgrey px-6 py-8 sm:px-12 sm:py-10">
        <div className="mx-auto max-w-6xl">
          <NavLink to="/writing" className="text-nlppurple hover:text-nlplight">
            ← Back to Writing
          </NavLink>

          <h1 className="mt-4 text-3xl sm:text-4xl font-bold">{book.title}</h1>
          <p className="mt-2 text-base sm:text-lg text-nlpdim">{book.note}</p>

          <button
            type="button"
            onClick={() => setNavOpen((o) => !o)}
            aria-expanded={navOpen}
            className="mt-6 flex items-center gap-2 rounded bg-nlpdarkgrey px-4 py-2 text-base sm:text-lg text-nlppurple hover:text-nlplight focus:outline-none focus:ring-2 focus:ring-nlppurple"
          >
            <span>☰</span>
            {navOpen ? "Hide chapters" : "Show chapters"}
          </button>

          <div className="mt-6 flex flex-col gap-8 md:flex-row">
            {navOpen && (
              <aside className="shrink-0 md:w-64 md:sticky md:top-16 md:max-h-[calc(100vh-5rem)] md:overflow-y-auto">
                <nav className="rounded bg-nlpdarkgrey p-4">
                  {book.episodes.map((episode, ei) => (
                    <div key={ei} className={ei > 0 ? "mt-5" : ""}>
                      {episode.title && (
                        <h2 className="text-base font-bold text-nlppurple">
                          {episode.title}
                        </h2>
                      )}
                      <ul className="mt-2 flex flex-col gap-1">
                        {episode.chapters.map((chapter, ci) => (
                          <li key={ci}>
                            <a
                              href={`#${chapterId(ei, ci)}`}
                              onClick={(e) => jumpTo(e, chapterId(ei, ci))}
                              className="block rounded px-2 py-1 text-sm text-nlplight hover:bg-nlpgrey hover:text-nlppurple"
                            >
                              <span className="font-semibold">
                                {chapter.number}
                              </span>
                              {chapter.subtitle && (
                                <span className="text-nlpdim">
                                  {" "}
                                  · {chapter.subtitle}
                                </span>
                              )}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </nav>
              </aside>
            )}

            <article className="min-w-0 max-w-3xl flex-1">
              {book.episodes.map((episode, ei) => (
                <section key={ei} className={ei > 0 ? "mt-12" : ""}>
                  {episode.title && (
                    <h2 className="text-2xl sm:text-3xl font-bold text-nlppurple">
                      {episode.title}
                    </h2>
                  )}

                  {episode.chapters.map((chapter, ci) => (
                    <section
                      key={ci}
                      id={chapterId(ei, ci)}
                      className="mt-8 scroll-mt-20"
                    >
                      {(chapter.number || chapter.subtitle) && (
                        <header className="mb-4">
                          {chapter.number && (
                            <h3 className="text-xl sm:text-2xl font-bold">
                              {chapter.number}
                            </h3>
                          )}
                          {chapter.subtitle && (
                            <p className="text-base sm:text-lg text-nlpdim italic">
                              {chapter.subtitle}
                            </p>
                          )}
                        </header>
                      )}

                      <div className="flex flex-col gap-4">
                        {chapter.paragraphs.map((paragraph, pi) => (
                          <p
                            key={pi}
                            className="text-base sm:text-lg leading-relaxed"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </section>
                  ))}
                </section>
              ))}

              <p className="mt-12 text-base sm:text-lg text-nlpdim italic">
                The manuscript ends here — it was never finished.
              </p>
            </article>
          </div>
        </div>
      </main>
    </div>
  );
}
