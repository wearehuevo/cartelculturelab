import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, DISCIPLINES, type DisciplineId } from '../data/projects';

interface NavbarProps {
  activeSectionId: string;
  showFloatingNav: boolean;
}

export function Navbar({ activeSectionId, showFloatingNav }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* Barra superior 100% ancho: logo pequeño a la izquierda, disciplinas centradas y hamburguesa a la derecha */}
      <header
        className={`fixed inset-x-0 top-0 z-40 w-full transition-colors duration-300 ${
          showFloatingNav
            ? 'pointer-events-auto border-b border-white/10 bg-black/70 backdrop-blur-md'
            : 'pointer-events-none bg-transparent'
        }`}
      >
        <div className="flex h-16 w-full items-center justify-between gap-4 px-6 sm:px-10">
          {/* Logo CC LAB pequeño a la izquierda al salir del Hero */}
          <a
            href="#inicio"
            aria-label="Volver al inicio — Cartel Culture Lab"
            className={`flex shrink-0 items-center transition-all duration-300 ${
              showFloatingNav
                ? 'pointer-events-auto opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
          >
            <img
              src={BRAND_ASSETS.logoMonogramWhite}
              alt="CC LAB"
              className="h-11 w-11 object-contain mix-blend-screen sm:h-12 sm:w-12"
            />
          </a>

          {/* Disciplinas centradas */}
          <nav
            aria-label="Navegación flotante por verticales"
            className={`hidden md:flex flex-1 items-center justify-center gap-6 lg:gap-8 transition-all duration-300 ${
              showFloatingNav
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none -translate-y-4 opacity-0'
            }`}
          >
            {DISCIPLINES.map((discipline) => {
              const isActive = (activeSectionId as DisciplineId) === discipline.id;
              return (
                <a
                  key={discipline.id}
                  href={`#${discipline.id}`}
                  className={`whitespace-nowrap shrink-0 border-b-2 pb-0.5 font-display text-sm font-medium uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? 'border-[#FF4E1F] text-[#FF4E1F]'
                      : 'border-transparent text-[#D6D0C8] hover:text-white'
                  }`}
                >
                  {discipline.shortLabel}
                </a>
              );
            })}
          </nav>

          {/* Disparador minimalista de menú hamburguesa en la esquina derecha */}
          <div className="flex w-11 shrink-0 justify-end sm:w-12">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              className={`pointer-events-auto inline-flex h-10 w-10 items-center justify-center text-white transition-colors hover:bg-[#FF4E1F] cursor-pointer ${
                showFloatingNav ? 'bg-transparent' : 'bg-black/45 backdrop-blur-sm'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Menú Pantalla Completa — solo verticales y Contacto con la misma escala */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú principal"
          className="fixed inset-0 z-50 flex flex-col justify-center bg-black/96 px-6 backdrop-blur-lg"
        >
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Cerrar menú"
            className="fixed right-6 top-3 z-50 inline-flex h-10 w-10 items-center justify-center text-white transition-colors hover:text-[#FF4E1F] sm:right-10 sm:top-3 cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          <nav
            aria-label="Navegación pantalla completa"
            className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 text-center"
          >
            {DISCIPLINES.map((discipline) => (
              <a
                key={discipline.id}
                href={`#${discipline.id}`}
                onClick={handleNavClick}
                className="font-display text-3xl font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:text-[#FF4E1F] sm:text-4xl"
              >
                {discipline.label}
              </a>
            ))}

            <a
              href="#contacto"
              onClick={handleNavClick}
              className="font-display text-3xl font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:text-[#FF4E1F] sm:text-4xl"
            >
              Contacto
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
