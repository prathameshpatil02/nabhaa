/**
 * Journal is reserved for future studio writing.
 * Dummy articles have been removed.
 */

export interface JournalArticle {
  id: string
  slug: string
  title: string
  subtitle: string
  category: string
  date: string
  readTime: string
  cover: string
  coverAlt: string
  excerpt: string
  body: string[]
}

export const journalArticles: JournalArticle[] = []

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return journalArticles.find((article) => article.slug === slug || article.id === slug)
}
