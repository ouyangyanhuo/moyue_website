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
    switchLangText: string;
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
    sliderAria: string;
    dragHint: string;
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
      caption: string;
      alt: string;
    }[];
    closeLightbox: string;
  };
  principles: {
    items: {
      title: string;
      sub: string;
    }[];
    docsLink: string;
  };
  download: {
    title: string;
    requirement: string;
    primaryCta: string;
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
    title: '墨阅 Moyue 安静好读的手机纸面',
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
      switchLangText: 'EN',
      switchLangHref: '/en/',
    },
    hero: {
      headline: '安静好读的手机纸面',
      formats: ['Markdown', 'EPUB', 'TXT', 'HTML', 'RSS'],
      primaryCta: '下载 Android 版',
      githubLink: 'GitHub',
    },
    comparator: {
      paperLabel: '纸模式',
      inkLabel: '墨模式',
      sliderAria: '左右拖动对比纸模式与墨模式实机画面',
      dragHint: '拖动标尺对比真机纸模式与墨模式，顶栏可切换夜间',
      scenes: [
        { id: 'reader', label: '阅读' },
        { id: 'library', label: '书库' },
        { id: 'rss', label: '订阅' },
        { id: 'settings', label: '设置' },
      ],
    },
    gallery: {
      title: '真机实拍，随外观实时切换',
      items: [
        {
          id: 'library',
          title: '本地书库',
          caption: '多级文件夹，长按整理与归档',
          alt: '墨阅本地书库真机截图',
        },
        {
          id: 'reader',
          title: '原生阅读',
          caption: '纸面排版，内联音视频与液态玻璃',
          alt: '墨阅阅读页真机截图',
        },
        {
          id: 'editor',
          title: '随手写作',
          caption: 'Markdown 实时编辑，自动保存',
          alt: '墨阅 Markdown 编辑器真机截图',
        },
        {
          id: 'rss',
          title: '离线订阅',
          caption: 'RSS 源与全文本地缓存',
          alt: '墨阅订阅页真机截图',
        },
      ],
      closeLightbox: '关闭预览',
    },
    principles: {
      items: [
        { title: '留在本地', sub: '无账号，无云端，无追踪' },
        { title: '透明联网', sub: '内置完整网络协议清单' },
        { title: '原生核心', sub: 'C++ 流式文档包与分块解析' },
        { title: 'AGPL-3.0', sub: '客户端与核心源码全部公开' },
      ],
      docsLink: '查看 .moyue v2 文档包规范与 C++ 核心文档',
    },
    download: {
      title: '下载墨阅',
      requirement: 'Android 7.0 及以上',
      primaryCta: '下载 arm64-v8a 安装包',
      moreSummary: '其他设备架构与 SHA256 校验',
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
    title: 'Moyue Quiet paper, right in your hand',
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
      switchLangText: '中文',
      switchLangHref: '/',
    },
    hero: {
      headline: 'Quiet paper, right in your hand.',
      formats: ['Markdown', 'EPUB', 'TXT', 'HTML', 'RSS'],
      primaryCta: 'Download for Android',
      githubLink: 'GitHub',
    },
    comparator: {
      paperLabel: 'Paper',
      inkLabel: 'Ink',
      sliderAria: 'Drag horizontally to compare real Paper Mode and Ink Mode screenshots',
      dragHint: 'Drag across real device captures, toggle Night in the top bar',
      scenes: [
        { id: 'reader', label: 'Reader' },
        { id: 'library', label: 'Library' },
        { id: 'rss', label: 'Feeds' },
        { id: 'settings', label: 'Settings' },
      ],
    },
    gallery: {
      title: 'Real device screens, synced to your theme',
      items: [
        {
          id: 'library',
          title: 'Local Library',
          caption: 'Nested folders and .moyue packages',
          alt: 'Moyue Local Library device screenshot',
        },
        {
          id: 'reader',
          title: 'Native Reader',
          caption: 'Paper type, inline media, Liquid Glass',
          alt: 'Moyue Reader device screenshot',
        },
        {
          id: 'editor',
          title: 'Markdown Editor',
          caption: 'Live and source modes with auto-save',
          alt: 'Moyue Markdown Editor device screenshot',
        },
        {
          id: 'rss',
          title: 'Offline Feeds',
          caption: 'HTTPS RSS and full-text caching',
          alt: 'Moyue RSS Feeds device screenshot',
        },
      ],
      closeLightbox: 'Close preview',
    },
    principles: {
      items: [
        { title: 'Local First', sub: 'No account, no cloud, no tracking' },
        { title: 'Transparent', sub: 'Built-in Network Policy page' },
        { title: 'Native Core', sub: 'C++ streaming archives & parsing' },
        { title: 'AGPL-3.0', sub: 'Fully open source on GitHub' },
      ],
      docsLink: 'Read the .moyue v2 spec and C++ core documentation',
    },
    download: {
      title: 'Get Moyue',
      requirement: 'Android 7.0 or higher',
      primaryCta: 'Download arm64-v8a APK',
      moreSummary: 'Other architectures & SHA256 checksums',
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
