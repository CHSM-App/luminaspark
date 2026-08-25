import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink, useLocation } from "react-router-dom";
import { centre, nav } from "../../data/content";
import {
  HOME_SECTIONS,
  useSectionTracking,
} from "../../hooks/useSectionTracking";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import Logo from "../ui/Logo";

/**
 * One bar, two jobs.
 *
 * Home is a single long page, so a reader needs in-page navigation — but a
 * separate sticky bar for that meant two navbars pinned at once, 7px apart,
 * consuming 146px of viewport, with no way to tell which was the site nav.
 *
 * Instead the header swaps its own contents. At the top of Home it shows the
 * site links; once the hero has scrolled away it shows the section links with
 * the current one marked. Only ever one bar on screen.
 *
 * On the other four pages, and on mobile, it stays a plain site nav.
 */
/**
 * Section links scroll instantly rather than smoothly.
 *
 * With `scroll-behavior: smooth` a jump from the top of Home to the FAQs
 * animates for ~1.5s, during which the page looks frozen. An instant jump is
 * both faster and clearer about what happened. `scroll-mt-24` on each section
 * keeps the heading clear of the sticky header.
 */
const jumpToSection = (event, id) => {
  const target = document.getElementById(id);
  if (!target) return; // let the browser handle it
  event.preventDefault();
  const top = target.getBoundingClientRect().top + window.scrollY - 96;

  // `behavior: "auto"` is NOT enough: CSS `scroll-behavior: smooth` on <html>
  // wins over the scrollTo option in Chromium, so the jump still animated for
  // ~2s and read as the page being stuck. Suspend the CSS rule for the jump,
  // then restore it so anything else that scrolls itself stays smooth.
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo({ top, behavior: "auto" });
  root.style.scrollBehavior = previous;
  // Move focus so keyboard users land in the section they asked for.
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  if (window.history.replaceState)
    window.history.replaceState(null, "", `#${id}`);
};

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  // Section tracking runs only on Home, where the sections exist.
  //
  // Note there is deliberately NO scroll condition here. An earlier version
  // swapped the nav in once the hero had scrolled away, which meant a link
  // could vanish mid-interaction: clicking a chip that jumped near the top of
  // the page removed the very nav you were using, and chips simply did not
  // exist above ~900px, so a click there did nothing at all. On Home the
  // section chips ARE the navigation, always present and always the same
  // width — only the highlight moves.
  const { active } = useSectionTracking(
    HOME_SECTIONS.map((s) => s.id),
    {
      enabled: isHome,
    },
  );
  const showSections = isHome;

  // Close the drawer on navigation. Effect, because the trigger is a route
  // change rather than a click we own.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll behind the drawer — an external (DOM) concern.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  // Escape closes the drawer, as a dialog should.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const linkClasses = ({ isActive }) =>
    `relative flex min-h-tap items-center px-4 text-base font-medium transition-colors duration-fast ease-brand ${
      isActive ? "text-navy" : "text-ink-soft hover:text-navy"
    } after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:bg-gold after:transition-transform after:duration-fast after:ease-brand ${
      isActive ? "after:scale-x-100" : "after:scale-x-0"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream-veil backdrop-blur">
      <div className="shell flex h-20 items-center justify-between gap-4">
        <Logo className="shrink-0" />

        {/* Centre zone. The nav is centred rather than stretched: with
            `flex-1` the chips bunched at the left of a 1090px box and left a
            large gap before the right-hand actions, which read as broken
            alignment rather than as a deliberate layout. */}
        <div className="hidden min-w-0 flex-1 justify-center lg:flex">
          {/* Section chips need ~630px; with the logo and the right-hand
              actions that only fits from 2xl up. Below that the site links
              show instead — the chips are still in the mobile drawer, and
              hiding an unreachable chip is better than rendering one that
              silently falls outside its box. */}
          {showSections ? (
            <nav
              aria-label="Sections on this page"
              className="hidden min-w-0 2xl:block"
            >
              <ul className="flex items-center gap-0.5 overflow-x-auto rounded-full bg-navy-50 p-1 scrollbar-none">
                {HOME_SECTIONS.map((section) => {
                  const isActive = active === section.id;
                  return (
                    <li key={section.id} className="shrink-0">
                      <a
                        href={`#${section.id}`}
                        onClick={(event) => jumpToSection(event, section.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`flex min-h-tap items-center whitespace-nowrap rounded-full px-3.5 text-sm font-semibold transition-colors duration-fast ease-brand xl:px-4 ${
                          isActive
                            ? "bg-navy text-cream shadow-card"
                            : "text-ink-soft hover:bg-white hover:text-navy"
                        }`}
                      >
                        {section.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ) : null}

          <nav
            aria-label="Main"
            className={`min-w-0 ${showSections ? "2xl:hidden" : ""}`}
          >
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={linkClasses}
                    end={item.to === "/"}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Right zone: the two things a parent actually wants to do. Contact
            is a quiet link, booking is the one filled button on the bar, so
            the primary action stays unambiguous. */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <a
            href={centre.phoneHref}
            className="hidden min-h-tap items-center gap-2 rounded-full px-3 text-sm font-semibold text-navy transition-colors duration-fast ease-brand hover:bg-navy-100 xl:flex xl:px-4"
          >
            <Icon name="phone" className="h-4 w-4 shrink-0" />
            <span className="hidden xl:inline">{centre.phoneDisplay}</span>
            <span className="xl:hidden">Call</span>
          </a>

          <Button
            to={isHome ? undefined : "/contact"}
            href={isHome ? "#enquire" : undefined}
            onClick={
              isHome ? (event) => jumpToSection(event, "enquire") : undefined
            }
            className="whitespace-nowrap"
          >
            Book a demo
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="flex h-tap w-tap items-center justify-center rounded-full border border-line text-navy lg:hidden"
        >
          <Icon name="menu" className="h-6 w-6" title="Open menu" />
        </button>
      </div>

      {menuOpen &&
        createPortal(
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="on-navy fixed inset-0 z-50 flex flex-col bg-navy lg:hidden"
          >
            <div className="shell flex h-20 shrink-0 items-center justify-between">
              <Logo onNavy />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                autoFocus
                className="flex h-tap w-tap items-center justify-center rounded-full border border-navy-300 text-cream"
              >
                <Icon name="close" className="h-6 w-6" title="Close menu" />
              </button>
            </div>

            <nav
              aria-label="Site"
              className="shell flex-1 overflow-y-auto pt-6"
            >
              <ul>
                {nav.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        `flex min-h-tap items-center border-b border-navy-700 py-4 font-display text-2xl ${
                          isActive ? "text-gold-400" : "text-cream"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              {/* On Home the drawer also lists the sections, so a phone user
                gets the same in-page navigation the desktop header offers. */}
              {isHome && (
                <>
                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-navy-300">
                    On this page
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2 pb-4">
                    {HOME_SECTIONS.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          onClick={() => setMenuOpen(false)}
                          className="flex min-h-tap items-center rounded-full border border-navy-700 px-4 text-sm font-semibold text-cream"
                        >
                          {section.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </nav>

            <div className="shell flex shrink-0 flex-col gap-3 py-6">
              <Button to="/contact" size="lg">
                Book a free session
              </Button>
              <a
                href={centre.phoneHref}
                className="flex min-h-tap items-center justify-center gap-2 font-semibold text-cream"
              >
                <Icon name="phone" className="h-4 w-4" />
                {centre.phoneDisplay}
              </a>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
};

export default Header;
