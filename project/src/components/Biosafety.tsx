import { ShieldCheck, Sparkles, Syringe } from 'lucide-react';
import { HEALED_IMG, STUDIO_IMG } from '@/data/content';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const POINTS = [
  {
    icon: Syringe,
    title: 'Materiais 100% descartáveis',
    desc: 'Agulhas, carretéis e grip descartáveis abertos na sua frente. Zero reuso.',
  },
  {
    icon: ShieldCheck,
    title: 'Biossegurança rigorosa',
    desc: 'Barreira química, esterilização e protocolo completo de assepsia.',
  },
  {
    icon: Sparkles,
    title: 'Cicatrização perfeita',
    desc: 'Técnica e pigmentos que garantem um resultado nítido e duradouro.',
  },
];

export function Biosafety() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  return (
    <section id="biosseguranca" className="relative py-20 sm:py-24 border-t border-lead-700">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="tag-chip mb-4">
            <ShieldCheck className="w-3.5 h-3.5" /> Segurança
          </span>
          <h2 className="section-title">
            Biossegurança & <span className="text-volt-400 text-glow">Cicatrização</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div
            ref={ref}
            className={`space-y-4 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {POINTS.map((p) => (
              <div
                key={p.title}
                className="flex gap-4 bg-ink-900/70 border border-lead-600 p-4 hover:border-volt-400/50 transition-colors"
                style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' }}
              >
                <span className="grid place-items-center w-11 h-11 shrink-0 bg-volt-400/15 border border-volt-400/40 text-volt-300">
                  <p.icon className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-head font-bold text-white uppercase tracking-wide text-sm">
                    {p.title}
                  </h3>
                  <p className="font-body text-sm text-zinc-400 mt-1 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <figure
              className="relative aspect-[3/4] overflow-hidden bg-ink-800 border border-lead-600"
              style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))' }}
            >
              <img
                src={HEALED_IMG}
                alt="Tatuagem cicatrizada"
                loading="lazy"
                className="w-full h-full object-cover grayscale-[0.2]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-ink-950 to-transparent">
                <span className="font-head text-xs text-volt-300 uppercase tracking-wider">
                  Cicatrizada
                </span>
              </figcaption>
            </figure>
            <figure
              className="relative aspect-[3/4] mt-8 overflow-hidden bg-ink-800 border border-lead-600"
              style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))' }}
            >
              <img
                src={STUDIO_IMG}
                alt="Estúdio e materiais"
                loading="lazy"
                className="w-full h-full object-cover grayscale-[0.2]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-ink-950 to-transparent">
                <span className="font-head text-xs text-volt-300 uppercase tracking-wider">
                  Estúdio
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
