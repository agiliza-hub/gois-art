import { Instagram, Zap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative border-t border-volt-400/25 py-12">
      <div className="absolute inset-0 grid-bg opacity-20" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 flex flex-col items-center gap-5 text-center">
        <a href="#hero" className="flex items-center gap-2.5">
          <span className="grid place-items-center w-9 h-9 bg-volt-400 text-ink-950 font-display font-black text-lg clip-cut-corner-sm">
            G
          </span>
          <span className="font-display font-bold tracking-wider text-white text-base">
            GOIS<span className="text-volt-400">.</span>ART
          </span>
        </a>

        <a
          href="https://instagram.com/gois.arts"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-head font-semibold text-sm uppercase tracking-wider text-volt-300 hover:text-volt-200 transition-colors"
        >
          <Instagram className="w-4 h-4" /> @gois.arts
        </a>

        <a href="#agendamento" className="btn-ghost !py-2.5 text-xs">
          <Zap className="w-3.5 h-3.5" /> Solicitar Orçamento
        </a>

        <p className="font-body text-xs text-lead-300 tracking-wide">
          Desenvolvido por{' '}
          <span className="text-zinc-400 font-semibold">Agiliza Hub</span>
        </p>

        <p className="font-body text-[10px] text-lead-400 uppercase tracking-widest">
          © {new Date().getFullYear()} Gois Art · Cybertribal Studio
        </p>
      </div>
    </footer>
  );
}
