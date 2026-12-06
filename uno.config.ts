import type { TypographyOptions } from '@unocss/preset-typography'
import { defineConfig, presetMini, presetTypography, type Rule } from 'unocss'

import { integ } from './src/site.config.ts'

const typographyCustom = integ.typography || {}

const fg = 'hsl(var(--foreground) / var(--un-text-opacity, 1))'
const fgMuted = 'hsl(var(--muted-foreground) / var(--un-text-opacity, 1))'
const fgBold = 'hsl(var(--bold) / var(--un-text-opacity, 1))'
const bgMuted = 'hsl(var(--muted) / var(--un-bg-opacity, 1))'
const radius = 'var(--radius)'

const typographyConfig: TypographyOptions = {
  colorScheme: {
    body: fg,
    headings: fg,
    // "lead": [600, 400],
    links: fg,
    bold: fgBold,
    counters: 'hsl(var(--muted-foreground) / 0.6)',
    bullets: 'hsl(var(--muted-foreground) / 0.4)',
    quotes: fgMuted,
    // 'quote-borders': [200, 700],
    // captions: [500, 400],
    kbd: fg,
    // 'kbd-shadows': [900, "white"],
    code: fg,
    'pre-code': fgMuted
    // 'pre-bg': [800, 'rgb(0 0 0 / 50%)'],
  },
  cssExtend: {
    // Title
    'h1,h2,h3,h4': { 'font-weight': '600' },
    'h1 strong,h2 strong,h3 strong,h4 strong': { 'font-weight': 'inherit' },
    'h2,h3,h4,h5,h6': {
      'scroll-margin-top': '4rem'
    },
    // 只针对 rehypeAutolinkHeadings 追加的 `.anchor` 锚点（# 链接）做"默认隐藏 / 悬停显示"，
    // 不要再用 `h*>a` 这种宽泛选择器，否则 Markdown 标题里写的链接（例如 paper-digest 每条
    // `### 1. [标题](url)`）会被一并设为 opacity:0，导致标题文字看起来直接消失。
    'h1>a.anchor,h2>a.anchor,h3>a.anchor,h4>a.anchor,h5>a.anchor,h6>a.anchor': {
      'margin-inline-start': '0.75rem',
      color: fgMuted,
      transition: 'opacity 0.2s ease',
      opacity: '0',
      'user-select': 'none'
    },
    'h1>a.anchor:focus,h2>a.anchor:focus,h3>a.anchor:focus,h4>a.anchor:focus,h5>a.anchor:focus,h6>a.anchor:focus':
      {
        opacity: 1
      },
    'h1:hover>a.anchor,h2:hover>a.anchor,h3:hover>a.anchor,h4:hover>a.anchor,h5:hover>a.anchor,h6:hover>a.anchor':
      {
        opacity: 1
      },
    'h1:target>a.anchor,h2:target>a.anchor,h3:target>a.anchor,h4:target>a.anchor,h5:target>a.anchor,h6:target>a.anchor':
      {
        opacity: 1
      },
    // Links
    a: {
      'word-wrap': 'break-word',
      'word-break': 'break-word',
      'overflow-wrap': 'anywhere'
    },
    // Inline code
    ':not(pre) > code': {
      'white-space': 'pre-wrap',
      'word-break': 'break-all'
    },
    ...(typographyCustom.inlineCodeBlockStyle === 'modern' && {
      ':not(pre) > code': {
        padding: '0.3em 0.5em',
        'border-radius': radius,
        'background-color': bgMuted
      },
      ':not(pre)>code::before': {
        content: 'none'
      },
      ':not(pre)>code::after': {
        content: 'none'
      }
    }),
    // Blockquote
    blockquote: {
      position: 'relative',
      overflow: 'hidden',
      'border-width': '0',
      'border-radius': `calc(1.5 * ${radius})`,
      'padding-inline': '1.6rem',
      'background-color': 'hsl(var(--card) / 0.7)',
      ...(typographyCustom.blockquoteStyle === 'normal' && { 'font-style': 'normal' })
    },
    'blockquote::after': {
      color: fgMuted,
      position: 'absolute',
      content: '"”"',
      top: '2.6rem',
      right: '-1.4rem',
      'font-size': '10rem',
      'font-family':
        '"Trebuchet MS", "Lucida Sans Unicode", "Lucida Grande", "Lucida Sans", Arial, sans-serif',
      transform: 'rotate(-15deg)',
      opacity: '0.1'
    },
    // Table
    table: { display: 'block', 'font-size': '.875em' },
    'table tr': { 'border-width': '0' },
    'thead th': { 'font-weight': '500', color: fg },
    'td, th': { border: '0', 'text-align': 'start', padding: '0.57em' },
    'thead th:first-child,thead th:first-child,tbody td:first-child,tfoot td:first-child': {
      'padding-inline-start': '0'
    },
    // List
    'ol, ul': { 'padding-inline-start': '1.625em' },
    'ol>li, ul>li': { 'padding-inline-start': '.375em' },
    li: { 'margin-top': '.5em', 'margin-bottom': '.5em' },
    // Others
    hr: { border: '0', 'margin-block': '2.25rem' },
    img: { 'border-radius': radius, margin: '0 auto' },
    kbd: {
      border: '0',
      'background-color': bgMuted,
      'box-shadow': 'none'
    },
    'sup>a': { 'scroll-margin-top': '4rem' }
  }
}

const themeColors = {
  // Primary
  primary: 'hsl(var(--primary) / <alpha-value>)',
  // Foreground & background
  foreground: 'hsl(var(--foreground) / <alpha-value>)',
  background: 'hsl(var(--background) / <alpha-value>)',
  muted: {
    DEFAULT: 'hsl(var(--muted) / <alpha-value>)',
    foreground: 'hsl(var(--muted-foreground) / <alpha-value>)'
  },
  card: 'hsl(var(--card) / <alpha-value>)',
  recessed: 'hsl(var(--recessed) / <alpha-value>)',

  // Basic
  border: 'hsl(var(--border) / <alpha-value>)',
  input: 'hsl(var(--input) / <alpha-value>)',
  ring: 'hsl(var(--ring) / <alpha-value>)'
}

const rules: Rule<object>[] = [
  // Fix unocss presetMini
  [
    'sr-only',
    {
      position: 'absolute',
      width: '1px',
      height: '1px',
      padding: '0',
      margin: '-1px',
      overflow: 'hidden',
      clip: 'rect(0,0,0,0)',
      'white-space': 'nowrap',
      'border-width': '0'
    }
  ],
  ['object-cover', { 'object-fit': 'cover' }],
  ['bg-cover', { 'background-size': 'cover' }],
  [
    /^line-clamp-(\d+)$/,
    ([, d]) => ({
      overflow: 'hidden',
      display: '-webkit-box',
      '-webkit-box-orient': 'vertical',
      '-webkit-line-clamp': d
    })
  ]
]

export default defineConfig({
  presets: [
    presetMini(), // required
    presetTypography(typographyConfig)
  ],
  rules,
  theme: {
    colors: themeColors,
    fontFamily: { sans: 'var(--font-site-sans)' },
    fontWeight: { bold: '600' }
  },
  // https://unocss.dev/guide/extracting#limitations
  safelist: [
    // TOC
    'rounded-t-2xl',
    'rounded-b-2xl',
    // Typography
    'text-base',
    'prose'
  ]
})
