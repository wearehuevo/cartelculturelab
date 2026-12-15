import { Mail, Phone } from 'lucide-react';
import { BRAND_ASSETS } from '../data/projects';
import { TEAM_CONTACTS } from '../data/videoLinks';

export function ContactFooter() {
  return (
    <footer
      id="contacto"
      className="relative z-[1] w-full snap-end border-t border-white/15 bg-black/35 px-6 py-8 sm:px-10 sm:py-10"
    >
      <div className="grid w-full grid-cols-1 items-center gap-8 text-center md:grid-cols-3">
        {/* Columna 1: Logo oficial centrado */}
        <div className="flex justify-center">
          <img
            src={BRAND_ASSETS.logoFullLockup}
            alt="Cartel Urbano Culture Lab"
            className="-my-8 h-44 w-44 object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:-my-10 sm:h-52 sm:w-52"
          />
        </div>

        {/* Columnas 2 y 3: Datos de contacto directos centrados */}
        {TEAM_CONTACTS.map((person) => (
          <div key={person.name} className="flex flex-col items-center">
            <p className="font-display text-xl font-semibold uppercase tracking-wide text-white sm:text-2xl">
              {person.name}
            </p>
            <div className="mt-2.5 flex flex-col items-center gap-1.5 text-sm text-[#CFC9C2]">
              <a
                href={`mailto:${person.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#FF4E1F]"
              >
                <Mail className="h-3.5 w-3.5 text-[#FF4E1F]" aria-hidden="true" />
                <span>{person.email}</span>
              </a>
              <a
                href={`tel:${person.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#FF4E1F]"
              >
                <Phone className="h-3.5 w-3.5 text-[#FF4E1F]" aria-hidden="true" />
                <span>{person.phone}</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Pie inferior 100% ancho: centrado Cartel Culture Lab 2026 y esquina derecha crédito */}
      <div className="relative mt-8 flex w-full flex-col items-center justify-center gap-2 border-t border-white/10 pt-5 text-center text-xs text-[#8E8882] sm:flex-row">
        <p className="font-sans tracking-[0.14em] text-[#B5AFA8]">
          Cartel Culture Lab 2026
        </p>
        <p className="font-sans tracking-[0.08em] text-[#8E8882] sm:absolute sm:right-0">
          Diseño por{' '}
          <a
            href="https://huevo-creative-design-studio.ai.studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#CFC9C2] transition-colors hover:text-[#FF4E1F]"
          >
            wearehuevo
          </a>
        </p>
      </div>
    </footer>
  );
}
