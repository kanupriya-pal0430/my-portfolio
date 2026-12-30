"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = ["Skills", "Experience", "Projects", "Contact"];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="md:hidden" onKeyDown={(e) => e.key === "Escape" && close()}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="p-2 text-paper"
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute left-0 top-full w-full bg-black border-b border-white/10 px-6 py-4 flex flex-col"
        >
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={close} className="py-3 font-mono text-sm uppercase tracking-widest text-paper">
              {l}
            </a>
          ))}
          <a href="mailto:palkanupriya78@gmail.com" onClick={close} className="py-3 font-mono text-sm uppercase tracking-widest text-accent">
            Hire Me
          </a>
        </div>
      )}
    </div>
  );
}