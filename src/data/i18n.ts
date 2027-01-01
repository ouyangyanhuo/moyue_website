export type Locale = 'zh-cn' | 'en';

export interface SiteCopy {
  langAttr: string;
  title: string;
  description: string;
  brandName: string;
  skipToContent: string;
  nav: {
    modePaper: string;
    modeInk: string;
    modeLabel: string;
    schemeLabel: string;
    download: string;
    switchLangLabel: string;
    switchLangHref: string;
  };
  hero: {
    headline: string;
    formats: string[];
    primaryCta: string;
    githubLink: string;
  };
  comparator: {
    paperLabel: string;
    inkLabel: string;
    sceneLabel: string;
    sliderAria: string;
    scenes: {
      id: 'reader' | 'library' | 'rss' | 'settings';
      label: string;
    }[];
  };
  gallery: {
    title: string;
    items: {
      id: 'library' | 'reader' | 'editor' | 'rss';
      title: string;
      alt: string;
    }[];
    previous: string;
    next: string;
    closeLightbox: string;
  };
  download: {
    title: string;
    requirement: string;
    primaryCta: string;
    stalled: string;
    openRelease: string;
    moreSummary: string;
    builds: {
      key: 'universal' | 'armv7' | 'x86_64';
      label: string;
      note: string;
    }[];
    checksums: string;
    allReleases: string;
  };
  footer: {
    license: string;
    author: string;
    repo: string;
    releases: string;
    issues: string;
    docs: string;
  };
}

export const COPY: Record<Locale, SiteCopy> = {
  'zh-cn': {
    langAttr: 'zh-CN',
    title: '墨阅 Moyue｜本地阅读与写作',
    description:
      '在手机上阅读 Markdown、EPUB、TXT、HTML 与 RSS，也随手写几段。真实纸纹、液态玻璃与 16 阶墨模式，本地存储，开源透明。',
    brandName: '墨阅',
    skipToContent: '跳到正文',
    nav: {
      modePaper: '纸',
      modeInk: '墨',
      modeLabel: '切换纸模式与墨模式',
      schemeLabel: '切换浅色与夜间模式',
      download: '下载',
      switchLangLabel: 'Switch to English',
      switchLangHref: '/en/',
    },
    hero: {
      headline: '本地阅读，随手写作。',
      formats: ['Markdown', 'EPUB', 'TXT', 'HTML', 'RSS'],
      primaryCta: '下载 Android 版',
      githubLink: 'GitHub',
    },
    comparator: {
      paperLabel: '纸模式',
      inkLabel: '墨模式',
      sceneLabel: '切换预览场景',
      sliderAria: '左右拖动对比纸模式与墨模式实机画面',
      scenes: [
        { id: 'library', label: '书库' },
        { id: 'reader', label: '阅读' },
        { id: 'rss', label: '订阅' },
        { id: 'settings', label: '设置' },
      ],
    },
    gallery: {
      title: '功能一览',
      items: [
        {
          id: 'library',
          title: '本地书库',
          alt: '墨阅本地书库真机截图',
        },
        {
          id: 'reader',
          title: '原生阅读',
          alt: '墨阅阅读页真机截图',
        },
        {
          id: 'editor',
          title: '随手写作',
          alt: '墨阅 Markdown 编辑器真机截图',
        },
        {
          id: 'rss',
          title: '离线订阅',
          alt: '墨阅订阅页真机截图',
        },
      ],
      previous: '上一张',
      next: '下一张',
      closeLightbox: '关闭预览',
    },
    download: {
      title: '下载墨阅',
      requirement: 'Android 7.0+',
      primaryCta: 'arm64-v8a APK',
      stalled: '下载迟迟没开始？',
      openRelease: '前往 GitHub Releases',
      moreSummary: '其他架构与校验文件',
      builds: [
        { key: 'universal', label: 'universal', note: '通用包，包含全部架构' },
        { key: 'armv7', label: 'armeabi-v7a', note: '32 位 ARM 旧设备' },
        { key: 'x86_64', label: 'x86_64', note: '模拟器或 x86 平板' },
      ],
      checksums: 'SHA256SUMS.txt',
      allReleases: 'GitHub Releases',
    },
    footer: {
      license: 'GNU AGPL-3.0-only',
      author: 'Magneto',
      repo: 'GitHub',
      releases: '版本发布',
      issues: '反馈问题',
      docs: '文档规范',
    },
  },
  en: {
    langAttr: 'en',
    title: 'Moyue — Reading and writing on Android',
    description:
      'Read Markdown, EPUB, TXT, HTML, and RSS on Android, and jot down notes locally. Authentic paper textures, Liquid Glass, and 16-level Ink Mode.',
    brandName: 'Moyue',
    skipToContent: 'Skip to content',
    nav: {
      modePaper: 'Paper',
      modeInk: 'Ink',
      modeLabel: 'Switch between Paper Mode and Ink Mode',
      schemeLabel: 'Switch between Light and Night themes',
      download: 'Download',
      switchLangLabel: '切换到简体中文',
      switchLangHref: '/',
    },
    hero: {
      headline: 'Read and write offline.',
      formats: ['Markdown', 'EPUB', 'TXT', 'HTML', 'RSS'],
      primaryCta: 'Download for Android',
      githubLink: 'GitHub',
    },
    comparator: {
      paperLabel: 'Paper',
      inkLabel: 'Ink',
      sceneLabel: 'Preview screen',
      sliderAria: 'Drag horizontally to compare real Paper Mode and Ink Mode screenshots',
      scenes: [
        { id: 'library', label: 'Library' },
        { id: 'reader', label: 'Reader' },
        { id: 'rss', label: 'Feeds' },
        { id: 'settings', label: 'Settings' },
      ],
    },
    gallery: {
      title: 'Inside Moyue',
      items: [
        {
          id: 'library',
          title: 'Local Library',
          alt: 'Moyue Local Library device screenshot',
        },
        {
          id: 'reader',
          title: 'Native Reader',
          alt: 'Moyue Reader device screenshot',
        },
        {
          id: 'editor',
          title: 'Markdown Editor',
          alt: 'Moyue Markdown Editor device screenshot',
        },
        {
          id: 'rss',
          title: 'Offline Feeds',
          alt: 'Moyue RSS Feeds device screenshot',
        },
      ],
      previous: 'Previous screenshot',
      next: 'Next screenshot',
      closeLightbox: 'Close preview',
    },
    download: {
      title: 'Get Moyue',
      requirement: 'Android 7.0+',
      primaryCta: 'arm64-v8a APK',
      stalled: 'Download not starting?',
      openRelease: 'Try GitHub Releases',
      moreSummary: 'Other builds and checksums',
      builds: [
        { key: 'universal', label: 'universal', note: 'All ABIs included' },
        { key: 'armv7', label: 'armeabi-v7a', note: 'Older 32-bit ARM phones' },
        { key: 'x86_64', label: 'x86_64', note: 'Emulators or x86 tablets' },
      ],
      checksums: 'SHA256SUMS.txt',
      allReleases: 'GitHub Releases',
    },
    footer: {
      license: 'GNU AGPL-3.0-only',
      author: 'Magneto',
      repo: 'GitHub',
      releases: 'Releases',
      issues: 'Issues',
      docs: 'Format Spec',
    },
  },
};
