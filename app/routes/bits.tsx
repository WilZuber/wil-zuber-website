import type { Route } from "./+types/bits";
import Navbar from "../components/navbar";
import { rainbow } from "../rainbow";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Bits & Bobs | Wil Zuber" },
    { name: "description", content: "Odds and ends made by Wil Zuber." },
  ];
}

type Item = {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
};

const items: Item[] = [
  {
    title: "Chalkboard Theme & Presentation Template",
    description: "A chalkboard-styled Google Slides theme and template.",
    href: "https://docs.google.com/presentation/d/15m5tqqTRAztrKUDcuDlNu6EHY9p-l_NTCpIf5uBD9qM/edit",
    linkLabel: "Open in Google Slides →",
  },
  {
    title: "NLP Videos",
    description: "A playlist of natural language processing videos.",
    href: "https://www.youtube.com/playlist?list=PLj_zB9Cis5NanjkmqaIrar0slL-4n_Mt3",
    linkLabel: "Watch on YouTube →",
  },
];

export default function Bits() {
  return (
    <div className="flex flex-col">
      <Navbar title="Bits & Bobs"></Navbar>

      <main className="min-h-screen bg-nlpgrey px-6 py-8 sm:px-12 sm:py-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-bold mt-4">Bits &amp; Bobs</h1>
          <p className="mt-1 text-base sm:text-lg text-nlpdim">
            Odds and ends I've made.
          </p>

          <ul className="mt-6 flex flex-col gap-6">
            {items.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-1.5 rounded bg-nlpdarkgrey p-5 focus:outline-none focus:ring-2 focus:ring-nlppurple"
                >
                  <h2 className={`text-xl sm:text-2xl font-bold ${rainbow(i)}`}>
                    {item.title}
                  </h2>
                  <p className="text-base sm:text-lg">{item.description}</p>
                  <span className="mt-1 w-fit text-base sm:text-lg text-nlppurple group-hover:text-nlplight">
                    {item.linkLabel}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
