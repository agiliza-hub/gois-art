import { Menu, X, Instagram, CalendarPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { useScrolled } from "@/hooks/useScrolled";

const LINKS = [
  { href: "#portfolio", label: "Portfólio" },
  { href: "#processo-autoral", label: "Processo Autoral" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#biosseguranca", label: "Biossegurança" },
];

export function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink-950/90 backdrop-blur-md border-b border-volt-400/25"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <span className="relative grid place-items-center w-9 h-9 bg-volt-400 text-ink-950 font-display font-black text-lg clip-cut-corner-sm">
            G
          </span>
          <span className="font-display font-bold tracking-wider text-white text-sm sm:text-base">
            GOIS<span className="text-volt-400">.</span>ART
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-head font-medium text-sm uppercase tracking-wider text-zinc-300 hover:text-volt-300 transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#agendamento"
            className="hidden sm:inline-flex btn-volt !px-4 !py-2.5 text-xs"
          >
            <CalendarPlus className="w-4 h-4" /> Agendar
          </a>
          <a
            href="https://instagram.com/gois.arts"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="grid place-items-center w-10 h-10 border border-volt-400/40 text-volt-300 hover:bg-volt-400/10 transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="md:hidden grid place-items-center w-10 h-10 border border-lead-500 text-zinc-200"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${
          open ? "max-h-80" : "max-h-0"
        }`}
      >
        <ul className="px-4 pb-4 pt-2 space-y-1 bg-ink-950/95 backdrop-blur-md border-b border-volt-400/20">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-3 font-head font-medium uppercase tracking-wider text-zinc-200 hover:text-volt-300 border-b border-lead-700"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#agendamento"
              onClick={() => setOpen(false)}
              className="btn-volt w-full mt-3 !py-3"
            >
              <CalendarPlus className="w-4 h-4" /> Solicitar Agendamento
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
