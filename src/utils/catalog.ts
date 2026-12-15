import type { DisciplineId, PillarId, ProjectCase } from '../data/projects.ts';

export function getProjectsByDiscipline(
  projects: ProjectCase[],
  disciplineId: DisciplineId | 'all',
  pillar?: PillarId
): ProjectCase[] {
  let scoped = projects;
  if (pillar) {
    scoped = scoped.filter((project) => project.pillar === pillar);
  }
  if (disciplineId === 'all') {
    return scoped;
  }
  return scoped.filter((project) => project.disciplineId === disciplineId);
}

export function getNextIndex(currentIndex: number, length: number): number {
  if (length <= 0) return 0;
  return (currentIndex + 1) % length;
}

export function getPrevIndex(currentIndex: number, length: number): number {
  if (length <= 0) return 0;
  return (currentIndex - 1 + length) % length;
}

export function formatSlideCounter(index: number, total: number): string {
  if (total <= 0) return '00 / 00';
  const safeIndex = Math.max(0, Math.min(index, total - 1));
  const currentStr = String(safeIndex + 1).padStart(2, '0');
  const totalStr = String(total).padStart(2, '0');
  return `${currentStr} / ${totalStr}`;
}

export function parseYoutubeVideoId(input?: string): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host.endsWith('youtube.com')) {
      const vParam = url.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) {
        return vParam;
      }
      const parts = url.pathname.split('/').filter(Boolean);
      const embedIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live');
      if (embedIdx >= 0 && parts[embedIdx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[embedIdx + 1])) {
        return parts[embedIdx + 1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function buildYoutubeEmbedUrl(input?: string, startSeconds?: number): string | null {
  const videoId = parseYoutubeVideoId(input);
  if (!videoId) return null;
  const startParam =
    typeof startSeconds === 'number' && startSeconds > 0
      ? `&start=${Math.floor(startSeconds)}`
      : '';
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&enablejsapi=1${startParam}`;
}

export function buildYoutubeBackgroundEmbedUrl(
  input?: string,
  startSeconds = 10
): string | null {
  const videoId = parseYoutubeVideoId(input);
  if (!videoId) return null;
  const safeStart = Math.max(0, Math.floor(startSeconds));
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&start=${safeStart}&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&enablejsapi=1`;
}

export function buildYoutubeThumbnailUrl(
  input?: string,
  quality: 'hqdefault' | 'mqdefault' | 'sddefault' | 'maxresdefault' = 'hqdefault'
): string | null {
  const videoId = parseYoutubeVideoId(input);
  if (!videoId) return null;
  return `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
}

export function detectSwipeDirection(
  startX: number,
  endX: number,
  threshold = 42
): 'left' | 'right' | null {
  const delta = endX - startX;
  if (Math.abs(delta) < threshold) return null;
  return delta < 0 ? 'left' : 'right';
}
