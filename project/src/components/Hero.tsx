import { ArrowDown, MapPin, Sparkles } from "lucide-react";
import { HERO_IMG, STYLE_TAGS } from "@/data/content";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background grid + scanline */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(190,255,0,0.03)_50%,transparent_100%)]" />
      </div>

      {/* Diagonal accent */}
      <div
        className="absolute -right-24 top-1/3 w-72 h-72 bg-volt-400/10 blur-3xl rounded-full animate-float-slow"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl w-full px-4 sm:px-6 grid gap-10 md:grid-cols-[1.1fr_0.9fr] items-center">
        {/* Text column */}
        <div className="order-2 md:order-1 text-center md:text-left">
          <span className="tag-chip mb-5">
            <Sparkles className="w-3.5 h-3.5" /> Tatuador Autoral
          </span>

          <h1 className="font-display font-black uppercase leading-[0.95] tracking-tight text-white text-4xl sm:text-5xl md:text-6xl">
            GOIS ART
            <span className="block mt-2 text-volt-400 text-glow text-xl sm:text-2xl md:text-3xl font-bold">
              Tatuagem Autoral & Exclusiva
            </span>
          </h1>

          <div className="mt-5 flex flex-wrap justify-center md:justify-start gap-2">
            {STYLE_TAGS.map((t) => (
              <span key={t} className="tag-chip">
                [{t}]
              </span>
            ))}
          </div>

          <div className="mt-5 max-w-xl mx-auto md:mx-0">
            <p className="font-head font-medium text-base sm:text-lg text-zinc-300">
              Criações únicas, desenvolvidas a partir da sua história,
              referências e ideias.
            </p>

            <p className="mt-3 font-head font-semibold text-sm sm:text-base text-volt-300">
              Especialista em olhos autorais e tatuagens em anime.
            </p>

            <p className="mt-1 font-body text-sm text-zinc-400">
              Do olhar de alguém importante para você a uma criação exclusiva.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-cyber-success/10 border border-cyber-success/50 text-cyber-success font-head font-semibold text-xs uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-cyber-success animate-pulse" />
              Agenda Aberta
            </span>

            <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-volt-400/10 border border-volt-400/50 text-volt-200 font-head font-semibold text-xs uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              Vila Madalena — SP
            </span>

            <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-volt-400/10 border border-volt-400/50 text-volt-200 font-head font-semibold text-xs uppercase tracking-wider">
              🇫🇷 Guest na França
            </span>
          </div>

          <a href="#agendamento" className="btn-volt mt-8 animate-glow-pulse">
            Solicitar Orçamento
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>

        {/* Image column */}
        <div className="order-1 md:order-2 relative justify-self-center w-full max-w-xs sm:max-w-sm md:max-w-none">
          <div className="relative aspect-[3/4] cyber-border overflow-hidden bg-ink-800">
            <img
              src={HERO_IMG}
              alt="Gois Art — tatuador autoral"
              loading="eager"
              className="w-full h-full object-cover grayscale-[0.25] contrast-125"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-volt-400/10" />

            <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between">
              <div>
                <p className="font-display font-bold text-white text-sm tracking-wider">
                  @GOIS.ARTS
                </p>
                <p className="font-head text-xs text-volt-300 uppercase tracking-wider">
                  Tatuagem Autoral
                </p>
              </div>
            </div>
          </div>

          {/* corner accents */}
          <span className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-volt-400" />
          <span className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-volt-400" />
        </div>
      </div>
    </section>
  );
}
