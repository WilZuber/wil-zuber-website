import type { Route } from "./+types/writing";
import { NavLink } from "react-router";
import Navbar from "../components/navbar";
import { stories } from "../data/stories";
import { book } from "../data/book";
import { rainbow } from "../rainbow";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Writing | Wil Zuber" },
    { name: "description", content: "Stories and writing by Wil Zuber." },
  ];
}

export default function Writing() {
  return (
    <div className="flex flex-col">
      <Navbar title="Writing"></Navbar>

      <main className="min-h-screen bg-nlpgrey px-6 py-8 sm:px-12 sm:py-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-bold mt-4">Writing</h1>

          <h2 className="mt-8 text-xl sm:text-2xl font-bold text-nlpdim">Novel</h2>
          <NavLink
            to={`/writing/${book.id}`}
            className="group mt-4 flex flex-col gap-1.5 rounded bg-nlpdarkgrey p-5 focus:outline-none focus:ring-2 focus:ring-nlppurple"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-nlppurple group-hover:text-nlplight">
              {book.title}
            </h3>
            <p className="text-base sm:text-lg">{book.note}</p>
            <span className="mt-1 w-fit text-base sm:text-lg text-nlppurple group-hover:text-nlplight">
              Read more →
            </span>
          </NavLink>

          <h2 className="mt-10 text-xl sm:text-2xl font-bold text-nlpdim">
            Short stories &amp; poems
          </h2>
          <ul className="mt-4 flex flex-col gap-6">
            {stories.map((story, i) => (
              <li
                key={story.id}
                className="flex flex-col gap-4 rounded bg-nlpdarkgrey p-5 sm:flex-row"
              >
                {story.image && (
                  <img
                    src={story.image}
                    alt={story.title}
                    loading="lazy"
                    className="h-40 w-full shrink-0 rounded object-cover sm:w-48"
                  />
                )}
                <div className="flex flex-col gap-1.5">
                  <h2 className={`text-xl sm:text-2xl font-bold ${rainbow(i)}`}>
                    {story.title}
                  </h2>
                  <p className="text-base sm:text-lg">{story.description}</p>
                  <NavLink
                    to={`/writing/${story.id}`}
                    className="mt-1 w-fit text-base sm:text-lg text-nlppurple hover:text-nlplight"
                  >
                    Read more →
                  </NavLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
