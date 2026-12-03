import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  MessagesSquare,
  UserRound,
  GraduationCap,
  Users,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { professores } from '@/lib/professores'
import { DESAFIO_WHATSAPP } from '@/lib/desafio'
import { PRECO_ADESAO } from '@/lib/planos'

/**
 * Etapa 2 do plano de SEO com foco em conversação (PLANO-SEO-CONVERSACAO-2026-12-03.md).
 * Mira a busca "aula de conversação em inglês" comparando com honestidade os formatos
 * que existem hoje. Regras (CLAUDE.md + decisões de 03/12/2026):
 * - o ETT não é curso; as AULAS são dos professores parceiros, nas condições deles, sem preço aqui;
 * - o encontro do ETT é sempre gratuito; o encontro com professor é grátis pra quem está no
 *   Desafio ou é participante regular (inscrição pelo WhatsApp do Miguel);
 * - a ativação é orientação de uso, não aula;
 * - nada de promessa de resultado ou prazo.
 * Sem framer-motion: a página precisa estar inteira no HTML estático.
 */

const SITE_URL = 'https://englishtalktime.com.br'
const URL = `${SITE_URL}/aula-de-conversacao-em-ingles/`

export const metadata: Metadata = {
  title: 'Aula de Conversação em Inglês Online: Grátis, com Professor ou com Plano | ETT',
  description:
    'Compare os formatos de aula de conversação em inglês do English Talk Time: encontro online gratuito em grupos de 3 a 8 pessoas, encontro com professor nativo, aulas com professores parceiros e prática com plano acompanhado.',
  keywords: [
    'aula de conversação em inglês',
    'aula de conversação em inglês online',
    'professor de conversação em inglês',
    'conversação em inglês com professor nativo',
    'aula de conversação em inglês grátis',
    'praticar conversação em inglês',
  ],
  alternates: { canonical: '/aula-de-conversacao-em-ingles/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: 'Aula de conversação em inglês: qual formato serve pra você',
    description:
      'Encontro gratuito, encontro com professor, aula com professor parceiro ou prática com plano. Compare e comece de graça.',
    url: URL,
    images: [{ url: '/images/og-ett-2026.png', width: 1200, height: 630, alt: 'Aula de conversação em inglês — English Talk Time' }],
  },
}

const comEncontro = professores.filter((p) => p.encontro)
const comContato = professores.filter((p) => p.contatoUrl)

const faq = [
  {
    pergunta: 'A aula de conversação do ETT é gratuita?',
    resposta:
      'O encontro de conversação do ETT é gratuito e aberto a qualquer pessoa: online, toda segunda às 20h, em grupos de 3 a 8 pessoas, sem cadastro. As aulas particulares ou em grupo com os professores parceiros são dos professores, combinadas e cobradas direto com eles.',
  },
  {
    pergunta: 'O ETT é um curso de inglês?',
    resposta:
      'Não. O ETT é uma plataforma de apoio à prática do inglês: ferramentas digitais, encontros de conversação e parceiros. Cursos, aulas e imersões são oferecidos pelos parceiros, nas condições de cada um.',
  },
  {
    pergunta: 'Preciso ter um nível mínimo de inglês?',
    resposta:
      'Qualquer nível pode participar dos encontros. Eles rendem mais a partir do básico-intermediário (A2), quando você já consegue montar frases simples e quer ganhar confiança pra falar.',
  },
  {
    pergunta: 'Como participo do encontro com o professor parceiro?',
    resposta:
      'O Encontro ETT com professor parceiro é gratuito pra quem está fazendo o Desafio de 7 dias ou é participante regular do programa. A inscrição é pelo WhatsApp do Miguel.',
  },
  {
    pergunta: 'Quanto custa uma aula com um professor parceiro?',
    resposta:
      'O valor, o formato e a agenda das aulas são definidos por cada professor. Use o botão de contato do professor pra conversar direto com ele.',
  },
  {
    pergunta: `A Ativação acompanhada de R$ ${PRECO_ADESAO} é uma aula?`,
    resposta:
      'Não. A ativação são duas sessões individuais de orientação pra montar a sua rotina de prática e configurar as ferramentas do ETT Player pros seus objetivos, com 30 dias de acompanhamento. Cobrança única, sem mensalidade.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Conversação', item: `${SITE_URL}/conversacao/` },
        { '@type': 'ListItem', position: 3, name: 'Aula de conversação em inglês', item: URL },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.pergunta,
        acceptedAnswer: { '@type': 'Answer', text: f.resposta },
      })),
    },
  ],
}

function BotaoDesafio({ className = '' }: { className?: string }) {
  return (
    <a
      href={DESAFIO_WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-brand-red-deep text-white font-bold text-base hover:bg-brand-red-deep/90 transition-all hover:shadow-brand-red-lg ${className}`}
    >
      <MessageCircle className="w-5 h-5" />
      Começar pelo Desafio de 7 dias
    </a>
  )
}

type Formato = {
  icon: typeof Users
  nome: string
  preco: string
  itens: string[]
  cta: { label: string; href: string; externo: boolean }
  destaque?: boolean
}

export default function Page() {
  const formatos: Formato[] = [
    {
      icon: Users,
      nome: 'Encontro aberto de conversação',
      preco: 'Gratuito',
      itens: [
        'Online, toda segunda, das 20h às 21h30',
        'Grupos de 3 a 8 pessoas, com conversa em duplas e trios',
        'Aberto a qualquer pessoa, sem cadastro: é só entrar na sala',
        'Bom pra perder o medo e criar o hábito de falar',
      ],
      cta: { label: 'Como funciona o encontro', href: '/online/', externo: false },
    },
    ...comEncontro.map<Formato>((p) => ({
      icon: MessagesSquare,
      nome: `Encontro com professor: ${p.nome}`,
      preco: 'Gratuito no Desafio ou pra participantes',
      itens: [
        `${p.encontro!.formato}, ${p.encontro!.horarios.map((h) => `${h.dia.toLowerCase()}, ${h.rotulo}`).join(' · ')}`,
        `${p.encontro!.limite}, ${p.encontro!.nivel.toLowerCase()}`,
        p.chamada,
        'Inscrição pelo WhatsApp do Miguel',
      ],
      cta: { label: 'Quero participar', href: p.encontro!.inscricaoUrl, externo: true },
    })),
    {
      icon: GraduationCap,
      nome: 'Aula com professor parceiro',
      preco: 'Valor combinado com o professor',
      itens: [
        'Aulas individuais ou em grupo, dadas pelo professor parceiro',
        'Formato, agenda e preço definidos por ele',
        'Foco em conversação, pronúncia e as nuances do inglês',
        'O ETT divulga e faz a ponte; o contato é direto com o professor',
      ],
      cta: comContato[0]
        ? { label: `Falar com ${comContato[0].nome}`, href: comContato[0].contatoUrl!, externo: true }
        : { label: 'Ver os professores', href: '/parceiros/', externo: false },
    },
    {
      icon: UserRound,
      nome: 'Ativação acompanhada',
      preco: `R$ ${PRECO_ADESAO}, uma vez só`,
      itens: [
        'Duas sessões individuais de 1 hora pra montar a sua rotina de prática',
        'As ferramentas do ETT Player configuradas pros seus objetivos',
        'Material personalizado e 30 dias de acompanhamento',
        'Não é aula: é orientação pra praticar entre um encontro e outro',
      ],
      cta: { label: 'Conhecer a ativação', href: '/planos/adesao/', externo: false },
      destaque: true,
    },
  ]

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="bg-surface min-h-screen">
        {/* HERO */}
        <section className="relative pt-28 pb-14 md:pt-32 overflow-hidden hero-grid">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-red/5 via-transparent to-transparent pointer-events-none" />
          <div className="container mx-auto px-4 relative max-w-4xl text-center">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest border border-brand-red/30 text-brand-red bg-brand-red/5 mb-6">
              Conversação em inglês online
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-ink mb-6 leading-tight">
              Aula de conversação em inglês: <span className="gradient-text">qual formato serve pra você</span>
            </h1>
            <p className="text-ink-soft text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-8">
              Tem quem precise só de um lugar pra falar toda semana, quem queira conversar com um professor
              nativo e quem queira um plano pra praticar entre um encontro e outro. Aqui estão os formatos
              que existem no English Talk Time, do gratuito ao pago, de qualquer lugar do Brasil.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <BotaoDesafio />
              <a
                href="#formatos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-surface-line text-ink font-semibold hover:border-brand-red/50 transition-all"
              >
                Comparar os formatos
              </a>
            </div>
          </div>
        </section>

        {/* FORMATOS */}
        <section id="formatos" className="section-padding bg-surface-alt border-y border-surface-line scroll-mt-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-ink mb-3">Os formatos, lado a lado</h2>
              <p className="text-ink-muted max-w-2xl mx-auto">
                O ETT não é curso. Os encontros são do ETT e gratuitos; as aulas são dos professores parceiros,
                nas condições deles.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {formatos.map((f) => {
                const Icon = f.icon
                const classeCta =
                  'mt-auto inline-flex items-center gap-2 font-semibold text-brand-red hover:underline'
                return (
                  <article
                    key={f.nome}
                    className={`flex flex-col rounded-2xl border bg-surface-card p-6 md:p-7 ${
                      f.destaque ? 'border-brand-red/40 shadow-brand-red' : 'border-surface-line'
                    }`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red/10">
                        <Icon className="w-5 h-5 text-brand-red" />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-ink leading-snug">{f.nome}</h3>
                        <p className="text-brand-red font-semibold text-sm mt-1">{f.preco}</p>
                      </div>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {f.itens.map((i) => (
                        <li key={i} className="flex items-start gap-2 text-ink-soft leading-relaxed">
                          <Check className="w-4 h-4 text-brand-red shrink-0 mt-1" />
                          <span>{i}</span>
                        </li>
                      ))}
                    </ul>
                    {f.cta.externo ? (
                      <a href={f.cta.href} target="_blank" rel="noopener noreferrer" className={classeCta}>
                        {f.cta.label}
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <Link href={f.cta.href} className={classeCta}>
                        {f.cta.label}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* PROFESSORES */}
        {professores.length > 0 && (
          <section className="section-padding bg-surface">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold text-ink mb-3 text-center">
                Conversação com professor parceiro
              </h2>
              <p className="text-ink-muted max-w-2xl mx-auto text-center mb-8">
                Cada professor conduz Encontros ETT e dá as próprias aulas, combinadas direto com ele.
              </p>
              <div className="space-y-5">
                {professores.map((p) => (
                  <div
                    key={p.slug}
                    className="flex flex-col sm:flex-row gap-5 rounded-2xl border border-surface-line bg-surface-card p-5"
                  >
                    <Link
                      href={`/parceiros/${p.slug}/`}
                      className="relative w-full sm:w-40 aspect-square shrink-0 rounded-xl overflow-hidden"
                    >
                      <Image src={p.foto} alt={`Foto de ${p.nome}`} fill sizes="160px" className="object-cover" />
                    </Link>
                    <div className="flex flex-col">
                      <h3 className="text-xl font-bold text-ink">{p.nome}</h3>
                      <p className="text-ink-soft leading-relaxed mt-1 mb-3">{p.chamada}</p>
                      <p className="text-ink-muted text-sm mb-4">
                        {p.especialidades.join(' · ')} · {p.niveis}
                      </p>
                      <div className="mt-auto flex flex-wrap gap-4">
                        <Link
                          href={`/parceiros/${p.slug}/`}
                          className="inline-flex items-center gap-2 font-semibold text-brand-red hover:underline"
                        >
                          Ver o perfil <ArrowRight className="w-4 h-4" />
                        </Link>
                        {p.contatoUrl && (
                          <a
                            href={p.contatoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-semibold text-ink hover:text-brand-red"
                          >
                            Entrar em contato <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* GRUPO OU AULA */}
        <section className="section-padding bg-surface-alt border-y border-surface-line">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-6 text-center">Grupo ou aula particular?</h2>
            <div className="space-y-4 text-ink-soft text-lg leading-relaxed">
              <p>
                <strong className="text-ink">O grupo</strong> dá o que mais falta pra quem trava: tempo de fala
                com pessoas diferentes, sotaques diferentes e assuntos que você não escolheu. Em grupos de 3 a 8
                pessoas, todo mundo fala, e errar na frente dos outros deixa de ser um problema.
              </p>
              <p>
                <strong className="text-ink">A aula com professor</strong> dá correção individual: pronúncia,
                entonação, aquela estrutura que você sempre erra. Faz mais sentido quando você já sabe o que quer
                ajustar.
              </p>
              <p>
                Os dois se completam, e nenhum substitui a prática entre um encontro e outro. É pra isso que
                existem as ferramentas do ETT Player e a ativação acompanhada.
              </p>
            </div>
            <p className="text-center mt-6">
              <Link
                href="/blog/grupo-de-conversacao-vs-aula-particular/"
                className="inline-flex items-center gap-2 font-semibold text-brand-red hover:underline"
              >
                Ler o comparativo completo no blog <ArrowRight className="w-4 h-4" />
              </Link>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-padding bg-surface">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-8 text-center">Perguntas frequentes</h2>
            <div className="space-y-3">
              {faq.map((f) => (
                <details key={f.pergunta} className="group rounded-xl border border-surface-line bg-surface-card p-5">
                  <summary className="cursor-pointer list-none font-semibold text-ink flex justify-between gap-4">
                    {f.pergunta}
                    <span className="text-brand-red group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-ink-soft leading-relaxed mt-3">{f.resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-surface-alt border-t border-surface-line">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center bg-surface-card border border-brand-red/30 rounded-3xl p-10 md:p-14 shadow-brand-red">
              <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4 leading-tight">
                Comece de graça, <span className="gradient-text">com o Desafio de 7 dias</span>
              </h2>
              <p className="text-ink-muted text-lg leading-relaxed mb-7 max-w-xl mx-auto">
                Uma ferramenta do ETT Player por dia, uns 15 minutos, com o Miguel acompanhando pelo WhatsApp.
                Quem está no desafio também pode participar do encontro com o professor parceiro.
              </p>
              <BotaoDesafio />
              <p className="text-ink-subtle text-sm mt-5">
                Prefere só conversar?{' '}
                <Link href="/agenda/" className="underline hover:text-brand-red">
                  Veja a agenda dos encontros gratuitos
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
