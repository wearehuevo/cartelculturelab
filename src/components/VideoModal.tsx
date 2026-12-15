import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { BRAND_ASSETS, type ProjectCase } from '../data/projects';
import { YOUTUBE_VIDEO_LINKS } from '../data/videoLinks';
import { buildYoutubeEmbedUrl } from '../utils/catalog';

export type ModalState =
  | { open: false }
  | { open: true; mode: 'reel' }
  | { open: true; mode: 'project'; project: ProjectCase };

interface VideoModalProps {
  state: ModalState;
  onClose: () => void;
}

export function VideoModal({ state, onClose }: VideoModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!state.open) return;
    dialogRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [state.open, onClose]);

  if (!state.open) return null;

  const activeKey = state.mode === 'reel' ? 'showreel' : state.project.id;
  const configuredYoutubeUrl = YOUTUBE_VIDEO_LINKS[activeKey] ?? '';
  const startSeconds = state.mode === 'project' ? state.project.startSeconds : undefined;
  const youtubeEmbedUrl = buildYoutubeEmbedUrl(configuredYoutubeUrl, startSeconds);

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={
        state.mode === 'project'
          ? `Video: ${state.project.title}`
          : 'Showreel Cartel Culture Lab'
      }
      className="fixed inset-0 z-50 flex items-center justify-center bg-black outline-none"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar video"
        className="fixed right-4 top-4 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-[#FF4E1F] cursor-pointer sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {youtubeEmbedUrl ? (
        <iframe
          key={youtubeEmbedUrl}
          src={youtubeEmbedUrl}
          title={
            state.mode === 'project'
              ? state.project.title
              : 'Showreel Cartel Culture Lab'
          }
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : (
        <video
          key={`reel-${activeKey}`}
          controls
          autoPlay
          loop
          playsInline
          className="h-full w-full bg-black object-contain"
        >
          <source src={BRAND_ASSETS.heroVideoMp4} type="video/mp4" />
          <source src={BRAND_ASSETS.heroVideoWebm} type="video/webm" />
        </video>
      )}
    </div>
  );
}
