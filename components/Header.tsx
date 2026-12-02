"use client";

import { useState } from "react";
import { useBooking } from "./BookingProvider";
import { ChevronDown, ExternalLink, MenuIcon, CloseIcon } from "./Icons";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const { openBooking } = useBooking();

  const concernLinks = ["ADHD & ADD", "OCD", "Eating Disorders", "Overthinking"];

  return (
    <header className="relative z-40 border-b border-plum/10 bg-cream px-4 sm:px-6 lg:px-10">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3">
        <a href="#top" className="flex min-h-11 items-center font-serif text-xl font-semibold text-purple sm:text-2xl" aria-label="Thought Pudding home">
          Thought Pudding
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <Dropdown label="Concerns" open={dropdown === "concerns"} onToggle={() => setDropdown(dropdown === "concerns" ? null : "concerns")} links={concernLinks} />
          <NavLink href="#couples">Couples Therapy</NavLink>
          <NavLink href="#blog">Blog</NavLink>
          <NavLink href="/assessments">Assessments</NavLink>
          <a href="https://substack.com" target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-1 px-3 text-sm font-medium underline decoration-transparent underline-offset-4 hover:decoration-purple">Substack <ExternalLink className="h-4 w-4" /></a>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => openBooking()} className="min-h-11 rounded-button bg-purple px-4 text-sm font-bold text-cream transition-colors hover:bg-plum sm:px-5">Book a free call</button>
          <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-plum/20 lg:hidden" aria-expanded={mobileOpen} aria-label={mobileOpen ? "Close menu" : "Open menu"}>
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="mx-auto max-h-[calc(100vh-5rem)] max-w-7xl overflow-y-auto border-t border-plum/10 pb-5 lg:hidden" aria-label="Mobile navigation">
          <details className="border-b border-plum/10 py-2">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-bold">
              Concerns <ChevronDown />
            </summary>
            <div className="grid gap-1 pb-2">
              {concernLinks.map((link) => (
                <NavLink key={link} href="#services" onClick={() => setMobileOpen(false)}>
                  {link}
                </NavLink>
              ))}
            </div>
          </details>
          <MobileLink href="#couples" onClick={() => setMobileOpen(false)}>
            Couples Therapy
          </MobileLink>
          <MobileLink href="#blog" onClick={() => setMobileOpen(false)}>
            Blog
          </MobileLink>
          <MobileLink href="/assessments" onClick={() => setMobileOpen(false)}>
            Assessments
          </MobileLink>
          <a href="https://substack.com" target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 font-bold">
            Substack <ExternalLink />
          </a>
        </nav>
      )}
    </header>
  );
}

function NavLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="flex min-h-11 items-center px-3 text-sm font-medium underline decoration-transparent underline-offset-4 hover:decoration-purple"
    >
      {children}
    </a>
  );
}
function MobileLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <a href={href} onClick={onClick} className="flex min-h-11 items-center border-b border-plum/10 font-bold">
      {children}
    </a>
  );
}

function Dropdown({ label, open, onToggle, links }: { label: string; open: boolean; onToggle: () => void; links: string[] }) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className="flex min-h-11 items-center gap-1 px-3 text-sm font-medium underline decoration-transparent underline-offset-4 hover:decoration-purple"
        aria-expanded={open}
      >
        {label}
        <ChevronDown className="h-4 w-4" />
      </button>
      {open && (
        <div className="absolute left-0 top-12 w-56 rounded-xl border border-plum/10 bg-cream p-2 shadow-soft">
          {links.map((link) => (
            <a key={link} href="#services" className="flex min-h-11 items-center rounded-lg px-3 text-sm hover:bg-pink">
              {link}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
