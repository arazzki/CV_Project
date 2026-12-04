"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    // The section crossing the middle band of the viewport is the active one.
    const visible = new Set<string>();
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? links[links.length - 1].id : (links.find((l) => visible.has(l.id))?.id ?? ""));
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        update();
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const l of links) {
      const section = document.getElementById(l.id);
      if (section) observer.observe(section);
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const active = useActiveSection();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    if (!open) return;
    const fn = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [open]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
        scrolled || open ? "bg-bg/90 backdrop-blur-md border-surface-border" : "border-transparent"
      }`}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
      >
        Lewati ke konten
      </a>
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="#" className="inline-flex items-center min-h-10 text-lg font-bold tracking-tight">
          Ariq Azzki<span className="text-accent">.</span>
        </Link>

        <ul className="hidden md:flex items-center gap-6 text-sm text-muted font-medium">
          {links.map((l) => (
            <li key={l.id}>
              <Link
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className="inline-flex items-center min-h-10 border-b-2 border-transparent hover:text-text aria-[current=true]:text-text aria-[current=true]:border-accent transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <a href="#contact" className="hidden md:inline-flex items-center min-h-10 text-sm font-medium px-4 rounded-lg bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors">
          Say Hello
        </a>

        <button
          ref={menuButton}
          type="button"
          className="md:hidden -mr-2 w-11 h-11 flex items-center justify-center text-muted cursor-pointer"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-surface-border bg-bg px-6 py-2">
          {links.map((l) => (
            <Link
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              aria-current={active === l.id ? "true" : undefined}
              className="flex items-center min-h-11 text-sm text-muted hover:text-text aria-[current=true]:text-accent transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
