"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow, Icon } from "@helios/ui";

const groups = [
  {
    label: "What we do",
    items: [
      {
        label: "Remote development",
        description: "A team that works as your own",
        href: "/remote-development",
      },
      {
        label: "Growth Engine",
        description: "From first idea to the next stage",
        href: "/growth-engine",
      },
      {
        label: "DevOps assessment",
        description: "A practical look at your delivery",
        href: "/devops-assessment",
      },
    ],
  },
  {
    label: "Capabilities",
    items: [
      {
        label: "Microsoft practice",
        description: "Dynamics 365, Microsoft 365 and .NET",
        href: "/microsoft-practice",
      },
      {
        label: "Python & Django",
        description: "Applications, APIs and data workflows",
        href: "/python-development-services",
      },
      {
        label: "Engineering across Helios",
        description: "Explore the wider engineering practice",
        href: "https://www.heliossolutions.co/",
      },
    ],
  },
  {
    label: "Who we are",
    items: [
      {
        label: "About Marici",
        description: "Remote by design. Human by nature.",
        href: "/about-marici",
      },
      {
        label: "The Helios Group",
        description: "Connected expertise, distinct perspectives",
        href: "/the-helios-group",
      },
    ],
  },
];
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) {
        setOpen(null);
        setMobile(false);
      }
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobile) mobileButton.current?.focus();
        else
          header.current
            ?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
            ?.focus();
        setOpen(null);
        setMobile(false);
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [mobile]);
  return (
    <header
      className="site-header"
      ref={header}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
      }}
    >
      <div className="container header-inner">
        <Link href="/" aria-label="Marici home" className="brand">
          <Image
            src="/brand/marici-logo.png"
            width={145}
            height={50}
            alt="Marici"
            priority
          />
        </Link>
        <button
          className="mobile-toggle"
          ref={mobileButton}
          onClick={() => setMobile(!mobile)}
          aria-expanded={mobile}
          aria-controls="main-navigation"
          aria-label={mobile ? "Close navigation" : "Open navigation"}
        >
          <Icon name={mobile ? "close" : "menu"} />
        </button>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={mobile ? "main-nav is-open" : "main-nav"}
        >
          {groups.slice(0, 2).map((group) => (
            <div className="nav-group" key={group.label}>
              <button
                className="nav-trigger"
                aria-expanded={open === group.label}
                aria-controls={`nav-${group.label.replaceAll(" ", "-")}`}
                onClick={() =>
                  setOpen(open === group.label ? null : group.label)
                }
              >
                {group.label}
                <Icon name="chevron" size={14} />
              </button>
              <div
                id={`nav-${group.label.replaceAll(" ", "-")}`}
                className="nav-dropdown"
                hidden={open !== group.label}
              >
                {group.items.map((item) => (
                  <Link
                    href={item.href}
                    key={item.label}
                    onClick={() => {
                      setOpen(null);
                      setMobile(false);
                    }}
                  >
                    <span>{item.label}</span>
                    <small>{item.description}</small>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link
            className="nav-link"
            href="/customer-stories"
            aria-current={
              pathname.startsWith("/customer-stories") ? "page" : undefined
            }
          >
            Customer stories
          </Link>
          {groups.slice(2).map((group) => (
            <div className="nav-group" key={group.label}>
              <button
                className="nav-trigger"
                aria-expanded={open === group.label}
                aria-controls="nav-company"
                onClick={() =>
                  setOpen(open === group.label ? null : group.label)
                }
              >
                {group.label}
                <Icon name="chevron" size={14} />
              </button>
              <div
                className="nav-dropdown"
                id="nav-company"
                hidden={open !== group.label}
              >
                {group.items.map((item) => (
                  <Link href={item.href} key={item.label}>
                    <span>{item.label}</span>
                    <small>{item.description}</small>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link className="button header-cta" href="/connect-with-us">
            Start a conversation
            <Arrow diagonal />
          </Link>
        </nav>
      </div>
    </header>
  );
}
