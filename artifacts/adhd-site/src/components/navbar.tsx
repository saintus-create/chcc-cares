import { useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { ShieldCheck } from "lucide-react";

const navItems = [
  { title: "Safety Data", href: "/" },
  { title: "Research Studies", href: "/studies" },
  { title: "Abuse Potential", href: "/abuse-potential" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location.startsWith(href);

  return (
    <>
      <a className="usa-skipnav" href="#main-content">
        Skip to main content
      </a>

      <div className="usa-overlay" onClick={() => setMobileOpen(false)} />

      <header className="usa-header usa-header--basic" role="banner">
        <div className="usa-nav-container">
          <div className="usa-navbar">
            <div className="usa-logo">
              <em className="usa-logo__text">
                <Link
                  href="/"
                  title="Home"
                  aria-label="ADHD Safety Hub - Home"
                  data-testid="link-logo"
                  className="flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 inline-block text-[#005ea2]" aria-hidden="true" />
                  ADHD Safety Hub
                </Link>
              </em>
            </div>
            <button
              type="button"
              className="usa-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              data-testid="button-mobile-menu"
            >
              Menu
            </button>
          </div>

          <nav
            aria-label="Primary navigation"
            className={cn("usa-nav", mobileOpen && "is-visible")}
          >
            <button
              type="button"
              className="usa-nav__close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
            >
              ✕
            </button>

            <ul className="usa-nav__primary usa-accordion">
              {navItems.map((item) => (
                <li key={item.title} className="usa-nav__primary-item">
                  <Link
                    href={item.href}
                    data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                    className={cn("usa-nav__link", isActive(item.href) && "usa-current")}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="usa-nav__secondary">
              <ul className="usa-nav__secondary-links">
                <li className="usa-nav__secondary-item">
                  <span className="text-xs t-muted tracking-wide">
                    FDA FAERS Q1 2024
                  </span>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
