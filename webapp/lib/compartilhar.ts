/**
 * Links de compartilhamento dos posts do blog (regra de 03/12/2026: todo post tem
 * botões de compartilhar no blog público E um kit em /divulgacao/blog-<slug>/).
 *
 * O mesmo esquema de UTM é usado pelo gerador dos kits
 * (webapp/scripts/kits/build_blog_kit.mjs) — se mudar aqui, mudar lá.
 * utm_campaign = blog-<slug>, utm_medium = social, utm_source = a rede.
 */

export const SITE_URL = 'https://englishtalktime.com.br'

export type Rede = 'whatsapp' | 'linkedin' | 'x' | 'facebook' | 'telegram'

export function urlDoPost(slug: string, rede?: Rede | 'copia' | 'nativo') {
  const base = `${SITE_URL}/blog/${slug}/`
  if (!rede) return base
  const q = new URLSearchParams({ utm_source: rede, utm_medium: 'social', utm_campaign: `blog-${slug}` })
  return `${base}?${q.toString()}`
}

export function linksDeCompartilhamento(slug: string, titulo: string) {
  const e = encodeURIComponent
  return {
    whatsapp: `https://wa.me/?text=${e(`${titulo}\n${urlDoPost(slug, 'whatsapp')}`)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${e(urlDoPost(slug, 'linkedin'))}`,
    x: `https://twitter.com/intent/tweet?text=${e(titulo)}&url=${e(urlDoPost(slug, 'x'))}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${e(urlDoPost(slug, 'facebook'))}`,
    telegram: `https://t.me/share/url?url=${e(urlDoPost(slug, 'telegram'))}&text=${e(titulo)}`,
  }
}
