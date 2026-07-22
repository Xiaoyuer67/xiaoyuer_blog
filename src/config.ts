import type { ThemeConfig } from './types'

export const themeConfig: ThemeConfig = {
  site: {
    website: 'https://xiaoyuer67.pages.dev/',
    title: 'Xiaoyuer',
    author: 'Xiaoyuer',
    description: 'Notes on software development, developer tooling, systems, and AI agents.',
    language: 'en'
  },

  general: {
    contentWidth: '36.375rem',
    centeredLayout: true,
    themeToggle: true,
    postListDottedDivider: false,
    footer: true,
    fadeAnimation: false
  },

  date: {
    dateFormat: 'DAY MONTH YYYY',
    dateSeparator: '/',
    dateOnRight: true
  },

  post: {
    readingTime: true,
    toc: true,
    imageViewer: false,
    copyCode: true,
    linkCard: false,
    katex: true
  }
}
