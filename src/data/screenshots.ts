export interface FourStateShot {
  paperLight: string;
  paperDark: string;
  inkLight: string;
  inkDark: string;
}

export const REAL_SHOTS = {
  reader: {
    paperLight: '/assets/screenshots/reader-paper-light.webp',
    paperDark: '/assets/screenshots/reader-paper-dark.webp',
    inkLight: '/assets/screenshots/reader-ink-light.webp',
    inkDark: '/assets/screenshots/reader-ink-dark.webp',
  },
  library: {
    paperLight: '/assets/screenshots/library-paper-light.webp',
    paperDark: '/assets/screenshots/library-paper-dark.webp',
    inkLight: '/assets/screenshots/library-ink-light.webp',
    inkDark: '/assets/screenshots/library-ink-dark.webp',
  },
  rss: {
    paperLight: '/assets/screenshots/rss-paper-light.webp',
    paperDark: '/assets/screenshots/rss-paper-dark.webp',
    inkLight: '/assets/screenshots/rss-ink-light.webp',
    inkDark: '/assets/screenshots/rss-ink-dark.webp',
  },
  settings: {
    paperLight: '/assets/screenshots/settings-paper-light.webp',
    paperDark: '/assets/screenshots/settings-paper-dark.webp',
    inkLight: '/assets/screenshots/settings-ink-light.webp',
    inkDark: '/assets/screenshots/settings-ink-dark.webp',
  },
  editor: {
    paperLight: '/assets/screenshots/editor-paper-light.webp',
    paperDark: '/assets/screenshots/editor-paper-light.webp',
    inkLight: '/assets/screenshots/editor-paper-light.webp',
    inkDark: '/assets/screenshots/editor-paper-light.webp',
  },
} satisfies Record<string, FourStateShot>;
