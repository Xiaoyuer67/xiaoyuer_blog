import { getCollection, type CollectionEntry } from 'astro:content'

function isPublished(post: CollectionEntry<'posts'>) {
  if (post.id.startsWith('_')) return false
  return import.meta.env.DEV || !post.data.draft
}

export async function getFilteredPosts() {
  const posts = await getCollection('posts')
  return posts.filter(isPublished)
}

export async function getSortedFilteredPosts() {
  const posts = await getFilteredPosts()
  return posts.sort(
    (a: CollectionEntry<'posts'>, b: CollectionEntry<'posts'>) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  )
}
