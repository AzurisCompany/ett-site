import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { blogPosts } from '@/lib/blog-posts'
import { partnerPosts } from '@/lib/partner-posts'

const SITE_URL = 'https://englishtalktime.com.br'
const ORG_ID = `${SITE_URL}/#organization`

// Lista unificada: posts próprios + indicações de parceiros, do mais novo pro mais antigo
// (posts de evento já realizado ficam no fim).
interface BlogCard {
  slug: string
  href: string
  title: string
  excerpt: string
  date: string
  readMinutes: number
  category: string
  isPartner: boolean
  partnerName?: string
  partnerLogo?: string
  cardImage?: string
  cardImageLabel?: string
  /** evento já realizado: vai pro fim da lista */
  realizado?: boolean
}

const allCards: BlogCard[] = (
  [
  ...blogPosts.map((p) => ({
    slug: p.slug,
    href: `/blog/${p.slug}/`,
    title: p.title,
    excerpt: p.excerpt,
    date: p.date,
    readMinutes: p.readMinutes,
    category: p.category,
    isPartner: false,
    realizado: Boolean(p.realizado),
    cardImage: p.cardImage,
    cardImageLabel: p.cardImageLabel,
  })),
  ...partnerPosts.map((p) => ({
    slug: p.slug,
    href: `/blog/indicacoes/${p.slug}/`,
    title: p.title,
    excerpt: p.excerpt,
    date: p.date,
    readMinutes: p.readMinutes,
    category: p.category,
    isPartner: true,
    partnerName: p.partnerName,
    partnerLogo: p.partnerLogo,
  })),
  ] as BlogCard[]
).sort((a, b) => {
  // Eventos já realizados descem pro fim (continuam no ar, com a faixa de "realizado").
  if (Boolean(a.realizado) !== Boolean(b.realizado)) return a.realizado ? 1 : -1
  return a.date < b.date ? 1 : -1
})

export const metadata: Metadata = {
  title: 'Blog ETT — Como Praticar Inglês, Conversação e Treino de Fala',
  description:
    'Artigos sobre como destravar a conversação em inglês, praticar a fala, escolher entre grupo e aula particular, e onde treinar em Curitiba e online. Conteúdo do English Talk Time.',
  keywords: [
    'blog inglês',
    'como praticar inglês',
    'destravar conversação em inglês',
    'praticar inglês Curitiba',
    'conversation club blog',
    'inglês para tech',
  ],
  alternates: { canonical: '/blog/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: 'Blog ETT — Conversação, Treino de Fala e Inglês para Tech',
    description:
      'Artigos práticos sobre como destravar a conversação em inglês, escolher o método certo e onde treinar a fala.',
    url: `${SITE_URL}/blog/`,
    images: [
      {
        url: '/images/og-ett-2026.png',
        width: 1200,
        height: 630,
        alt: 'Blog ETT — artigos sobre praticar inglês',
      },
    ],
  },
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split('-')
  const meses = [
    'jan',
    'fev',
    'mar',
    'abr',
    'mai',
    'jun',
    'jul',
    'ago',
    'set',
    'out',
    'nov',
    'dez',
  ]
  return `${parseInt(d, 10)} ${meses[parseInt(m, 10) - 1]} ${y}`
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: `${SITE_URL}/blog/`,
        },
      ],
    },
    {
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog/#blog`,
      name: 'Blog English Talk Time',
      description:
        'Artigos sobre praticar inglês, conversação, treino de fala e inglês para profissionais de tech.',
      url: `${SITE_URL}/blog/`,
      publisher: { '@id': ORG_ID },
      inLanguage: 'pt-BR',
      blogPost: allCards.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        description: p.excerpt,
        datePublished: p.date,
        url: `${SITE_URL}${p.href}`,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        inLanguage: 'pt-BR',
      })),
    },
  ],
}

export default function BlogIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="bg-surface min-h-screen pt-16">
        {/* HERO */}
        <section className="relative section-padding overflow-hidden hero-grid">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-silver/5 via-transparent to-transparent pointer-events-none" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest border border-brand-red/30 text-brand-red bg-brand-red/5 mb-6">
                Blog ETT
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-ink mb-5 leading-tight">
                Como praticar, treinar e <span className="gradient-text">destravar</span> o seu
                inglês
              </h1>
              <p className="text-ink-muted text-lg leading-relaxed">
                Artigos práticos sobre conversação em inglês, treino de fala, onde praticar em
                Curitiba e online, e como escolher entre grupo de conversação, aula particular
                ou app.
              </p>
            </div>
          </div>
        </section>

        {/* POSTS LIST */}
        <section className="section-padding bg-surface-alt border-y border-surface-line">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-5">
              {allCards.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7 bg-surface-card border border-surface-line rounded-2xl p-6 md:p-8 card-hover hover:border-brand-red/30 transition-all group"
                >
                  <div className="flex-1 min-w-0 order-2 sm:order-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3 text-xs text-ink-muted">
                      <span
                        className={
                          p.isPartner
                            ? 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-brand-silver/40 text-brand-silver bg-brand-silver/5 font-semibold uppercase tracking-wider'
                            : 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-brand-red/30 text-brand-red bg-brand-red/5 font-semibold uppercase tracking-wider'
                        }
                      >
                        <Tag className="w-3 h-3" />
                        {p.category}
                      </span>
                      {p.realizado && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full border border-surface-line text-ink-muted bg-surface-alt font-semibold uppercase tracking-wider">
                          Evento realizado
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(p.date)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {p.readMinutes} min
                      </span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-ink mb-3 leading-snug group-hover:text-brand-red transition-colors">
                      {p.title}
                    </h2>
                    <p className="text-ink-muted leading-relaxed mb-4">{p.excerpt}</p>
                    <span className="inline-flex items-center gap-1.5 text-brand-red text-sm font-semibold">
                      {p.isPartner ? 'Ver indicação' : 'Ler artigo'}{' '}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  {p.isPartner && p.partnerLogo && (
                    <div className="order-1 sm:order-2 shrink-0 sm:self-center flex sm:flex-col items-center gap-2.5">
                      <span className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-4 shadow-md sm:w-40">
                        <Image
                          src={p.partnerLogo}
                          alt={p.partnerName ?? 'Parceiro'}
                          width={180}
                          height={95}
                          className="h-10 sm:h-14 w-auto"
                        />
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-silver">
                        via {p.partnerName}
                      </span>
                    </div>
                  )}

                  {!p.isPartner && p.cardImage && (
                    <div className="order-1 sm:order-2 shrink-0 sm:self-center flex sm:flex-col items-center gap-2.5">
                      <Image
                        src={p.cardImage}
                        alt={p.cardImageLabel ?? p.title}
                        width={160}
                        height={160}
                        className="w-20 h-20 sm:w-40 sm:h-40 rounded-2xl object-cover shadow-md"
                      />
                      {p.cardImageLabel && (
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-silver">
                          {p.cardImageLabel}
                        </span>
                      )}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
