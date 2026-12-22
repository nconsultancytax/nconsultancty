import type { APIRoute, GetStaticPaths } from 'astro'
import { services } from '@data/services'
import { serviceMarkdown } from '@lib/markdown'

// /services/<slug>.md — Markdown twin of each service page, for AI agents.
export const getStaticPaths: GetStaticPaths = () =>
  services.map((s) => ({ params: { slug: s.slug }, props: { service: s } }))

export const GET: APIRoute = ({ props }) =>
  new Response(serviceMarkdown(props.service), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
