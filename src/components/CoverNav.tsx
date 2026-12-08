"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { chanelCouture } from "@/lib/fonts";

export type CoverNavLink = {
  href: string;
  label: string;
  current: boolean;
};

type CoverNavProps = {
  lang: string;
  menuLabel: string;
  closeLabel: string;
  chef: CoverNavLink;
  menu: CoverNavLink;
  frHref: string;
  enHref: string;
  currentLang: "fr" | "en";
  darkBackground?: boolean;
};

const bigLink = `${chanelCouture.className} uppercase font-normal tracking-[0.12em] whitespace-nowrap text-[clamp(2.25rem,10vw,6.5rem)] leading-none`;

export function CoverNav({
  lang,
  menuLabel,
  closeLabel,
  chef,
  menu,
  frHref,
  enHref,
  currentLang,
  darkBackground,
}: CoverNavProps) {
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const panelId = useId();
  const pathname = usePathname();
  const headerShown = open || atTop;

  // Always start closed on a new page, and close whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY <= 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const logoOnDark = open || Boolean(darkBackground);

  return (
    <>
      <header
        className={`print:hidden fixed top-0 left-0 right-0 transition-transform duration-300 ease-out ${
          open ? "z-[70]" : "z-50"
        } ${headerShown ? "translate-y-0" : "-translate-y-full pointer-events-none"}`}
      >
        <div className="relative flex items-center justify-center px-4 py-5 md:py-6">
          <Link href={`/${lang}`} className="relative z-[80]" onClick={() => setOpen(false)}>
            <img
              src="/images/LesCollectionneurs.svg"
              alt="Les Collectionneurs"
              className={`h-7 md:h-8 w-auto transition-[filter] duration-300 ${logoOnDark ? "" : "brightness-0"}`}
            />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="absolute right-4 top-1/2 z-[80] flex h-11 w-11 -translate-y-1/2 flex-col items-center justify-center gap-[7px]"
            aria-label={open ? closeLabel : menuLabel}
            aria-expanded={open}
            aria-controls={panelId}
          >
            <span aria-hidden className="flex w-6 flex-col items-start gap-[7px]">
              <span
                className={`block h-px w-full transition-transform duration-300 ${
                  logoOnDark ? "bg-white" : "bg-black"
                } ${open ? "translate-y-[4px] rotate-45" : ""}`}
              />
              <span
                className={`block h-px transition-[transform,width] duration-300 ${
                  open ? "w-full" : "w-[60%]"
                } ${logoOnDark ? "bg-white" : "bg-black"} ${
                  open ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id={panelId}
        className={`print:hidden fixed inset-0 z-[60] transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ backgroundColor: "rgba(0, 0, 0, 0.92)" }}
        aria-hidden={!open}
      >
        <nav
          className="flex h-full w-full flex-col items-center justify-center gap-8 px-8 md:gap-10"
          aria-label={menuLabel}
        >
          <Link
            href={chef.href}
            onClick={() => setOpen(false)}
            aria-current={chef.current ? "page" : undefined}
            className={`${bigLink} text-white transition-colors duration-200 hover:text-[#081af6] focus-visible:text-[#081af6] focus-visible:outline-none`}
          >
            {chef.label}
          </Link>
          <Link
            href={menu.href}
            onClick={() => setOpen(false)}
            aria-current={menu.current ? "page" : undefined}
            className={`${bigLink} text-white transition-colors duration-200 hover:text-[#081af6] focus-visible:text-[#081af6] focus-visible:outline-none`}
          >
            {menu.label}
          </Link>
          <div className="flex items-center justify-center gap-6 md:gap-8">
            <Link
              href={enHref}
              onClick={() => setOpen(false)}
              aria-current={currentLang === "en" ? "true" : undefined}
              className={`${bigLink} text-white transition-opacity duration-200 ${
                currentLang === "en" ? "opacity-100" : "opacity-45 hover:opacity-80"
              }`}
            >
              EN
            </Link>
            <span aria-hidden className="block h-[clamp(2.5rem,8vw,4.5rem)] w-px bg-white/50" />
            <Link
              href={frHref}
              onClick={() => setOpen(false)}
              aria-current={currentLang === "fr" ? "true" : undefined}
              className={`${bigLink} text-white transition-opacity duration-200 ${
                currentLang === "fr" ? "opacity-100" : "opacity-45 hover:opacity-80"
              }`}
            >
              FR
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
