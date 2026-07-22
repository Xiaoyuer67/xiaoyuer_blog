/**
 * Create a new post with frontmatter.
 * Usage: pnpm new <title>
 * Prefix the title with _ to create a draft.
 */

import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import process from 'node:process'

const titleArgs = process.argv.slice(2)
const rawTitle = titleArgs.length > 0 ? titleArgs.join(' ') : '新文章'
const isDraft = rawTitle.startsWith('_')
const displayTitle = (isDraft ? rawTitle.slice(1) : rawTitle).trim() || '新文章'
const now = new Date()
const date = now.toISOString().split('T')[0]

const asciiSlug = displayTitle
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, '')
  .trim()
  .replace(/\s+/g, '-')
  .replace(/-+/g, '-')

const fallbackSlug = `post-${date.replaceAll('-', '')}-${now.toTimeString().slice(0, 8).replaceAll(':', '')}`
const fileName = `${isDraft ? '_' : ''}${asciiSlug || fallbackSlug}.md`
const fullPath = join('src/content/posts', fileName)

if (existsSync(fullPath)) {
  console.error(`File already exists: ${fullPath}`)
  process.exit(1)
}

mkdirSync(dirname(fullPath), { recursive: true })

const content = `---
title: ${JSON.stringify(displayTitle)}
description: "请补充文章摘要。"
pubDate: ${date}
tags: []
draft: ${isDraft}
---

`

try {
  writeFileSync(fullPath, content)
  console.log(`${isDraft ? 'Draft' : 'Post'} created: ${fullPath}`)
} catch (error) {
  console.error('Failed to create post:', error)
  process.exit(1)
}
