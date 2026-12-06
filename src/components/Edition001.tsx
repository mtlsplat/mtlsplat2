import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * MTLSPLAT ÉDITIONS 001 — VACUA / Lacuna 01
 * A black editorial band between the archive hero and the collection.
 * The shop itself lives as a self-contained static microsite at /editions/001/.
 */
export const Edition001: React.FC = () => {
  return (
    <section
      id="editions"
      aria-labelledby="editions-title"
      className="w-full border-y border-black bg-black text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/20 pb-3 mb-7 font-mono text-[10px] uppercase tracking-[0.18em]">
          <span className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-[#e4572e]" aria-hidden="true" />
            MTLSPLAT / ÉDITIONS
          </span>
          <span className="text-white/45">Édition 001 — 2026</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-7 lg:gap-12 items-stretch">
          <a
            href="./editions/001/"
            aria-label="Découvrir MTLSPLAT ÉDITIONS 001 — VACUA Lacuna 01"
            className="group relative block aspect-[4/3.7] sm:aspect-[4/3.3] lg:aspect-[4/4.6] overflow-hidden border border-white/20 bg-[#090909]"
          >
            <img
              src="./editions/001/assets/img/ring-01.webp"
              alt="Bague Lacuna 01 de VACUA, argent 925 poli miroir, forme ajourée"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
              loading="lazy"
            />
            <span className="absolute left-3 top-3 border border-white/25 bg-black/60 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-white/85 backdrop-blur-sm">
              Objet 01 / Argent 925
            </span>
            <span className="absolute bottom-3 right-3 flex items-center gap-1.5 border border-white/25 bg-black/60 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-white/85 backdrop-blur-sm">
              Vue 01 <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </a>

          <div className="flex min-w-0 flex-col justify-between gap-7">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e4572e]">
                VACUA × MTLSPLAT
              </p>
              <h2
                id="editions-title"
                className="mt-3 text-5xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.86] tracking-tighter text-white"
              >
                Lacuna<br />01
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65">
                Une bague à claire-voie en argent 925 recyclé, ciselée puis polie
                miroir à la main. Le premier objet des éditions MTLSPLAT&nbsp;:
                cinquante pièces numérotées, à porter autant qu'à observer.
              </p>
            </div>

            <div>
              <dl className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/20">
                <div className="py-3 pr-3 border-b border-white/10 sm:border-b-0 sm:border-r sm:border-white/10">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">Matière</dt>
                  <dd className="mt-1 font-mono text-[11px] uppercase tracking-wide text-white/85">Argent 925</dd>
                </div>
                <div className="py-3 pl-3 sm:px-3 border-b border-white/10 sm:border-b-0 sm:border-r sm:border-white/10">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">Masse</dt>
                  <dd className="mt-1 font-mono text-[11px] uppercase tracking-wide text-white/85">18,6 g</dd>
                </div>
                <div className="py-3 pr-3 sm:px-3 border-r border-white/10">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">Édition</dt>
                  <dd className="mt-1 font-mono text-[11px] uppercase tracking-wide text-white/85">50 ex.</dd>
                </div>
                <div className="py-3 pl-3 sm:pl-3">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">Prix</dt>
                  <dd className="mt-1 font-mono text-[11px] uppercase tracking-wide text-white/85">580 $ US</dd>
                </div>
              </dl>

              <a
                href="./editions/001/"
                className="mt-4 flex w-full items-center justify-between gap-6 border border-white bg-white px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-black transition-colors hover:border-[#e4572e] hover:bg-[#e4572e]"
              >
                <span>Découvrir l'édition</span>
                <span className="flex items-center gap-2">
                  <span className="text-[9px] text-black/50">50 pièces</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
              <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/35">
                Fabriqué à la commande · Expédition 3–4 semaines · Retour 30 jours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
