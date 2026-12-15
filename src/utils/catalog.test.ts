import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BRAND_ASSETS, DISCIPLINES, PROJECTS } from '../data/projects.ts';
import { TEAM_CONTACTS, YOUTUBE_VIDEO_LINKS } from '../data/videoLinks.ts';
import {
  buildYoutubeBackgroundEmbedUrl,
  buildYoutubeEmbedUrl,
  buildYoutubeThumbnailUrl,
  detectSwipeDirection,
  formatSlideCounter,
  getNextIndex,
  getPrevIndex,
  getProjectsByDiscipline,
  parseYoutubeVideoId,
} from './catalog.ts';
import {
  clampOffsetY,
  clampScale,
  parseStoredLayoutOverrides,
  serializeLayoutOverrides,
} from './layoutEditor.ts';

test('all local brand assets, project images, and fallback images exist in /public', () => {
  const publicRoot = path.resolve(process.cwd(), 'public');
  const localPaths = [
    BRAND_ASSETS.heroVideoMp4,
    BRAND_ASSETS.heroVideoWebm,
    BRAND_ASSETS.logoFullLockup,
    BRAND_ASSETS.logoMonogramWhite,
    BRAND_ASSETS.logoMonogramOrange,
    BRAND_ASSETS.logoMonogramCream,
    BRAND_ASSETS.logoMonogramNavy,
    BRAND_ASSETS.logoMonogramOrangeBox,
    BRAND_ASSETS.mappingSpotlightPhoto,
    BRAND_ASSETS.sprayProcessPhoto,
    BRAND_ASSETS.contentTextureBg,
    BRAND_ASSETS.desktopParallaxBg,
    BRAND_ASSETS.verReelButton,
    ...PROJECTS.flatMap((p) => {
      const paths: string[] = [];
      if (p.image.startsWith('/')) paths.push(p.image);
      if (p.fallbackImage?.startsWith('/')) paths.push(p.fallbackImage);
      return paths;
    }),
  ];

  for (const relPath of localPaths) {
    const resolved = path.join(publicRoot, relPath.replace(/^\//, ''));
    assert.equal(fs.existsSync(resolved), true, `Missing asset on disk: ${relPath}`);
  }
});

test('catalog matches exact updated distribution and every item has a valid YouTube link', () => {
  assert.equal(DISCIPLINES.length, 6);
  assert.equal(getProjectsByDiscipline(PROJECTS, 'murales-artisticos').length, 5);
  assert.equal(getProjectsByDiscipline(PROJECTS, 'mural-mapping').length, 3);
  assert.equal(getProjectsByDiscipline(PROJECTS, 'pantallas-led').length, 4);
  assert.equal(getProjectsByDiscipline(PROJECTS, 'proyecciones-gran-formato').length, 3);
  assert.equal(getProjectsByDiscipline(PROJECTS, 'murales-interactivos').length, 3);
  assert.equal(getProjectsByDiscipline(PROJECTS, 'experiencias-btl').length, 11);
  assert.equal(PROJECTS.length, 29);

  assert.ok(parseYoutubeVideoId(YOUTUBE_VIDEO_LINKS.showreel), 'showreel must have a valid YouTube ID');

  for (const project of PROJECTS) {
    const url = YOUTUBE_VIDEO_LINKS[project.id];
    assert.ok(url, `Project ${project.id} must have a URL in YOUTUBE_VIDEO_LINKS`);
    assert.ok(
      parseYoutubeVideoId(url),
      `Project ${project.id} URL (${url}) must yield a valid 11-char YouTube ID`
    );
  }
});

test('team contacts match updated names, emails, and phones', () => {
  assert.equal(TEAM_CONTACTS.length, 2);
  assert.equal(TEAM_CONTACTS[0].email, 'andresm@cartelurbano.com');
  assert.equal(TEAM_CONTACTS[0].phone, '+57 316 7431805');
  assert.equal(TEAM_CONTACTS[1].name, 'DAVID ROA');
  assert.equal(TEAM_CONTACTS[1].email, 'davidr@cartelurbano.com');
  assert.equal(TEAM_CONTACTS[1].phone, '+57 318 3728574');
});

test('circular carousel indices wrap seamlessly and format counters properly', () => {
  assert.equal(getNextIndex(0, 6), 1);
  assert.equal(getNextIndex(5, 6), 0);
  assert.equal(getPrevIndex(0, 11), 10);
  assert.equal(getPrevIndex(2, 4), 1);
  assert.equal(formatSlideCounter(0, 6), '01 / 06');
  assert.equal(formatSlideCounter(10, 11), '11 / 11');
});

test('YouTube URL builders use nocookie minimal chrome embeds and thumbnails', () => {
  assert.equal(parseYoutubeVideoId('H_EeueA-XD4'), 'H_EeueA-XD4');
  assert.equal(
    buildYoutubeEmbedUrl('https://www.youtube.com/watch?v=H_EeueA-XD4'),
    'https://www.youtube-nocookie.com/embed/H_EeueA-XD4?autoplay=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&enablejsapi=1'
  );
  assert.equal(getProjectsByDiscipline(PROJECTS, 'experiencias-btl')[0]?.id, 'ecopetrol-experiencia');
  assert.equal(PROJECTS.find((p) => p.id === 'hendricks-jardines')?.startSeconds, 15);
  assert.equal(
    buildYoutubeEmbedUrl('https://www.youtube.com/watch?v=H_EeueA-XD4', 15),
    'https://www.youtube-nocookie.com/embed/H_EeueA-XD4?autoplay=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&enablejsapi=1&start=15'
  );
  assert.equal(
    buildYoutubeBackgroundEmbedUrl('https://www.youtube.com/watch?v=6u_eB0C2lm4'),
    'https://www.youtube-nocookie.com/embed/6u_eB0C2lm4?autoplay=1&mute=1&controls=0&loop=1&playlist=6u_eB0C2lm4&start=10&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&enablejsapi=1'
  );
  assert.equal(
    buildYoutubeBackgroundEmbedUrl('https://www.youtube.com/watch?v=6u_eB0C2lm4', 15),
    'https://www.youtube-nocookie.com/embed/6u_eB0C2lm4?autoplay=1&mute=1&controls=0&loop=1&playlist=6u_eB0C2lm4&start=15&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&enablejsapi=1'
  );
  assert.equal(
    buildYoutubeThumbnailUrl('https://www.youtube.com/watch?v=qIaotOvlaFY'),
    'https://i.ytimg.com/vi/qIaotOvlaFY/hqdefault.jpg'
  );
  assert.equal(buildYoutubeBackgroundEmbedUrl(''), null);
});

test('detectSwipeDirection recognizes left/right gestures beyond threshold', () => {
  assert.equal(detectSwipeDirection(200, 120), 'left');
  assert.equal(detectSwipeDirection(100, 180), 'right');
  assert.equal(detectSwipeDirection(100, 120), null);
});

test('layout editor clamps scale/offset values and round-trips stored JSON safely', () => {
  assert.equal(clampScale(3), 2.5);
  assert.equal(clampScale(0.1), 0.5);
  assert.equal(clampOffsetY(500), 140);
  assert.equal(clampOffsetY(-500), -140);

  const encoded = serializeLayoutOverrides({
    'hero-logo': { scale: 1.25, offsetY: -24 },
    'hero-title': { scale: 0.9, offsetY: 16 },
  });
  const decoded = parseStoredLayoutOverrides(encoded);
  assert.deepEqual(decoded['hero-logo'], { scale: 1.25, offsetY: -24 });
  assert.deepEqual(decoded['hero-title'], { scale: 0.9, offsetY: 16 });
  assert.deepEqual(parseStoredLayoutOverrides('not-valid-json'), {});
});
