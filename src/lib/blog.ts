import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const postsDirectory = path.join(process.cwd(), 'content/blog')

export interface PostMeta {
  title: string
  slug: string
  date: string
  author: string
  category: string
  tags: string[]
  excerpt: string
}

export interface Post extends PostMeta {
  contentHtml: string
}

export function getAllPosts(): PostMeta[] {
  const fileNames = fs.readdirSync(postsDirectory)
  const allPosts = fileNames
    .filter((name) => name.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)
      return {
        title: data.title,
        slug: data.slug || slug,
        date: data.date,
        author: data.author,
        category: data.category,
        tags: data.tags || [],
        excerpt: data.excerpt,
      }
    })
  return allPosts.sort((a, b) => (a.date > b.date ? -1 : 1))
}

export function getPostBySlug(slug: string): Post | null {
  const fileNames = fs.readdirSync(postsDirectory)
  for (const fileName of fileNames) {
    if (!fileName.endsWith('.md')) continue
    const fullPath = path.join(postsDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    const postSlug = data.slug || fileName.replace(/\.md$/, '')
    if (postSlug === slug) {
      const processedContent = remark().use(html).processSync(content)
      const contentHtml = processedContent.toString()
      return {
        title: data.title,
        slug: postSlug,
        date: data.date,
        author: data.author,
        category: data.category,
        tags: data.tags || [],
        excerpt: data.excerpt,
        contentHtml,
      }
    }
  }
  return null
}

export function getAllCategories(): string[] {
  const posts = getAllPosts()
  return Array.from(new Set(posts.map((p) => p.category)))
}

export function getAllTags(): string[] {
  const posts = getAllPosts()
  return Array.from(new Set(posts.flatMap((p) => p.tags)))
}
