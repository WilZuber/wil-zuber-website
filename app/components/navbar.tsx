import { NavLink } from "react-router";

import { useState, useRef, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";

const workLinks = [
  { to: "/art", label: "Art", color: "text-red" },
  { to: "/writing", label: "Writing", color: "text-yellow" },
  { to: "/music", label: "Music", color: "text-green" },
  { to: "/games", label: "Games", color: "text-blue" },
  { to: "/bits-and-bobs", label: "Bits & Bobs", color: "text-cyan" },
  { to: "/articles", label: "Publications", color: "text-magenta" },
];

export default function Navbar(props: { title: string }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the dropdown when clicking outside it or pressing Escape
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-nlpdarkgrey">
      <nav className="flex flex-row flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3">
        <h1 className="text-2xl sm:text-3xl text-nlppurple">
          <NavLink to="/" end className="hover:text-nlplight">Wil Zuber</NavLink>
        </h1>

        <div className="flex flex-row items-center gap-4 sm:gap-6 text-lg sm:text-xl text-nlppurple">
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-haspopup="true"
              aria-expanded={open}
              className="hover:text-nlplight flex items-center gap-1"
            >
              My Work
              <span className={`text-sm transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
            </button>

            {open && (
              <div className="absolute right-0 top-full mt-2 min-w-40 rounded bg-nlpdarkgrey py-1 shadow-lg">
                {workLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-2 hover:text-nlplight ${link.color}`}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/contact" end className="hover:text-nlplight">Contact</NavLink>
          <NavLink to="/about" end className="hover:text-nlplight">About Me</NavLink>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}