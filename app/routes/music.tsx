import type { Route } from "./+types/music";
import Navbar from "../components/navbar";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Music | Wil Zuber" },
    { name: "description", content: "Music by Wil Zuber." },
  ];
}

type Track = {
  id: string;
  title: string;
  description: string;
  audioSrc: string;
  soundcloudUrl: string;
};

// Placeholder tracks. Swap the audio and SoundCloud links for real ones later.
const tracks: Track[] = [
  {
    id: "track-1",
    title: "Placeholder Track One",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    soundcloudUrl: "https://soundcloud.com/",
  },
  {
    id: "track-2",
    title: "Placeholder Track Two",
    description:
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    soundcloudUrl: "https://soundcloud.com/",
  },
];

export default function Music() {
  return (
    <div className="flex flex-col">
      <Navbar title="Music"></Navbar>

      <main className="min-h-screen bg-nlpgrey px-6 py-8 sm:px-12 sm:py-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-bold mt-4">Music</h1>

          <ul className="mt-6 flex flex-col gap-6">
            {tracks.map((track) => (
              <li
                key={track.id}
                className="flex flex-col gap-3 rounded bg-nlpdarkgrey p-5"
              >
                <h2 className="text-xl sm:text-2xl font-bold">{track.title}</h2>
                <p className="text-base sm:text-lg">{track.description}</p>
                <audio controls preload="none" className="w-full">
                  <source src={track.audioSrc} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
                <a
                  href={track.soundcloudUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-fit text-base sm:text-lg text-nlppurple hover:text-nlplight"
                >
                  Listen on SoundCloud →
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
