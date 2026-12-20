// Placeholder writing data. Replace with real stories later.

export type Story = {
  id: string;
  title: string;
  description: string;
  image?: string;
  // Full body as an array of paragraphs.
  body: string[];
};

const loremShort =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const loremLong = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
];

export const stories: Story[] = [
  {
    id: "the-first-story",
    title: "The First Story",
    description: loremShort,
    image: "https://picsum.photos/seed/story-one/480/320",
    body: loremLong,
  },
  {
    id: "the-second-story",
    title: "The Second Story",
    description: loremShort,
    body: loremLong,
  },
  {
    id: "the-third-story",
    title: "The Third Story",
    description: loremShort,
    image: "https://picsum.photos/seed/story-three/480/320",
    body: loremLong,
  },
];

export function getStory(id: string | undefined): Story | undefined {
  return stories.find((s) => s.id === id);
}
