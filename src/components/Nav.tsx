"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKING_URL, NAV_ITEMS } from "@/lib/constants";
import MagneticButton from "./MagneticButton";
import ThemeLogoIcon from "./ThemeLogoIcon";

type NavItem = (typeof NAV_ITEMS)[number];

function hashFromHref(href: string) {
  const index = href.indexOf("#");
  return index >= 0 ? href.slice(index + 1) : "";
}

function pathFromHref(href: string) {
  const index = href.indexOf("#");
  const path = index >= 0 ? href.slice(0, index) : href;
  return path === "" ? "/" : path;
}

function isCurrentPage(href: string, pathname: string) {
  const path = pathFromHref(href);
  return path === "/" ? pathname === "/" : pathname === path;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={`h-2.5 w-2.5 text-emerald transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M2.25 4.25 6 8l3.75-3.75" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const currentItem = NAV_ITEMS.find((item) => isCurrentPage(item.href, pathname));
  const [activeSubId, setActiveSubId] = useState<string>("");
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<string | null>(currentItem?.key ?? null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [route, setRoute] = useState(pathname);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const railRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  if (route !== pathname) {
    setRoute(pathname);
    setOpenKey(null);
    setMenuOpen(false);
    setMobileOpen(currentItem?.key ?? null);
    setActiveSubId("");
  }

  const openMenu = (key: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenKey(key);
  };

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenKey(null), 140);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = currentItem?.children.map((child) => hashFromHref(child.href)).filter(Boolean) ?? [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSubId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && ids.includes(hash)) setActiveSubId(hash);
    };
    window.addEventListener("hashchange", onHash);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHash);
    };
  }, [currentItem]);

  useEffect(() => {
    const activeHref = currentItem?.href;
    const activeLink = activeHref ? linkRefs.current.get(activeHref) : undefined;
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
  }, [currentItem, pathname]);

  useEffect(() => {
    if (!openKey && !menuOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (openKey && !railRef.current?.contains(event.target as Node)) setOpenKey(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenKey(null);
      setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [openKey, menuOpen]);

  const goToHash = (href: string) => {
    const path = pathFromHref(href);
    const hash = hashFromHref(href);
    if (pathname === path && hash) {
      window.history.replaceState(null, "", `${path === "/" ? "/" : path}#${hash}`);
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div
        className={`absolute inset-0 transition-colors duration-300 ${
          scrolled ? "bg-surface/85 backdrop-blur-md border-b border-emerald/15" : "bg-transparent"
        }`}
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-center justify-between h-[64px] md:h-[72px] gap-4">
          <Link href="/" data-cursor="TOP" className="group flex items-center gap-2 focus-ring rounded-sm shrink-0">
            <ThemeLogoIcon
              className="h-6 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
              priority
            />
            <span className="font-mono text-[13px] tracking-[0.14em] text-ink hidden sm:inline lg:hidden xl:inline">
              JTA SOFTWARE
            </span>
          </Link>

          <nav className="hidden lg:block relative min-w-0" ref={railRef}>
            <ul className="flex items-center gap-1.5 xl:gap-4 relative whitespace-nowrap">
              {NAV_ITEMS.map((item) => (
                <DesktopItem
                  key={item.key}
                  item={item}
                  pathname={pathname}
                  openKey={openKey}
                  activeSubId={activeSubId}
                  openMenu={openMenu}
                  scheduleClose={scheduleClose}
                  setOpenKey={setOpenKey}
                  goToHash={goToHash}
                  setLinkRef={(el) => {
                    if (el) linkRefs.current.set(item.href, el);
                  }}
                />
              ))}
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

          <div className="hidden lg:block shrink-0">
            <MagneticButton href={BOOKING_URL} variant="primary" cursorLabel="BOOK" className="!py-2.5 !px-5 !text-[11px]">
              Book a Consultation
            </MagneticButton>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="lg:hidden focus-ring flex flex-col gap-1.5 p-2"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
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
            id="mobile-nav"
            initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 0, 100% 0)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
            exit={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 0% 100%)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-surface lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between h-[64px] px-5 shrink-0">
              <ThemeLogoIcon className="h-6" />
              <button
                onClick={() => setMenuOpen(false)}
                className="focus-ring text-ink font-mono text-xs tracking-[0.18em] p-2"
                aria-label="Close menu"
              >
                CLOSE ✕
              </button>
            </div>
            <div className="menu-emerald-shade" />
            <nav className="flex-1 overflow-y-auto px-6 py-2 relative">
              {NAV_ITEMS.map((item, i) => {
                const expanded = mobileOpen === item.key;
                const pageCurrent = isCurrentPage(item.href, pathname);
                const submenuId = `mobile-submenu-${item.key}`;
                return (
                  <div key={item.key} className="border-b border-emerald/10">
                    <div className="flex items-center gap-2">
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex-1 py-3.5 text-2xl font-extrabold focus-ring ${
                          pageCurrent ? "text-ink" : "text-ink/80"
                        }`}
                      >
                        <span className="inline-flex items-center gap-3">
                          {pageCurrent && <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />}
                          {item.label}
                        </span>
                      </Link>
                      <span className="font-mono text-[11px] text-emerald/80">{String(i + 1).padStart(2, "0")}</span>
                      <button
                        type="button"
                        className="focus-ring p-2"
                        aria-expanded={expanded}
                        aria-controls={submenuId}
                        aria-label={`${item.label} subsections`}
                        onClick={() => setMobileOpen(expanded ? null : item.key)}
                      >
                        <Chevron open={expanded} />
                      </button>
                    </div>
                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.ul
                          id={submenuId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden pb-3 pl-1"
                        >
                          {item.children.map((child) => {
                            const childCurrent = pageCurrent && activeSubId === hashFromHref(child.href);
                            return (
                              <li key={child.href}>
                                <a
                                  href={child.href}
                                  onClick={(event) => {
                                    if (pathFromHref(child.href) !== pathname) return;
                                    event.preventDefault();
                                    goToHash(child.href);
                                    setMenuOpen(false);
                                  }}
                                  className={`flex items-center gap-2.5 py-1.5 pl-4 mono-label text-[11px] focus-ring ${
                                    childCurrent ? "text-ink" : "text-ink/55 hover:text-ink"
                                  }`}
                                >
                                  <span
                                    className={`h-1 w-1 rounded-full ${childCurrent ? "bg-orange" : "bg-emerald/40"}`}
                                    aria-hidden="true"
                                  />
                                  {child.label}
                                </a>
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>
            <div className="p-6 shrink-0">
              <MagneticButton
                href={BOOKING_URL}
                variant="primary"
                cursorLabel="BOOK"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                Book a Consultation
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function DesktopItem({
  item,
  pathname,
  openKey,
  activeSubId,
  openMenu,
  scheduleClose,
  setOpenKey,
  goToHash,
  setLinkRef,
}: {
  item: NavItem;
  pathname: string;
  openKey: string | null;
  activeSubId: string;
  openMenu: (key: string) => void;
  scheduleClose: () => void;
  setOpenKey: (key: string | null) => void;
  goToHash: (href: string) => void;
  setLinkRef: (el: HTMLAnchorElement | null) => void;
}) {
  const open = openKey === item.key;
  const pageCurrent = isCurrentPage(item.href, pathname);
  const submenuId = `nav-submenu-${item.key}`;

  return (
    <li
      className="relative"
      onMouseEnter={() => openMenu(item.key)}
      onMouseLeave={scheduleClose}
      onFocusCapture={() => openMenu(item.key)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) scheduleClose();
      }}
    >
      <div className="flex items-center">
        <Link
          href={item.href}
          ref={setLinkRef}
          data-cursor="VIEW"
          aria-current={pageCurrent ? "page" : undefined}
          className={`mono-label text-[10px] xl:text-[11px] transition-colors focus-ring ${
            pageCurrent ? "text-ink" : "text-ink/70 hover:text-ink"
          }`}
        >
          {item.label}
        </Link>
        <button
          type="button"
          data-cursor="OPEN"
          className="focus-ring ml-0.5 p-1"
          aria-expanded={open}
          aria-controls={submenuId}
          aria-haspopup="menu"
          aria-label={`${item.label} subsections`}
          onClick={() => setOpenKey(open ? null : item.key)}
        >
          <Chevron open={open} />
        </button>
      </div>

      {open && (
        <div
          id={submenuId}
          className={`absolute top-full pt-3 z-50 ${
            item.key === "progress" || item.key === "networking" ? "right-0" : "left-0"
          }`}
        >
          <ul role="menu" aria-label={`${item.label} subsections`} className="nav-dropdown min-w-[220px] rounded-xl py-2">
            {item.children.map((child) => {
              const childCurrent = pageCurrent && activeSubId === hashFromHref(child.href);
              return (
                <li key={child.href} role="none">
                  <a
                    href={child.href}
                    role="menuitem"
                    data-cursor="VIEW"
                    onClick={(event) => {
                      if (pathFromHref(child.href) !== pathname) return;
                      event.preventDefault();
                      goToHash(child.href);
                      setOpenKey(null);
                    }}
                    className={`flex items-center gap-2.5 px-3.5 py-2 mono-label text-[11px] focus-ring ${
                      childCurrent ? "text-ink" : "text-ink/65 hover:text-ink"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full shrink-0 ${childCurrent ? "bg-orange" : "bg-transparent border border-emerald/35"}`}
                      aria-hidden="true"
                    />
                    {child.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </li>
  );
}
