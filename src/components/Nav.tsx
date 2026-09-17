"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKING_URL, NAV_LINKS, SECTION_IDS } from "@/lib/constants";
import MagneticButton from "./MagneticButton";

function resolveHref(href: string, pathname: string) {
  if (href.startsWith("/")) return href;
  return pathname === "/" ? href : `/${href}`;
}

export default function Nav() {
  const pathname = usePathname();
  const standaloneHref = NAV_LINKS.find((link) => link.href === pathname)?.href;
  const onStandalone = Boolean(standaloneHref);
  const [activeId, setActiveId] = useState<string>(onStandalone ? "page" : "hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const railRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (onStandalone) {
      setActiveId("page");
      return;
    }

    setActiveId("hero");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [onStandalone]);

  useEffect(() => {
    const activeHref = standaloneHref ?? `#${activeId}`;
    const activeLink = linkRefs.current.get(activeHref);
    const rail = railRef.current;
    if (activeLink && rail) {
      const linkRect = activeLink.getBoundingClientRect();
      const railRect = rail.getBoundingClientRect();
      setIndicator({
        left: linkRect.left - railRect.left,
        width: linkRect.width,
        visible: true,
      });
    } else {
      setIndicator((prev) => ({ ...prev, visible: false }));
    }
  }, [activeId, standaloneHref]);

  const bookingHref = BOOKING_URL.startsWith("#") && pathname !== "/" ? `/${BOOKING_URL}` : BOOKING_URL;

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div
        className={`absolute inset-0 transition-colors duration-300 ${
          scrolled ? "bg-surface/85 backdrop-blur-md border-b border-emerald/15" : "bg-transparent"
        }`}
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-center justify-between h-[64px] md:h-[72px]">
          <Link href="/" data-cursor="TOP" className="flex items-center gap-2 focus-ring rounded-sm">
            <Image src="/jta-icon-128.png" alt="JTA Software" width={28} height={20} className="h-6 w-auto" priority />
            <span className="font-mono text-[13px] tracking-[0.14em] text-ink hidden sm:inline">JTA SOFTWARE</span>
          </Link>

          <nav className="hidden md:block relative" ref={railRef}>
            <ul className="flex items-center gap-6 lg:gap-8 relative">
              {NAV_LINKS.map((link) => {
                const href = resolveHref(link.href, pathname);
                const isRoute = href.startsWith("/") && !href.startsWith("/#");
                const className = "mono-label text-[11px] text-ink/70 hover:text-ink transition-colors focus-ring";
                const setRef = (el: HTMLAnchorElement | null) => {
                  if (el) linkRefs.current.set(link.href, el);
                };
                return (
                  <li key={link.href}>
                    {isRoute ? (
                      <Link href={href} ref={setRef} className={className} data-cursor="VIEW">
                        {link.label}
                      </Link>
                    ) : (
                      <a href={href} ref={setRef} className={className} data-cursor="VIEW">
                        {link.label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="absolute -bottom-3 left-0 right-0 h-px bg-emerald/20" />
            <motion.div
              className="absolute -bottom-[13px] h-[6px] w-[6px] rounded-full bg-orange"
              animate={{
                left: indicator.left + indicator.width / 2 - 3,
                opacity: indicator.visible ? 1 : 0,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              style={{ boxShadow: "0 0 6px rgba(244,122,42,0.8)" }}
            />
          </nav>

          <div className="hidden md:block">
            <MagneticButton href={bookingHref} variant="primary" cursorLabel="BOOK" className="!py-2.5 !px-5 !text-[11px]">
              Book a Consultation
            </MagneticButton>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden focus-ring flex flex-col gap-1.5 p-2"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <span className="block w-6 h-px bg-ink" />
            <span className="block w-6 h-px bg-ink" />
            <span className="block w-4 h-px bg-emerald" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 0, 100% 0)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
            exit={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 0% 100%)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-surface md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between h-[64px] px-5">
              <Image src="/jta-icon-128.png" alt="JTA Software" width={28} height={20} className="h-6 w-auto" />
              <button
                onClick={() => setMenuOpen(false)}
                className="focus-ring text-ink font-mono text-xs tracking-[0.18em] p-2"
                aria-label="Close menu"
              >
                CLOSE ✕
              </button>
            </div>
            <div className="menu-emerald-shade" />
            <nav className="flex-1 flex flex-col justify-center px-8 gap-1 relative">
              {NAV_LINKS.map((link, i) => {
                const href = resolveHref(link.href, pathname);
                const isRoute = href.startsWith("/") && !href.startsWith("/#");
                const className =
                  "py-4 border-b border-emerald/10 text-3xl font-extrabold text-ink flex items-center justify-between group focus-ring";
                const inner = (
                  <>
                    {link.label}
                    <span className="text-emerald text-base font-mono">0{i + 1}</span>
                  </>
                );
                return isRoute ? (
                  <Link key={link.href} href={href} onClick={() => setMenuOpen(false)} className={className}>
                    {inner}
                  </Link>
                ) : (
                  <motion.a
                    key={link.href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }}
                    className={className}
                  >
                    {inner}
                  </motion.a>
                );
              })}
            </nav>
            <div className="p-8">
              <MagneticButton href={bookingHref} variant="primary" cursorLabel="BOOK" className="w-full">
                Book a Consultation
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
