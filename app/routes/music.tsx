import type { Route } from "./+types/music";
import Navbar from "../components/navbar";
import { rainbow } from "../rainbow";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Music | Wil Zuber" },
    { name: "description", content: "Music by Wil Zuber." },
  ];
}

const PROFILE_URL = "https://soundcloud.com/user-189428268";

type Track = {
  // SoundCloud numeric track id, used to build the embed player URL.
  trackId: string;
  title: string;
  description: string;
};

const tracks: Track[] = [
  {
    trackId: "1903859159",
    title: "Hello Machine",
    description:
      "An AI aboard a spacecraft discovers music and companionship.",
  },
  {
    trackId: "1919134787",
    title: "Unidentified Godly Object",
    description:
      "Discovering an extraterrestrial vessel, and what follows.",
  },
  {
    trackId: "1093738102",
    title: "Princess Demorphia",
    description:
      "The Space Princess, Demorphia, must make a difficult decision to pass the coronation trials and become Ruler of Astrovale.",
  },
];

// Build the SoundCloud widget URL for a track, themed to the site's periwinkle.
function playerSrc(trackId: string): string {
  const params = new URLSearchParams({
    url: `https://api.soundcloud.com/tracks/${trackId}`,
    color: "#818cf8",
    auto_play: "false",
    hide_related: "true",
    show_comments: "false",
    show_user: "true",
    show_reposts: "false",
    show_teaser: "false",
  });
  return `https://w.soundcloud.com/player/?${params.toString()}`;
}

export default function Music() {
  return (
    <div className="flex flex-col">
      <Navbar title="Music"></Navbar>

      <main className="min-h-screen bg-nlpgrey px-6 py-8 sm:px-12 sm:py-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-bold mt-4">Music</h1>
          <p className="mt-1 text-base sm:text-lg text-nlpdim">
            A few tracks from my SoundCloud.
          </p>

          <ul className="mt-6 flex flex-col gap-6">
            {tracks.map((track, i) => (
              <li
                key={track.trackId}
                className="flex flex-col gap-3 rounded bg-nlpdarkgrey p-5"
              >
                <h2 className={`text-xl sm:text-2xl font-bold ${rainbow(i)}`}>
                  {track.title}
                </h2>
                {track.description && (
                  <p className="text-base sm:text-lg">{track.description}</p>
                )}
                <iframe
                  title={track.title}
                  width="100%"
                  height="166"
                  scrolling="no"
                  frameBorder="no"
                  allow="autoplay; encrypted-media"
                  src={playerSrc(track.trackId)}
                  className="rounded"
                ></iframe>
              </li>
            ))}
          </ul>

          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block w-fit text-base sm:text-lg text-nlppurple hover:text-nlplight"
          >
            View my full profile on SoundCloud →
          </a>
        </div>
      </main>
    </div>
  );
}
