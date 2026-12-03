import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog-posts'
import { partnerPosts } from '@/lib/partner-posts'
import { paginasFerramentas } from '@/lib/ferramentas-paginas'
import { professores } from '@/lib/professores'

const BASE_URL = 'https://englishtalktime.com.br'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}/`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))
  const partnerEntries: MetadataRoute.Sitemap = partnerPosts.map((p) => ({
    url: `${BASE_URL}/blog/indicacoes/${p.slug}/`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  const parceirosEntries: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/parceiros/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    ...professores.map((p) => ({
      url: `${BASE_URL}/parceiros/${p.slug}/`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]

  return [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/en/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/es/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/conversacao/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/curitiba/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/aula-de-conversacao-em-ingles/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/online/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/agenda/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/detalhes/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Páginas de cada plano. Não existe mais índice em `/planos/` — a
    // comparação vive na seção `#precos` da home. O checkout é externo
    // (gateway próprio em azuris.com.br), então não entra aqui.
    ...['adesao', 'dedicacao', 'aceleracao'].map((slug) => ({
      url: `${BASE_URL}/planos/${slug}/`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${BASE_URL}/imersoes/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/desafio/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/imersoes/curitiba/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/imersoes/belo-horizonte/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/imersoes/business-school/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/imersoes/florida/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ferramentas/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    ...paginasFerramentas.map((p) => ({
      url: `${BASE_URL}/ferramentas/${p.id}/`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
    {
      url: `${BASE_URL}/ff/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/blog/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogEntries,
    ...partnerEntries,
    ...parceirosEntries,
    {
      url: `${BASE_URL}/politica-privacidade/`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/termos-uso/`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
