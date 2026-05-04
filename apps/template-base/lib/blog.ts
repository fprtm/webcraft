import 'server-only';
import { cache } from 'react';
import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

export interface BlogFrontmatter {
  title: string;
  description?: string;
  date: string;
  author?: string;
  image?: string;
  tags?: string[];
}

export interface BlogPostMeta extends BlogFrontmatter {
  slug: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

function isFrontmatter(v: Record<string, unknown>): boolean {
  return typeof v.title === 'string' && typeof v.date === 'string';
}

async function readPost(file: string): Promise<BlogPost | null> {
  const slug = file.replace(/\.mdx?$/, '');
  const raw = await fs.readFile(path.join(BLOG_DIR, file), 'utf8');
  const parsed = matter(raw);
  const fm = parsed.data as Record<string, unknown>;
  if (!isFrontmatter(fm)) return null;
  return {
    slug,
    title: fm.title as string,
    date: fm.date as string,
    ...(fm.description ? { description: fm.description as string } : {}),
    ...(fm.author ? { author: fm.author as string } : {}),
    ...(fm.image ? { image: fm.image as string } : {}),
    ...(Array.isArray(fm.tags) ? { tags: fm.tags as string[] } : {}),
    content: parsed.content,
  };
}

// React `cache()` dedupes calls within a single render pass — turns
// repeated `getAllPosts()` calls into one disk scan even from sitemap +
// page handler in the same request.
export const getAllPosts = cache(async function getAllPosts(): Promise<BlogPostMeta[]> {
  let files: string[] = [];
  try {
    files = await fs.readdir(BLOG_DIR);
  } catch {
    return [];
  }
  const mdx = files.filter((f) => /\.mdx?$/.test(f));
  const posts = await Promise.all(mdx.map((f) => readPost(f)));
  return posts
    .filter((p): p is BlogPost => p !== null)
    .map(
      (p): BlogPostMeta => ({
        slug: p.slug,
        title: p.title,
        date: p.date,
        ...(p.description ? { description: p.description } : {}),
        ...(p.author ? { author: p.author } : {}),
        ...(p.image ? { image: p.image } : {}),
        ...(p.tags ? { tags: p.tags } : {}),
      }),
    )
    .sort((a, b) => (a.date < b.date ? 1 : -1));
});

export const getPostBySlug = cache(async function getPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  const candidates = [`${slug}.mdx`, `${slug}.md`];
  for (const c of candidates) {
    try {
      await fs.access(path.join(BLOG_DIR, c));
      return readPost(c);
    } catch {
      continue;
    }
  }
  return null;
});
