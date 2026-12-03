import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { type BlogPostMeta, getRelatedPosts } from '@/lib/blog-posts'
import ProximasDatas from '@/components/blog/ProximasDatas'
import ProximoPasso from '@/components/encontros/ProximoPasso'
import CompartilharPost from '@/components/blog/CompartilharPost'

const SITE_URL = 'https://englishtalktime.com.br'
/* Captura oficial: formulário do próprio site (RD Station). */
const FORM_URL = '/#inscricao'

interface BlogLayoutProps {
  post: BlogPostMeta
  children: React.ReactNode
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

function formatDateBR(iso: string) {
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

export default function BlogLayout({ post, children }: BlogLayoutProps) {
  const related = getRelatedPosts(post.slug, 2)

  return (
    <>
      <Navbar />

      <main className="bg-surface min-h-screen pt-16">
        {/* HERO */}
        <header className="relative section-padding overflow-hidden hero-grid">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-silver/5 via-transparent to-transparent pointer-events-none" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-3xl mx-auto">
              <Link
                href="/blog/"
                className="inline-flex items-center gap-1.5 text-ink-muted hover:text-brand-red text-sm transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" /> Blog ETT
              </Link>

              <div className="flex flex-wrap items-center gap-3 mb-5 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-brand-red/30 text-brand-red bg-brand-red/5 font-semibold uppercase tracking-wider">
                  <Tag className="w-3 h-3" />
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(post.date)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readMinutes} min de leitura
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ink mb-5 leading-tight">
                {post.title}
              </h1>
              <p className="text-ink-soft text-lg leading-relaxed">{post.description}</p>
              {post.heroImage && (
                <Image
                  src={post.heroImage}
                  alt={post.heroImageAlt ?? post.title}
                  width={1600}
                  height={800}
                  priority
                  className="mt-8 w-full h-auto rounded-2xl border border-surface-line shadow-md"
                />
              )}
              <CompartilharPost slug={post.slug} titulo={post.title} imagem={post.shareImage} className="mt-6" />
              {post.realizado && (
                <p
                  role="note"
                  className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-surface-line bg-surface-card text-ink font-semibold text-sm"
                >
                  <Calendar className="w-4 h-4 text-brand-red" />
                  Evento realizado em {formatDateBR(post.realizado)}
                </p>
              )}
            </div>
          </div>
        </header>

        {/* ARTICLE BODY */}
        <article className="bg-surface-alt border-y border-surface-line">
          <div className="container mx-auto px-4 py-12 md:py-16">
            <div className="max-w-3xl mx-auto prose-blog">{children}</div>
            <div className="max-w-3xl mx-auto mt-10 pt-6 border-t border-surface-line">
              <CompartilharPost slug={post.slug} titulo={post.title} imagem={post.shareImage} />
            </div>
          </div>
        </article>

        {/* CTA */}
        <section className="section-padding bg-surface">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto bg-surface-card border border-brand-red/30 rounded-3xl p-8 md:p-10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-red/8 to-brand-silver/8 pointer-events-none" />
              <div className="relative">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest border border-brand-red/30 text-brand-red bg-brand-red/5 mb-4">
                  Encontros gratuitos
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-ink mb-3 leading-tight">
                  Venha para um encontro de conversação do ETT
                </h2>
                <p className="text-ink-muted leading-relaxed mb-3">
                  Online às segundas, às 20h, na sala do ETT Speak, ou no IEP Talks, aos sábados
                  às 10h, no IEP (Rua Emiliano Perneta, 174, Curitiba). Os encontros são
                  gratuitos, abertos a qualquer pessoa e sem cadastro: é só aparecer.
                </p>
                <ProximasDatas />
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/agenda/"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-red-deep text-white font-bold text-sm hover:bg-brand-red-deep/90 transition-all"
                  >
                    Ver a agenda dos encontros <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={FORM_URL}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-surface-line text-ink font-semibold text-sm hover:border-brand-red/40 hover:bg-surface-card transition-all"
                  >
                    Receber as datas por e-mail
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ProximoPasso className="bg-surface-alt" />

        {/* RELATED */}
        {related.length > 0 && (
          <section className="section-padding bg-surface-alt border-t border-surface-line">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-ink mb-6">
                  Continue lendo
                </h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/blog/${r.slug}/`}
                      className="bg-surface-card border border-surface-line rounded-2xl p-5 card-hover hover:border-brand-red/30 transition-all block group"
                    >
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border border-brand-red/30 text-brand-red bg-brand-red/5 mb-3">
                        {r.category}
                      </span>
                      <h3 className="font-bold text-ink text-lg mb-2 leading-snug group-hover:text-brand-red transition-colors">
                        {r.title}
                      </h3>
                      <p className="text-ink-muted text-sm leading-relaxed line-clamp-3">
                        {r.excerpt}
                      </p>
                      <div className="mt-3 text-xs text-ink-subtle flex items-center gap-2">
                        <Clock className="w-3 h-3" /> {r.readMinutes} min
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  )
}

export { SITE_URL }
