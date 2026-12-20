import type { Route } from "./+types/writing.$storyId";
import { NavLink, useParams } from "react-router";
import Navbar from "../components/navbar";
import { getStory } from "../data/stories";

export function meta({ params }: Route.MetaArgs) {
  const story = getStory(params.storyId);
  const title = story?.title ?? "Story";
  return [
    { title: `${title} | Wil Zuber` },
    { name: "description", content: story?.description ?? "" },
  ];
}

export default function StoryPage() {
  const { storyId } = useParams();
  const story = getStory(storyId);

  return (
    <div className="flex flex-col">
      <Navbar title={story?.title ?? "Story"}></Navbar>

      <main className="min-h-screen bg-nlpgrey px-6 py-8 sm:px-12 sm:py-10">
        <article className="mx-auto max-w-3xl">
          <NavLink to="/writing" className="text-nlppurple hover:text-nlplight">
            ← Back to Writing
          </NavLink>

          {!story ? (
            <p className="mt-6 text-md">Story not found.</p>
          ) : (
            <>
              <h1 className="mt-4 text-3xl sm:text-4xl font-bold">{story.title}</h1>

              {story.image && (
                <img
                  src={story.image}
                  alt={story.title}
                  className="mt-4 w-full rounded object-cover"
                />
              )}

              <div className="mt-6 flex flex-col gap-4">
                {story.body.map((paragraph, i) => (
                  <p key={i} className="text-base sm:text-lg leading-relaxed whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>
            </>
          )}
        </article>
      </main>
    </div>
  );
}
