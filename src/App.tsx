import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CinemaSection } from './components/CinemaSection';
import { VideoModal, type ModalState } from './components/VideoModal';
import { ContactFooter } from './components/ContactFooter';
import { LayoutEditorPopover } from './components/LayoutEditorPopover';
import { BRAND_ASSETS, DISCIPLINES, PROJECTS, type ProjectCase } from './data/projects';
import { getProjectsByDiscipline } from './utils/catalog';
import {
  DEFAULT_ELEMENT_OVERRIDE,
  LAYOUT_STORAGE_KEY,
  parseStoredLayoutOverrides,
  serializeLayoutOverrides,
  type EditableTargetId,
  type ElementLayoutOverride,
  type LayoutOverridesMap,
} from './utils/layoutEditor';

export default function App() {
  const [modalState, setModalState] = useState<ModalState>({ open: false });
  const [activeSectionId, setActiveSectionId] = useState<string>('inicio');
  const [showFloatingNav, setShowFloatingNav] = useState<boolean>(false);

  const [layoutOverrides, setLayoutOverrides] = useState<LayoutOverridesMap>(() => {
    if (typeof window === 'undefined') return {};
    return parseStoredLayoutOverrides(window.localStorage.getItem(LAYOUT_STORAGE_KEY));
  });

  const [editorSession, setEditorSession] = useState<{
    targetId: EditableTargetId;
    point: { x: number; y: number };
  } | null>(null);

  const mediosRef = useRef<HTMLElement | null>(null);
  const motoresRef = useRef<HTMLElement | null>(null);

  const mediosDisciplines = DISCIPLINES.filter((d) => d.pillar === 'medios');
  const experienciasDiscipline = DISCIPLINES.find((d) => d.pillar === 'experiencias');

  useEffect(() => {
    const onScroll = () => {
      const heroThreshold = window.innerHeight * 0.65;
      setShowFloatingNav(window.scrollY > heroThreshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = [mediosRef.current, motoresRef.current].filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            setActiveSectionId(entry.target.id);
          }
        }
      },
      { threshold: [0.45] }
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const getOverride = (targetId: EditableTargetId): ElementLayoutOverride =>
    layoutOverrides[targetId] ?? DEFAULT_ELEMENT_OVERRIDE;

  const handleEditTarget = useCallback(
    (targetId: EditableTargetId, event: MouseEvent<HTMLElement>) => {
      event.preventDefault();
      event.stopPropagation();
      setEditorSession({
        targetId,
        point: { x: event.clientX, y: event.clientY },
      });
    },
    []
  );

  const handleOverrideChange = useCallback(
    (targetId: EditableTargetId, next: ElementLayoutOverride) => {
      setLayoutOverrides((prev) => ({
        ...prev,
        [targetId]: next,
      }));
    },
    []
  );

  const handleSaveOverrides = useCallback(() => {
    try {
      window.localStorage.setItem(
        LAYOUT_STORAGE_KEY,
        serializeLayoutOverrides(layoutOverrides)
      );
    } catch {
      // Ignore storage quota restrictions
    }
  }, [layoutOverrides]);

  const handleResetOverride = useCallback((targetId: EditableTargetId) => {
    setLayoutOverrides((prev) => {
      const next = { ...prev };
      delete next[targetId];
      try {
        window.localStorage.setItem(
          LAYOUT_STORAGE_KEY,
          serializeLayoutOverrides(next)
        );
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const openGeneralReel = () => {
    setModalState({ open: true, mode: 'reel' });
  };

  const openProjectModal = (project: ProjectCase) => {
    setModalState({ open: true, mode: 'project', project });
  };

  const closeModal = () => {
    setModalState({ open: false });
  };

  const mediosOverride = getOverride('manifesto-medios');
  const motoresOverride = getOverride('manifesto-motores');

  return (
    <div className="min-h-screen w-full bg-black text-[#F4F1EC]">
      {/* Fondo parallax fijo global: roca volcánica 3200x1826 en PC/horizontal, textura vertical en móvil */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
      >
        <img
          src={BRAND_ASSETS.contentTextureBg}
          alt=""
          className="h-full w-full object-cover opacity-90 landscape:hidden"
        />
        <img
          src={BRAND_ASSETS.desktopParallaxBg}
          alt=""
          className="hidden h-full w-full object-cover object-center opacity-95 landscape:block"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.52)_100%)]" />
      </div>

      <Navbar
        activeSectionId={activeSectionId}
        showFloatingNav={showFloatingNav}
      />

      <main className="w-full">
        <HeroSection
          onOpenReel={openGeneralReel}
          logoOverride={getOverride('hero-logo')}
          titleOverride={getOverride('hero-title')}
          onEditTarget={handleEditTarget}
        />

        {/* Sección 2: Manifiesto transparente sobre el parallax fijo */}
        <section
          ref={mediosRef}
          id="medios"
          className="relative z-[1] flex h-svh min-h-[600px] w-full snap-start flex-col items-center justify-center bg-black/20 px-6 text-center sm:px-12 lg:px-16"
        >
          <h2
            onContextMenu={(e) => handleEditTarget('manifesto-medios', e)}
            style={{
              transform: `translateY(${mediosOverride.offsetY}px) scale(${mediosOverride.scale})`,
            }}
            className="w-full font-display text-[1.6rem] font-bold uppercase leading-[1.12] tracking-[0.02em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] transition-transform duration-150 sm:text-[2.55rem] md:text-[2.975rem] lg:text-[3.4rem]"
          >
            Medios alternativos, contenidos
            <br />
            y experiencias de alto impacto
            <br />
            para sintonizarse con
            <br />
            las nuevas ciudadanías
          </h2>
        </section>

        {/* Las 5 Verticales de Medios Alternativos en pantalla completa 100svh */}
        {mediosDisciplines.map((discipline) => (
          <CinemaSection
            key={discipline.id}
            discipline={discipline}
            projects={getProjectsByDiscipline(PROJECTS, discipline.id, 'medios')}
            onOpenVideo={openProjectModal}
            onInView={setActiveSectionId}
            isModalOpen={modalState.open}
            titleOverride={getOverride('cinema-title')}
            onEditTarget={handleEditTarget}
          />
        ))}

        {/* Frase intermedia transparente sobre el parallax fijo */}
        <section
          ref={motoresRef}
          id="experiencias"
          className="relative z-[1] flex h-svh min-h-[600px] w-full snap-start flex-col items-center justify-center bg-black/20 px-6 text-center sm:px-12 lg:px-16"
        >
          <p
            onContextMenu={(e) => handleEditTarget('manifesto-motores', e)}
            style={{
              transform: `translateY(${motoresOverride.offsetY}px) scale(${motoresOverride.scale})`,
            }}
            className="w-full font-display text-[1.6rem] font-bold uppercase leading-[1.08] tracking-[0.02em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] transition-transform duration-150 sm:text-[2.55rem] md:text-[2.975rem] lg:text-[3.4rem]"
          >
            Hay un par de motores que mueven a las poblaciones jóvenes y son el arte y la cultura,
            ya que les permite conectar con sus propósitos fundamentales.
          </p>
        </section>

        {/* Experiencias en pantalla completa 100svh */}
        {experienciasDiscipline && (
          <CinemaSection
            discipline={experienciasDiscipline}
            projects={getProjectsByDiscipline(PROJECTS, 'experiencias-btl', 'experiencias')}
            onOpenVideo={openProjectModal}
            onInView={setActiveSectionId}
            isModalOpen={modalState.open}
            titleOverride={getOverride('cinema-title')}
            onEditTarget={handleEditTarget}
          />
        )}
      </main>

      <ContactFooter />

      <VideoModal state={modalState} onClose={closeModal} />

      <LayoutEditorPopover
        targetId={editorSession?.targetId ?? null}
        anchorPoint={editorSession?.point ?? null}
        currentOverride={
          editorSession ? getOverride(editorSession.targetId) : DEFAULT_ELEMENT_OVERRIDE
        }
        onChange={handleOverrideChange}
        onSave={handleSaveOverrides}
        onReset={handleResetOverride}
        onClose={() => setEditorSession(null)}
      />
    </div>
  );
}
