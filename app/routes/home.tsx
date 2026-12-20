import type { Route } from "./+types/home";
import { NavLink } from "react-router";
import Navbar from "../components/navbar";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Wil Zuber" },
    {
      name: "description",
      content:
        "The personal site of Wil Zuber — hobbyist artist, writer, and musician.",
    },
  ];
}

type Section = {
  to: string;
  label: string;
  description: string;
  // On-theme solid colour used for the card's header tile (palette periwinkles).
  color: string;
};

const sections: Section[] = [
  {
    to: "/art",
    label: "Art",
    description: "A gallery of drawings and paintings.",
    color: "var(--color-red)",
  },
  {
    to: "/writing",
    label: "Writing",
    description: "Short stories and other writing.",
    color: "var(--color-yellow)",
  },
  {
    to: "/music",
    label: "Music",
    description: "Tracks and demos, with links to SoundCloud.",
    color: "var(--color-green)",
  },
  {
    to: "/games",
    label: "Games",
    description: "Games I've made and tinkered with.",
    color: "var(--color-blue)",
  },
  {
    to: "/bits-and-bobs",
    label: "Bits & Bobs",
    description: "Templates, videos, and more.",
    color: "var(--color-cyan)",
  },
  {
    to: "/articles",
    label: "Publications",
    description: "Peer-reviewed research and conference papers.",
    color: "var(--color-magenta)",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <Navbar title="Home"></Navbar>

      <main className="min-h-screen bg-nlpgrey px-6 py-8 sm:px-12 sm:py-10">
        <div className="mx-auto max-w-5xl">
          <section className="mt-4 flex flex-col items-center gap-4 text-center sm:mt-10">
            <h1 className="text-3xl sm:text-5xl font-bold">Wil Zuber</h1>
            <p className="max-w-2xl text-lg sm:text-xl text-nlpdim">
              Hobbyist artist, writer, and musician. I love sci-fi and all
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
                    className="aspect-[3/2] w-full"
                    style={{ backgroundColor: section.color }}
                  />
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
