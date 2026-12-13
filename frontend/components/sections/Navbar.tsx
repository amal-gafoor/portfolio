"use client";

import { useEffect, useState } from "react";
import { Briefcase, Home, Mail, Sparkles, User } from "lucide-react";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";

const icons = [Home, Briefcase, User, Sparkles, Mail];

// On a project page, pass base="/" so the links go back to the home page sections,
// and current="#projects" so the Projects button stays highlighted.
export function Navbar({ base = "", current = "#home" }: { base?: string; current?: string } = {}) {
  const [active, setActive] = useState(current);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.href.slice(1));
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* laptop: frosted strip behind the pill. Content scrolling under it is blurred;
          the name in the hero sits above it (z-[45]) so it stays sharp. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-40 hidden h-28 bg-background/40 backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_55%,transparent)] lg:block"
      />

      {/* laptop: floating pill, fixed at the top right of the content column (level with the name) */}
      <header className="pointer-events-none fixed inset-x-0 top-8 z-50 hidden lg:block">
        <div className="mx-auto flex max-w-[1100px] justify-end px-12">
          <nav className="pointer-events-auto flex items-center gap-1 rounded-full border bg-background p-1.5 pl-4 shadow-sm">
            <a href={`${base}#home`} className="mr-3 font-mono text-sm font-semibold tracking-tight">
              {site.shortName.toLowerCase()}
              <span className="text-muted-foreground">.dev</span>
            </a>
            {nav.map((n) => (
              <Button
                key={n.href}
                asChild
                size="sm"
                variant={active === n.href ? "default" : "ghost"}
                className="rounded-full text-sm font-normal"
              >
                <a href={`${base}${n.href}`}>{n.label}</a>
              </Button>
            ))}
            <ThemeToggle className="ml-1" />
          </nav>
        </div>
      </header>

      {/* mobile: top-right theme toggle + bottom bar */}
      <div className="fixed right-4 top-4 z-50 lg:hidden">
        <ThemeToggle />
      </div>
      <nav className="safe-bottom fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md lg:hidden">
        <div className="flex items-center justify-around rounded-full border bg-background px-2 py-2 shadow-sm">
          {nav.map((n, i) => {
            const Icon = icons[i];
            return (
              <Button key={n.href} asChild size="icon-lg" variant={active === n.href ? "default" : "ghost"} className="rounded-full">
                <a href={`${base}${n.href}`} aria-label={n.label}>
                  <Icon size={19} />
                </a>
              </Button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
