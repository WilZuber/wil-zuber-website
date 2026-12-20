import type { Route } from "./+types/home";
import { NavLink } from "react-router";
import Navbar from "../components/navbar";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Wil Zuber" },
    {
      name: "description",
      content:
        "The personal site of Wil Zuber, hobbyist artist, writer, and musician.",
    },
  ];
}

type Section = {
  to: string;
  label: string;
  description: string;
  // On-theme solid colour used for the card's header tile (palette periwinkles).
  color: string;
  // SVG path for the soft motif icon sitting on top of the solid tile.
  icon: string;
};

const sections: Section[] = [
  {
    to: "/art",
    label: "Art",
    description: "A gallery of drawings and paintings.",
    color: "var(--color-red)",
    // paintbrush
    icon: "M7 14c-1.66 0-3 1.34-3 3 0 1.31-1.16 2-2 2 .92 1.22 2.49 2 4 2 2.21 0 4-1.79 4-4 0-1.66-1.34-3-3-3zm13.71-9.37-1.34-1.34a.996.996 0 0 0-1.41 0L9 12.25 11.75 15l8.96-8.96a.996.996 0 0 0 0-1.41z",
  },
  {
    to: "/writing",
    label: "Writing",
    description: "Short stories and other writing.",
    color: "var(--color-yellow)",
    // pencil
    icon: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
  },
  {
    to: "/music",
    label: "Music",
    description: "Tracks and demos, with links to SoundCloud.",
    color: "var(--color-green)",
    // music note
    icon: "M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z",
  },
  {
    to: "/games",
    label: "Games",
    description: "Games I've made and tinkered with.",
    color: "var(--color-blue)",
    // game controller
    icon: "M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM11 13H8v3H6v-3H3v-2h3V8h2v3h3v2zm4.5 2a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z",
  },
  {
    to: "/bits-and-bobs",
    label: "Bits & Bobs",
    description: "Templates, videos, and more.",
    color: "var(--color-cyan)",
    // assorted shapes
    icon: "M13 13v8h8v-8h-8zM3 21h8v-8H3v8zM3 3v8h8V3H3zm13.66-1.31L11 7.34 16.66 13l5.66-5.66-5.66-5.65z",
  },
  {
    to: "/articles",
    label: "Publications",
    description: "Peer-reviewed research and conference papers.",
    color: "var(--color-magenta)",
    // graduation cap
    icon: "M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3 1 9l11 6 9-4.91V17h2V9L12 3z",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <Navbar title="Home"></Navbar>

      <main className="min-h-screen px-6 py-8 sm:px-12 sm:py-10">
        <div className="mx-auto max-w-5xl">
          <section className="mt-4 flex flex-col items-center gap-4 text-center sm:mt-10">
            <h1 className="text-3xl sm:text-5xl font-bold">Wil Zuber</h1>
            <p className="max-w-2xl text-lg sm:text-xl text-nlpdim">
              Hobbyist artist, writer, and musician. Full-time wizard. I love sci-fi and all
              things horror.
            </p>
          </section>

          <section className="mt-12 sm:mt-16">
            <h2 className="text-2xl sm:text-3xl font-bold">Explore my work</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sections.map((section) => (
                <NavLink
                  key={section.to}
                  to={section.to}
                  end
                  className="group flex flex-col overflow-hidden rounded bg-nlpdarkgrey transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-nlppurple"
                >
                  <div
                    aria-hidden="true"
                    className="flex aspect-[3/2] w-full items-center justify-center"
                    style={{ backgroundColor: section.color }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      style={{ color: "var(--color-nlpgrey)" }}
                      className="h-20 w-20 transition-transform duration-200 group-hover:scale-110 sm:h-24 sm:w-24"
                    >
                      <path d={section.icon} />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1.5 p-5">
                    <h3
                      className="text-xl sm:text-2xl font-bold"
                      style={{ color: section.color }}
                    >
                      {section.label}
                    </h3>
                    <p className="text-base sm:text-lg">{section.description}</p>
                  </div>
                </NavLink>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
