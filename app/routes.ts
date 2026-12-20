import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("articles", "routes/articles.tsx"),
    route("contact", "routes/contact.tsx"),
    route("about", "routes/about.tsx"),
    route("art", "routes/art.tsx"),
    route("writing", "routes/writing.tsx"),
    route("writing/ophias-choice", "routes/book.tsx"),
    route("writing/:storyId", "routes/writing.$storyId.tsx"),
    route("music", "routes/music.tsx"),
    route("games", "routes/games.tsx"),
    route("bits-and-bobs", "routes/bits.tsx")
] satisfies RouteConfig;
