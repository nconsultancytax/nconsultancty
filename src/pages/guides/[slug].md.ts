import type { APIRoute, GetStaticPaths } from 'astro'
import { guides, guideMarkdown } from '@lib/markdown'

// /guides/<slug>.md — Markdown twin of each guide page, for AI agents.
export const getStaticPaths: GetStaticPaths = () =>
  guides.map((g) => ({ params: { slug: g.slug }, props: { guide: g } }))

export const GET: APIRoute = ({ props }) =>
  new Response(guideMarkdown(props.guide), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
