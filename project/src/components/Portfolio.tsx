import { useState } from 'react';
import { Eye, Maximize2 } from 'lucide-react';
import { PORTFOLIO, type GalleryCategory } from '@/data/content';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const TABS: { key: GalleryCategory; label: string }[] = [
  { key: 'cybertribal', label: 'Cybertribal & Dark' },
  { key: 'anime', label: 'Anime Tattoos' },
  { key: 'exclusivos', label: 'Projetos Exclusivos' },
];

export function Portfolio() {
  const [active, setActive] = useState<GalleryCategory>('cybertribal');
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const items = PORTFOLIO.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="relative py-20 sm:py-24 border-t border-lead-700">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="tag-chip mb-4">
            <Eye className="w-3.5 h-3.5" /> Portfólio
          </span>
          <h2 className="section-title">
            Galeria de <span className="text-volt-400 text-glow">Estilos</span>
          </h2>
          <p className="mt-2 font-head text-zinc-400 uppercase tracking-wider text-sm">
            Grid estilo Instagram · Alta resolução
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center flex-wrap gap-2 mb-8">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`px-4 py-2.5 font-head font-semibold text-xs sm:text-sm uppercase tracking-wider border transition-colors ${
                active === t.key
                  ? 'bg-volt-400 text-ink-950 border-volt-400'
                  : 'bg-ink-800/60 text-zinc-300 border-lead-500 hover:border-volt-400/50'
              }`}
              style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          ref={ref}
          className={`grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="group relative aspect-square overflow-hidden bg-ink-800 border border-lead-600 hover:border-volt-400 transition-colors"
              style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))' }}
            >
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <p className="font-head font-semibold text-sm text-white uppercase tracking-wide leading-tight">
                  {item.title}
                </p>
                <p className="font-body text-[11px] text-volt-300 uppercase tracking-wider mt-0.5">
                  {item.meta}
                </p>
              </div>
              <span className="absolute top-3 right-3 grid place-items-center w-8 h-8 bg-volt-400/0 group-hover:bg-volt-400 text-transparent group-hover:text-ink-950 transition-all">
                <Maximize2 className="w-4 h-4" />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
