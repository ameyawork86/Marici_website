"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { motion } from "motion/react";
import { Arrow, Icon } from "@helios/ui";
import { navGroups } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { setScrollLocked } from "./site-behaviour";

const directLinks = [{ label: "Customer stories", href: "/customer-stories" }];

/**
 * Header: transparent at the top of the page, a floating frosted pill once the page scrolls
 * (mind.io). Desktop groups open zuehlke-style mega panels on hover or click; Escape closes
 * and returns focus. Only a hover-opened panel closes when the pointer leaves: a panel opened
 * by click or keyboard stays until Escape, an outside click, or focus leaving it. Tab from an
 * open trigger moves into its panel, and Tab past the panel's last link continues along the bar.
 * Below 1080px a full-screen sheet replaces the nav and the page behind it is made inert.
 */
export function Header() {
  const pathname = usePathname();
  const id = useId();
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetGroup, setSheetGroup] = useState<number | null>(null);
  const triggers = useRef<Array<HTMLButtonElement | null>>([]);
  const menuButton = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);
  const hoverOpenedAt = useRef(0);
  const openedBy = useRef<"hover" | "click">("click");
  const panels = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeSheet = useCallback((returnFocus = false) => {
    setSheetOpen(false);
    setScrollLocked(false);
    if (returnFocus) menuButton.current?.focus();
  }, []);

  // Route change: close everything.
  useEffect(() => {
    setOpen(null);
    setHovered(null);
    closeSheet();
  }, [pathname, closeSheet]);

  // Escape and outside click for the mega panels.
  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const index = open;
      setOpen(null);
      triggers.current[index]?.focus();
    };
    const onDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // Escape and focus containment for the mobile sheet.
  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSheet(true);
      if (event.key !== "Tab" || !sheet.current || !menuButton.current) return;
      const focusables = [
        menuButton.current,
        ...sheet.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ].filter((el) => el.offsetParent !== null);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [sheetOpen, closeSheet]);

  // The page behind the open sheet is out of reach for keyboard and assistive tech.
  useEffect(() => {
    const behind = [document.querySelector("main"), document.querySelector(".site-footer")];
    behind.forEach((el) => el?.toggleAttribute("inert", sheetOpen));
    return () => behind.forEach((el) => el?.removeAttribute("inert"));
  }, [sheetOpen]);

  // Leaving desktop width with the sheet open.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1081px)");
    const onChange = () => query.matches && closeSheet();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [closeSheet]);

  const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function hoverOpen(index: number) {
    if (!finePointer()) return;
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(
      () => {
        hoverOpenedAt.current = Date.now();
        openedBy.current = "hover";
        setOpen(index);
      },
      open === null ? 90 : 0,
    );
  }

  function hoverClose() {
    if (!finePointer() || openedBy.current !== "hover") return;
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 220);
  }

  function keepOpen() {
    window.clearTimeout(closeTimer.current);
  }

  function toggle(index: number) {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
    // A click right after hover opened the panel pins it instead of closing it again.
    if (open === index && openedBy.current === "hover" && Date.now() - hoverOpenedAt.current < 500) {
      openedBy.current = "click";
      return;
    }
    openedBy.current = "click";
    setOpen(open === index ? null : index);
  }

  const focusablesIn = (root: Element | null | undefined) =>
    root
      ? [...root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter(
          (el) => el.offsetParent !== null,
        )
      : [];

  /** Tab from an open trigger enters its panel (the panels sit after the bar in the DOM). */
  function onTriggerKey(event: ReactKeyboardEvent, index: number) {
    if (event.key !== "Tab" || event.shiftKey || open !== index) return;
    const first = focusablesIn(panels.current[index])[0];
    if (!first) return;
    event.preventDefault();
    first.focus();
  }

  /** Shift+Tab off the first panel link returns to the trigger; Tab off the last continues the bar. */
  function onPanelKey(event: ReactKeyboardEvent, index: number) {
    if (event.key !== "Tab") return;
    const items = focusablesIn(panels.current[index]);
    const trigger = triggers.current[index];
    if (event.shiftKey && document.activeElement === items[0]) {
      event.preventDefault();
      trigger?.focus();
    } else if (!event.shiftKey && document.activeElement === items[items.length - 1]) {
      const bar = focusablesIn(headerRef.current?.querySelector(".site-header__bar"));
      const next = trigger ? bar[bar.indexOf(trigger) + 1] : undefined;
      if (!next) return;
      event.preventDefault();
      setOpen(null);
      next.focus();
    }
  }

  /** Focus leaving both the trigger and its panel closes the panel. */
  function onGroupBlur(event: FocusEvent, index: number) {
    const to = event.relatedTarget as Node | null;
    if (!to || open !== index) return;
    if (panels.current[index]?.contains(to) || triggers.current[index] === to) return;
    setOpen(null);
  }

  function toggleSheet() {
    if (sheetOpen) {
      closeSheet();
      return;
    }
    setSheetOpen(true);
    setScrollLocked(true);
    requestAnimationFrame(() => sheet.current?.querySelector<HTMLElement>("button, a")?.focus());
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-condensed={condensed}
      data-open={open !== null || sheetOpen}
    >
      <div className="site-header__bar" onPointerLeave={hoverClose} onPointerEnter={keepOpen}>
        <Link href="/" className="site-logo" aria-label="Marici home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/marici-logo.png" alt="" width={250} height={67} />
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          <ul className="site-nav__list" onPointerLeave={() => setHovered(null)}>
            {navGroups.map((group, index) => (
              <li className="site-nav__item" key={group.label}>
                <button
                  ref={(el) => {
                    triggers.current[index] = el;
                  }}
                  type="button"
                  className="site-nav__trigger"
                  aria-expanded={open === index}
                  aria-controls={`${id}-panel-${index}`}
                  onClick={() => toggle(index)}
                  onPointerEnter={() => {
                    setHovered(group.label);
                    hoverOpen(index);
                  }}
                  onFocus={() => setHovered(group.label)}
                  onKeyDown={(event) => onTriggerKey(event, index)}
                  onBlur={(event) => onGroupBlur(event, index)}
                >
                  {hovered === group.label && (
                    <motion.span layoutId="nav-hover" className="site-nav__hover" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
                  )}
                  {group.label}
                  <Icon name="chevron" />
                </button>
              </li>
            ))}
            {directLinks.map((link) => (
              <li className="site-nav__item" key={link.href}>
                <Link
                  href={link.href}
                  className="site-nav__link"
                  aria-current={isActive(link.href) ? "page" : undefined}
                  onPointerEnter={() => {
                    setHovered(link.label);
                    hoverClose();
                  }}
                  onFocus={() => setHovered(link.label)}
                >
                  {hovered === link.label && (
                    <motion.span layoutId="nav-hover" className="site-nav__hover" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
                  )}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <ButtonLink href="/connect-with-us" variant="dark" size="sm">
            Let’s talk
          </ButtonLink>
          <button
            ref={menuButton}
            type="button"
            className="menu-toggle"
            aria-expanded={sheetOpen}
            aria-controls={`${id}-sheet`}
            aria-label={sheetOpen ? "Close navigation" : "Open navigation"}
            onClick={toggleSheet}
          >
            <span className="menu-toggle__lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {navGroups.map((group, index) => (
        <div
          key={group.label}
          ref={(el) => {
            panels.current[index] = el;
          }}
          id={`${id}-panel-${index}`}
          className="mega"
          hidden={open !== index}
          onPointerEnter={keepOpen}
          onPointerLeave={hoverClose}
          onKeyDown={(event) => onPanelKey(event, index)}
          onBlur={(event) => onGroupBlur(event, index)}
        >
          <div className="mega__inner">
            <div className="mega__intro">
              <p className="mega__title">{group.label}</p>
              <p>{group.intro}</p>
              <Link href={group.more.href} className="text-link" onClick={() => setOpen(null)}>
                {group.more.label}
                <Arrow diagonal />
              </Link>
            </div>
            <ul className="mega__links">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link className="mega__link" href={item.href} onClick={() => setOpen(null)}>
                    <strong>{item.label}</strong>
                    <span>{item.description}</span>
                    <Arrow diagonal />
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="mega__feature" href={group.feature.href} onClick={() => setOpen(null)}>
              <Photo src={group.feature.image} alt="" width={520} height={560} sizes="360px" />
              <span className="mega__feature-copy">
                <strong>{group.feature.title}</strong>
              </span>
            </Link>
          </div>
        </div>
      ))}
      {open !== null && (
        <div className="mega-scrim" aria-hidden="true" onPointerEnter={hoverClose} onClick={() => setOpen(null)} />
      )}

      <div
        ref={sheet}
        id={`${id}-sheet`}
        className="mobile-sheet"
        hidden={!sheetOpen}
        data-lenis-prevent
      >
        <nav aria-label="Main navigation">
          <div className="mobile-sheet__groups">
            {navGroups.map((group, index) => (
              <div className="mobile-group" key={group.label}>
                <button
                  type="button"
                  aria-expanded={sheetGroup === index}
                  aria-controls={`${id}-m-${index}`}
                  onClick={() => setSheetGroup(sheetGroup === index ? null : index)}
                >
                  {group.label}
                  <Icon name="chevron" />
                </button>
                <ul id={`${id}-m-${index}`} hidden={sheetGroup !== index}>
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} onClick={() => closeSheet()}>
                        <strong>{item.label}</strong>
                        <span>{item.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {directLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="mobile-sheet__direct"
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={() => closeSheet()}
              >
                {link.label}
                <Arrow diagonal />
              </Link>
            ))}
          </div>
        </nav>
        <div className="mobile-sheet__foot">
          <ButtonLink href="/connect-with-us">Start a conversation</ButtonLink>
          <a className="text-link" href="mailto:info@marici.io">
            info@marici.io
            <Arrow diagonal />
          </a>
        </div>
      </div>
    </header>
  );
}
