"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
const links = [
  ["/services", "Services"],
  ["/products", "Products"],
  ["/work", "Work"],
  ["/#demo", "Live demo"],
  ["/about", "About"],
  ["/blog", "Blog"],
];
export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header
      className="studio-nav"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="studio-wrap navline">
        <Logo onClick={() => setOpen(false)} />
        <nav
          className={open ? "nav-links open" : "nav-links"}
          id="main-nav"
          aria-label="Main navigation"
        >
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          className="studio-button dark nav-contact"
          href="/contact"
          onClick={() => setOpen(false)}
        >
          Let’s talk
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
