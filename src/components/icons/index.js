/**
 * 内联 SVG 图标集合。
 * 线性图标来源：Iconoir (https://iconoir.com)，MIT License。
 * 品牌标志来源：Simple Icons (https://simpleicons.org)，CC0 1.0 License。
 * 线性图标统一 24 网格、stroke="currentColor"、stroke-width="1.5"、圆角端点；品牌标志为填充路径。
 */
export const ICON_NAMES = [
  'arrow-right',
  'arrow-left',
  'arrow-up-right',
  'download',
  'mail',
  'github',
  'link',
  'chevron-down',
  'menu',
  'close',
]

export const FALLBACK_ICON = 'link'

export const icons = {
  'arrow-right': {
    filled: false,
    body: '<path d="M3 12h18M15 6l6 6-6 6"/>',
  },
  'arrow-left': {
    filled: false,
    body: '<path d="M21 12H3M9 6l-6 6 6 6"/>',
  },
  'arrow-up-right': {
    filled: false,
    body: '<path d="M7 17L17 7M7 7h10v10"/>',
  },
  download: {
    filled: false,
    body: '<path d="M6 20h12M12 4v12M7 11l5 5 5-5"/>',
  },
  mail: {
    filled: false,
    body: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  },
  github: {
    filled: true,
    body: '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
  },
  link: {
    filled: false,
    body: '<path d="M10 13a5 5 0 0 0 7.07 0l2-2a5 5 0 0 0-7.07-7.07l-1 1"/><path d="M14 11a5 5 0 0 0-7.07 0l-2 2a5 5 0 0 0 7.07 7.07l1-1"/>',
  },
  'chevron-down': {
    filled: false,
    body: '<path d="M6 9l6 6 6-6"/>',
  },
  menu: {
    filled: false,
    body: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  },
  close: {
    filled: false,
    body: '<path d="M6 6l12 12M18 6L6 18"/>',
  },
}
