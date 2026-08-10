import { ArrowRight, Lightbulb, Pencil, Sparkles } from "lucide-react";

export interface FlashesProps {}

export function Flashes({}: FlashesProps) {
  return (
    <section
      id="processo-autoral"
      className="relative py-20 sm:py-24 border-t border-lead-700"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="tag-chip mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Processo Autoral
          </span>

          <h2 className="section-title">
            Sua ideia,{" "}
            <span className="text-volt-400 text-glow">nossa criação</span>
          </h2>

          <p className="mt-2 font-head text-zinc-400 uppercase tracking-wider text-sm">
            Cada projeto é desenvolvido de forma única
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          <article
            className="relative bg-ink-900/80 border border-lead-600 hover:border-volt-400 transition-colors p-6"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
            }}
          >
            <div className="grid place-items-center w-12 h-12 mb-5 bg-volt-400/10 border border-volt-400/40">
              <Lightbulb className="w-6 h-6 text-volt-400" />
            </div>

            <span className="font-display text-volt-400 text-xs font-bold">
              01
            </span>

            <h3 className="mt-2 font-head font-bold text-white uppercase tracking-wide">
              Sua ideia
            </h3>

            <p className="mt-2 font-body text-sm leading-relaxed text-zinc-400">
              Tudo começa com a sua ideia, referência ou conceito. Conte o que
              você imaginou e o que gostaria de transformar em tattoo.
            </p>
          </article>

          <article
            className="relative bg-ink-900/80 border border-lead-600 hover:border-volt-400 transition-colors p-6"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
            }}
          >
            <div className="grid place-items-center w-12 h-12 mb-5 bg-volt-400/10 border border-volt-400/40">
              <Pencil className="w-6 h-6 text-volt-400" />
            </div>

            <span className="font-display text-volt-400 text-xs font-bold">
              02
            </span>

            <h3 className="mt-2 font-head font-bold text-white uppercase tracking-wide">
              Criação autoral
            </h3>

            <p className="mt-2 font-body text-sm leading-relaxed text-zinc-400">
              A ideia é desenvolvida em um projeto exclusivo, pensado para fazer
              sentido no seu corpo e representar aquilo que você busca.
            </p>
          </article>

          <article
            className="relative bg-ink-900/80 border border-lead-600 hover:border-volt-400 transition-colors p-6"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
            }}
          >
            <div className="grid place-items-center w-12 h-12 mb-5 bg-volt-400/10 border border-volt-400/40">
              <ArrowRight className="w-6 h-6 text-volt-400" />
            </div>

            <span className="font-display text-volt-400 text-xs font-bold">
              03
            </span>

            <h3 className="mt-2 font-head font-bold text-white uppercase tracking-wide">
              Do desenho à pele
            </h3>

            <p className="mt-2 font-body text-sm leading-relaxed text-zinc-400">
              Depois de alinhar a proposta, o projeto segue para a execução. O
              resultado é uma tattoo criada especialmente para você.
            </p>
          </article>
        </div>

        <div className="mt-8 text-center">
          <a href="#agendamento" className="btn-volt inline-flex">
            Quero criar meu projeto
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
