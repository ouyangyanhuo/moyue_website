export interface ReleaseAssetInfo {
  abi: 'arm64-v8a' | 'universal' | 'armeabi-v7a' | 'x86_64' | 'checksums';
  name: string;
  sizeBytes: number;
  sizeLabel: string;
  downloadUrl: string;
}

export interface ReleaseInfo {
  version: string;
  tagName: string;
  publishedAt: string;
  releaseUrl: string;
  allReleasesUrl: string;
  assets: {
    arm64: ReleaseAssetInfo;
    universal: ReleaseAssetInfo;
    armv7: ReleaseAssetInfo;
    x86_64: ReleaseAssetInfo;
    checksums: ReleaseAssetInfo;
  };
}

export const GITHUB_REPO = 'ouyangyanhuo/moyue';
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;
export const GITHUB_RELEASES_API = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatReleaseDate(iso: string, locale: 'zh-cn' | 'en'): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  if (locale === 'zh-cn') {
    return `${date.getUTCFullYear()}年${date.getUTCMonth() + 1}月${date.getUTCDate()}日`;
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

const FALLBACK_TAG = 'v1.2.0';
const FALLBACK_VERSION = '1.2.0';
const FALLBACK_BASE = `${GITHUB_URL}/releases/download/${FALLBACK_TAG}`;

export const FALLBACK_RELEASE: ReleaseInfo = {
  version: FALLBACK_VERSION,
  tagName: FALLBACK_TAG,
  publishedAt: '2026-12-28T11:36:14Z',
  releaseUrl: `${GITHUB_URL}/releases/tag/${FALLBACK_TAG}`,
  allReleasesUrl: `${GITHUB_URL}/releases`,
  assets: {
    arm64: {
      abi: 'arm64-v8a',
      name: `moyue-application-${FALLBACK_VERSION}-arm64-v8a.apk`,
      sizeBytes: 31472521,
      sizeLabel: formatBytes(31472521),
      downloadUrl: `${FALLBACK_BASE}/moyue-application-${FALLBACK_VERSION}-arm64-v8a.apk`,
    },
    universal: {
      abi: 'universal',
      name: `moyue-application-${FALLBACK_VERSION}-universal.apk`,
      sizeBytes: 86972490,
      sizeLabel: formatBytes(86972490),
      downloadUrl: `${FALLBACK_BASE}/moyue-application-${FALLBACK_VERSION}-universal.apk`,
    },
    armv7: {
      abi: 'armeabi-v7a',
      name: `moyue-application-${FALLBACK_VERSION}-armeabi-v7a.apk`,
      sizeBytes: 29943575,
      sizeLabel: formatBytes(29943575),
      downloadUrl: `${FALLBACK_BASE}/moyue-application-${FALLBACK_VERSION}-armeabi-v7a.apk`,
    },
    x86_64: {
      abi: 'x86_64',
      name: `moyue-application-${FALLBACK_VERSION}-x86_64.apk`,
      sizeBytes: 33117510,
      sizeLabel: formatBytes(33117510),
      downloadUrl: `${FALLBACK_BASE}/moyue-application-${FALLBACK_VERSION}-x86_64.apk`,
    },
    checksums: {
      abi: 'checksums',
      name: 'SHA256SUMS.txt',
      sizeBytes: 415,
      sizeLabel: formatBytes(415),
      downloadUrl: `${FALLBACK_BASE}/SHA256SUMS.txt`,
    },
  },
};

interface GitHubApiAsset {
  name?: string;
  size?: number;
  browser_download_url?: string;
}

interface GitHubApiRelease {
  tag_name?: string;
  published_at?: string;
  html_url?: string;
  assets?: GitHubApiAsset[];
}

function pickAsset(
  assets: GitHubApiAsset[],
  suffix: string,
  abi: ReleaseAssetInfo['abi'],
  fallback: ReleaseAssetInfo
): ReleaseAssetInfo {
  const matched = assets.find((item) =>
    typeof item.name === 'string' && item.name.toLowerCase().endsWith(suffix.toLowerCase())
  );
  if (!matched || !matched.name || !matched.browser_download_url) {
    return fallback;
  }
  const sizeBytes = typeof matched.size === 'number' ? matched.size : 0;
  return {
    abi,
    name: matched.name,
    sizeBytes,
    sizeLabel: formatBytes(sizeBytes),
    downloadUrl: matched.browser_download_url,
  };
}

let cachedRelease: Promise<ReleaseInfo> | null = null;

export function getLatestRelease(): Promise<ReleaseInfo> {
  if (cachedRelease) return cachedRelease;

  cachedRelease = (async () => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const response = await fetch(GITHUB_RELEASES_API, {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'moyue-website-builder',
        },
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!response.ok) return FALLBACK_RELEASE;
      const data = (await response.json()) as GitHubApiRelease;
      const tagName = data.tag_name || FALLBACK_RELEASE.tagName;
      const version = tagName.replace(/^v/i, '');
      const assets = Array.isArray(data.assets) ? data.assets : [];

      return {
        version,
        tagName,
        publishedAt: data.published_at || FALLBACK_RELEASE.publishedAt,
        releaseUrl: data.html_url || `${GITHUB_URL}/releases/tag/${tagName}`,
        allReleasesUrl: `${GITHUB_URL}/releases`,
        assets: {
          arm64: pickAsset(assets, 'arm64-v8a.apk', 'arm64-v8a', FALLBACK_RELEASE.assets.arm64),
          universal: pickAsset(assets, 'universal.apk', 'universal', FALLBACK_RELEASE.assets.universal),
          armv7: pickAsset(assets, 'armeabi-v7a.apk', 'armeabi-v7a', FALLBACK_RELEASE.assets.armeabi-v7a),
          x86_64: pickAsset(assets, 'x86_64.apk', 'x86_64', FALLBACK_RELEASE.assets.x86_64),
          checksums: pickAsset(assets, 'SHA256SUMS.txt', 'checksums', FALLBACK_RELEASE.assets.checksums),
        },
      };
    } catch {
      return FALLBACK_RELEASE;
    }
  })();

  return cachedRelease;
}
