import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { BRAND_ASSETS, type DisciplineMeta, type ProjectCase } from '../data/projects';
import { YOUTUBE_VIDEO_LINKS } from '../data/videoLinks';
import {
  buildYoutubeBackgroundEmbedUrl,
  detectSwipeDirection,
  getNextIndex,
  getPrevIndex,
} from '../utils/catalog';
import {
  DEFAULT_ELEMENT_OVERRIDE,
  type EditableTargetId,
  type ElementLayoutOverride,
} from '../utils/layoutEditor';

interface CinemaSectionProps {
  discipline: DisciplineMeta;
  projects: ProjectCase[];
  onOpenVideo: (project: ProjectCase) => void;
  onInView?: (disciplineId: string) => void;
  isModalOpen?: boolean;
  titleOverride?: ElementLayoutOverride;
  onEditTarget?: (targetId: EditableTargetId, event: MouseEvent<HTMLElement>) => void;
}

function CaseImage({
  project,
  className,
}: {
  project: ProjectCase;
  className: string;
}) {
  const [failed, setFailed] = useState(false);
  const src =
    failed && project.fallbackImage
      ? project.fallbackImage
      : project.image || project.fallbackImage || BRAND_ASSETS.mappingSpotlightPhoto;

  const isYoutubeThumb = !failed && src.includes('i.ytimg.com');

  return (
    <img
      src={src}
      alt={project.alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (!failed) setFailed(true);
      }}
      className={`${className} ${isYoutubeThumb ? 'scale-[1.2]' : ''}`}
    />
  );
}

export function CinemaSection({
  discipline,
  projects,
  onOpenVideo,
  onInView,
  isModalOpen = false,
  titleOverride = DEFAULT_ELEMENT_OVERRIDE,
  onEditTarget,
}: CinemaSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgIframeRef = useRef<HTMLIFrameElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [bgVideoPlaying, setBgVideoPlaying] = useState(false);

  const safeIndex = projects.length > 0 ? Math.min(activeIndex, projects.length - 1) : 0;
  const activeProject = projects[safeIndex];

  useEffect(() => {
    setBgVideoPlaying(false);
  }, [activeProject?.id, isInView, isModalOpen]);

  useEffect(() => {
    if (!isInView || isModalOpen) return;
    const onMessage = (event: MessageEvent) => {
      if (
        typeof event.origin !== 'string' ||
        (!event.origin.includes('youtube.com') && !event.origin.includes('youtube-nocookie.com'))
      ) {
        return;
      }
      if (event.source !== bgIframeRef.current?.contentWindow) {
        return;
      }
      try {
        const payload =
          typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (
          payload &&
          (payload.event === 'onStateChange' || payload.event === 'infoDelivery')
        ) {
          const state =
            typeof payload.info === 'number'
              ? payload.info
              : payload.info?.playerState;
          if (state === 1) {
            setBgVideoPlaying(true);
          }
        }
      } catch {
        // Ignore malformed non-JSON postMessage frames
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [isInView, isModalOpen]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.45;
        setIsInView(visible);
        if (visible && onInView) {
          onInView(discipline.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [discipline.id, onInView]);

  useEffect(() => {
    if (!isInView || isModalOpen || projects.length <= 1) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => getNextIndex(prev, projects.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => getPrevIndex(prev, projects.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isInView, isModalOpen, projects.length]);

  if (!activeProject) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => getPrevIndex(prev, projects.length));
  };

  const handleNext = () => {
    setActiveIndex((prev) => getNextIndex(prev, projects.length));
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartXRef.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const dir = detectSwipeDirection(touchStartXRef.current, endX);
    touchStartXRef.current = null;
    if (dir === 'left') handleNext();
    if (dir === 'right') handlePrev();
  };

  const activeYoutubeUrl = YOUTUBE_VIDEO_LINKS[activeProject.id] ?? '';
  const backgroundEmbedUrl =
    isInView && !isModalOpen
      ? buildYoutubeBackgroundEmbedUrl(activeYoutubeUrl, activeProject.startSeconds)
      : null;

  const handleBgIframeLoad = () => {
    bgIframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'listening' }),
      '*'
    );
  };

  return (
    <section
      ref={sectionRef}
      id={discipline.id}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative z-[1] flex h-svh min-h-[600px] w-full snap-start flex-col justify-end overflow-hidden bg-black"
    >
      {/* Capa visual de fondo limpia bajo el video */}
      <div className="absolute inset-0 overflow-hidden bg-black">
        <CaseImage
          key={`bg-${activeProject.id}`}
          project={activeProject}
          className="h-full w-full object-cover animate-slide-fade animate-slow-pan"
        />

        {backgroundEmbedUrl && (
          <iframe
            ref={bgIframeRef}
            key={`bg-yt-${activeProject.id}`}
            src={backgroundEmbedUrl}
            onLoad={handleBgIframeLoad}
            title={`Vista previa de fondo: ${activeProject.title}`}
            allow="autoplay; encrypted-media"
            tabIndex={-1}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full scale-[1.32] border-0 transition-opacity duration-700 ${
              bgVideoPlaying ? 'opacity-95' : 'opacity-0'
            }`}
          />
        )}
      </div>

      {/* Área clickeable central para abrir pantalla completa con audio */}
      <button
        type="button"
        onClick={() => onOpenVideo(activeProject)}
        aria-label={`Reproducir en pantalla completa: ${activeProject.title}`}
        className="absolute inset-0 z-0 cursor-pointer bg-transparent"
      />

      {/* Flechas laterales y Play alineados exactamente a la mitad vertical de la pantalla (top-1/2) */}
      {projects.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Anterior en ${discipline.label}`}
            className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-md transition-colors hover:border-[#FF4E1F] hover:bg-[#FF4E1F] sm:left-8 sm:h-12 sm:w-12 cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label={`Siguiente en ${discipline.label}`}
            className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-md transition-colors hover:border-[#FF4E1F] hover:bg-[#FF4E1F] sm:right-8 sm:h-12 sm:w-12 cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      {/* Botón Play animado exactamente al 50% centro de la pantalla (alineado con flechas y centro del video) */}
      <button
        type="button"
        onClick={() => onOpenVideo(activeProject)}
        aria-label={`Ver video completo de ${activeProject.title}`}
        className="group absolute left-1/2 top-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center cursor-pointer sm:h-24 sm:w-24"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-white/55 animate-ping [animation-duration:2.4s]"
        />
        <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/95 bg-black/55 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:border-[#FF4E1F] group-hover:bg-[#FF4E1F] sm:h-20 sm:w-20">
          <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
        </span>
      </button>

      {/* Bloque inferior único 100% ancho con miniaturas edge-to-edge pegadas al fondo */}
      <div className="relative z-10 w-full border-t border-white/10 bg-black/70 backdrop-blur-md">
        <div className="w-full px-6 pt-4 pb-3 sm:px-10 sm:pt-5 sm:pb-3.5">
          <h3
            onContextMenu={(e) => onEditTarget?.('cinema-title', e)}
            style={{
              transform: `translateY(${titleOverride.offsetY}px) scale(${titleOverride.scale})`,
              transformOrigin: 'left center',
            }}
            className="w-full font-display text-2xl font-bold uppercase leading-[1.03] tracking-tight text-white transition-transform duration-150 sm:text-4xl md:text-[2.85rem] lg:text-[3.3rem]"
          >
            {activeProject.title}
          </h3>

          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-display text-sm font-medium uppercase tracking-[0.12em] sm:text-base">
            <span className="text-white">{discipline.label}</span>
            <span className="text-[#FF4E1F]">Cliente: {activeProject.brand}</span>
          </p>
        </div>

        <div
          aria-label={`Casos de ${discipline.label}`}
          className="flex w-full min-w-0 items-stretch overflow-x-auto no-scrollbar bg-black"
        >
          {projects.map((project, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  if (isActive) {
                    onOpenVideo(project);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                aria-label={`${project.brand}: ${project.title}`}
                aria-pressed={isActive}
                className={`group relative h-20 min-w-[116px] flex-1 shrink-0 overflow-hidden bg-black transition-all duration-300 cursor-pointer sm:h-24 sm:min-w-[128px] ${
                  isActive
                    ? 'opacity-100 border-2 border-[#FF4E1F]'
                    : 'opacity-60 border-t border-r border-white/10 last:border-r-0 hover:opacity-95'
                }`}
              >
                <CaseImage
                  project={project}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 truncate bg-black/80 px-2 py-1 text-center font-display text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-[2px]">
                  {project.brand}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
