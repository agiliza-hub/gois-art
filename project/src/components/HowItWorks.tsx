import { FileText, CalendarClock, PenTool } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const STEPS = [
  {
    n: '01',
    icon: FileText,
    title: 'Envie sua ideia',
    desc: 'Preencha o formulário com sua referência, estilo e local desejado do corpo.',
  },
  {
    n: '02',
    icon: CalendarClock,
    title: 'Local, tamanho & datas',
    desc: 'Definimos juntos o tamanho, o ponto anatômico e as datas disponíveis na agenda.',
  },
  {
    n: '03',
    icon: PenTool,
    title: 'Arte autoral & sessão',
    desc: 'Criação da arte exclusiva e agendamento da sessão para tatuar.',
  },
];

export function HowItWorks() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  return (
    <section id="como-funciona" className="relative py-20 sm:py-24 border-t border-lead-700">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="tag-chip mb-4">Passo a Passo</span>
          <h2 className="section-title">
            Como Funciona o <span className="text-volt-400 text-glow">Orçamento</span>
          </h2>
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-3 gap-5 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              className="relative bg-ink-900/70 border border-lead-600 p-6 hover:border-volt-400/60 transition-colors"
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
            >
              <span className="font-display font-black text-5xl text-volt-400/20 absolute top-3 right-4 select-none">
                {s.n}
              </span>
              <span className="relative grid place-items-center w-12 h-12 bg-volt-400 text-ink-950 mb-4">
                <s.icon className="w-6 h-6" />
              </span>
              <h3 className="font-head font-bold text-lg text-white uppercase tracking-wide mb-2">
                {s.title}
              </h3>
              <p className="font-body text-zinc-400 leading-relaxed">{s.desc}</p>
              {i < STEPS.length - 1 && (
                <span className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-volt-400/40" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
