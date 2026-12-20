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
};

// Placeholder games. Swap these for real entries later.
const games: Game[] = [
  {
    id: "game-1",
    title: "Placeholder Game One",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image: "https://picsum.photos/seed/game-one/480/320",
  },
  {
    id: "game-2",
    title: "Placeholder Game Two",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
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
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
