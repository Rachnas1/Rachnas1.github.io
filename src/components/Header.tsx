import { useEffect, useState } from "react";
import { profile } from "../content";

const links = ["Projects", "Experience", "Skills", "About", "Contact"];

function toggleTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch { /* storage is optional */ }
}

export default function Header() {
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
        else setActive((a) => (a === e.target.id ? "" : a));
      }),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => seen.observe(s));
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    addEventListener("keydown", close);
    return () => { seen.disconnect(); removeEventListener("keydown", close); };
  }, []);

  const items = links.map((l) => {
    const id = l.toLowerCase();
    return (
      <a key={id} href={`#${id}`} onClick={() => setMenu(false)} aria-current={active === id ? "true" : undefined}
        className="flex min-h-11 items-center decoration-accent decoration-[3px] underline-offset-8 hover:underline aria-[current]:underline">
        {l}
      </a>
    );
  });

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className="wrap flex min-h-16 items-center justify-between gap-3">
        <a href="#top" className="flex min-h-11 items-center text-lg font-bold tracking-tight whitespace-nowrap max-[340px]:text-base">{profile.name}</a>
        <div className="flex items-center gap-2 md:gap-7">
          <nav aria-label="Main" className="hidden gap-7 md:flex">{items}</nav>
          <button type="button" onClick={toggleTheme} aria-label="Switch between light and dark" className="grid size-11 place-items-center rounded-full hover:bg-panel">
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M10 2a8 8 0 0 1 0 16Z" fill="currentColor" /></svg>
          </button>
          <button type="button" className="min-h-11 rounded-md border border-line px-3 font-semibold md:hidden" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
            {menu ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {menu && <nav id="menu" aria-label="Main, mobile" className="wrap grid border-t border-line py-3 text-lg md:hidden">{items}</nav>}
    </header>
  );
}
