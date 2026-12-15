import { type MouseEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { BRAND_ASSETS } from '../data/projects';
import {
  DEFAULT_ELEMENT_OVERRIDE,
  type EditableTargetId,
  type ElementLayoutOverride,
} from '../utils/layoutEditor';

interface HeroSectionProps {
  onOpenReel: () => void;
  logoOverride?: ElementLayoutOverride;
  titleOverride?: ElementLayoutOverride;
  onEditTarget?: (targetId: EditableTargetId, event: MouseEvent<HTMLElement>) => void;
}

export function HeroSection({
  onOpenReel,
  logoOverride = DEFAULT_ELEMENT_OVERRIDE,
  titleOverride = DEFAULT_ELEMENT_OVERRIDE,
  onEditTarget,
}: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative z-[1] flex h-svh min-h-[640px] w-full snap-start flex-col items-center justify-center overflow-hidden bg-black"
    >
      {/* Video principal actualizado (sin poster para que cargue sobre negro puro) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover opacity-100 contrast-[1.05] saturate-[1.06]"
      >
        <source src={BRAND_ASSETS.heroVideoMp4} type="video/mp4" />
        <source src={BRAND_ASSETS.heroVideoWebm} type="video/webm" />
      </video>

      {/* Viñeta sutil para legibilidad de tipografía sobre cuadros luminosos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.12)_60%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent"
      />

      {/* Bloque centrado verticalmente: logo + titular 2 renglones + VER REEL PNG */}
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 pb-6 text-center">
        <div
          onContextMenu={(e) => onEditTarget?.('hero-logo', e)}
          style={{
            transform: `translateY(${logoOverride.offsetY}px) scale(${logoOverride.scale})`,
          }}
          className="relative z-10 transition-transform duration-150"
        >
          <img
            src={BRAND_ASSETS.logoMonogramWhite}
            alt="Cartel Culture Lab — CC LAB"
            className="h-52 w-52 object-contain mix-blend-screen sm:h-68 sm:w-68 md:h-[330px] md:w-[330px]"
          />
        </div>

        <h1
          onContextMenu={(e) => onEditTarget?.('hero-title', e)}
          style={{
            transform: `translateY(${titleOverride.offsetY}px) scale(${titleOverride.scale})`,
          }}
          className="relative z-10 -mt-4 w-full max-w-5xl font-display text-2xl font-bold uppercase leading-[1.08] tracking-[0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] transition-transform duration-150 sm:-mt-6 sm:text-4xl md:-mt-8 md:text-[2.75rem]"
        >
          Impactemos positivamente la sociedad
          <br className="hidden sm:inline" /> a través del arte y la cultura
        </h1>

        <button
          type="button"
          onClick={onOpenReel}
          aria-label="Ver Reel"
          className="group relative z-10 mt-6 inline-flex items-center justify-center bg-transparent p-0 mix-blend-screen transition-transform duration-200 hover:scale-105 hover:mix-blend-normal cursor-pointer"
        >
          <img
            src={BRAND_ASSETS.verReelButton}
            alt="[ VER REEL ]"
            className="h-7 w-auto object-contain invert transition-opacity duration-200 group-hover:opacity-0 sm:h-9"
          />
          <img
            src={BRAND_ASSETS.verReelButton}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />
        </button>
      </div>

      {/* Indicador sutil para bajar por secciones */}
      <a
        href="#medios"
        aria-label="Deslizar a Medios Alternativos"
        className="absolute bottom-5 z-10 inline-flex h-10 w-10 items-center justify-center text-white/75 transition-colors hover:text-white"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
