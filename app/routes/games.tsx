import type { Route } from "./+types/games";
import Navbar from "../components/navbar";
import { rainbow } from "../rainbow";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Games | Wil Zuber" },
    { name: "description", content: "Games by Wil Zuber." },
  ];
}

type Game = {
  id: string;
  title: string;
  description: string;
  image?: string;
  links?: { label: string; href: string }[];
};

const games: Game[] = [
  {
    id: "mage-machine",
    title: "Mage Machine",
    description:
      "A collaborative project made for a Game Design class I took.",
    links: [
      { label: "View on GitHub →", href: "https://github.com/WilZuber/magemachine" },
      {
        label: "Read the game document →",
        href: "https://docs.google.com/document/d/1_M96WGna3HkzwiiR7KRnI8hczzscEmqSK2O7vBkiG8U/edit?usp=sharing",
      },
    ],
  },
];

export default function Games() {
  return (
    <div className="flex flex-col">
      <Navbar title="Games"></Navbar>

      <main className="min-h-screen bg-nlpgrey px-6 py-8 sm:px-12 sm:py-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-bold mt-4">Games</h1>

          <ul className="mt-6 flex flex-col gap-6">
            {games.map((game, i) => (
              <li
                key={game.id}
                className="flex flex-col gap-4 rounded bg-nlpdarkgrey p-5 sm:flex-row"
              >
                {game.image && (
                  <img
                    src={game.image}
                    alt={game.title}
                    loading="lazy"
                    className="h-40 w-full shrink-0 rounded object-cover sm:w-48"
                  />
                )}
                <div className="flex flex-col gap-1.5">
                  <h2 className={`text-xl sm:text-2xl font-bold ${rainbow(i)}`}>
                    {game.title}
                  </h2>
                  <p className="text-base sm:text-lg">{game.description}</p>
                  {game.links && (
                    <div className="mt-1 flex flex-col gap-1 sm:flex-row sm:gap-5">
                      {game.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="w-fit text-base sm:text-lg text-nlppurple hover:text-nlplight"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
