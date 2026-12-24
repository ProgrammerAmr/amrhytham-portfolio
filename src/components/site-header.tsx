import { useEffect, useRef, useState, type FocusEvent } from "react";
import { mainAction, navLinks, person } from "@/lib/home-content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  // The open menu covers the page, so focus must not move on behind it.
  function closeWhenFocusLeaves(event: FocusEvent<HTMLElement>) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  return (
    <header className="site-header wrap" onBlur={closeWhenFocusLeaves}>
      <div className="site-identity">
        <a className="site-name" href="/">
          {person.name}
        </a>
        <span className="site-title">{person.title}</span>
      </div>
      <button
        ref={toggle}
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-menu" className="site-menu" data-open={open} aria-label="Main">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a className="menu-action" href={mainAction.href} onClick={() => setOpen(false)}>
          {mainAction.label}
        </a>
      </nav>
    </header>
  );
}
