import type { APIRoute } from 'astro'
import { fullSiteMarkdown } from '@lib/markdown'

// /llms-full.txt — the whole site's content in one Markdown file.
export const GET: APIRoute = () =>
  new Response(fullSiteMarkdown(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
