import Link from 'next/link'
import { ArrowRight, MessageCircle, MessagesSquare, UserRound } from 'lucide-react'
import { DESAFIO_WHATSAPP } from '@/lib/desafio'
import { PRECO_ADESAO } from '@/lib/planos'
import { cn } from '@/lib/utils'

/**
 * Caminho de conversão das páginas de conversação (plano de SEO de 03/12/2026,
 * PLANO-SEO-CONVERSACAO-2026-12-03.md): encontro grátis → Desafio de 7 dias
 * (WhatsApp do Miguel) → Ativação acompanhada.
 *
 * Sem framer-motion de propósito: entra em páginas de servidor e precisa
 * aparecer no HTML estático (e em screenshot) sem depender de scroll.
 * Regras de copy: o encontro é sempre gratuito; a ativação é orientação de uso,
 * não aula; nada de promessa de resultado.
 */
export default function ProximoPasso({ className = '' }: { className?: string }) {
  const passos = [
    {
      n: '1',
      icon: MessagesSquare,
      titulo: 'Venha no encontro',
      texto:
        'Conversação em inglês em grupos de 3 a 8 pessoas, online toda segunda às 20h. Gratuito e sem cadastro.',
      cta: { label: 'Ver a agenda', href: '/agenda/', externo: false },
    },
    {
      n: '2',
      icon: MessageCircle,
      titulo: 'Faça o Desafio de 7 dias',
      texto:
        'Uma ferramenta do ETT Player por dia, uns 15 minutos, com o Miguel acompanhando pelo WhatsApp. Também é gratuito.',
      cta: { label: 'Quero o desafio', href: DESAFIO_WHATSAPP, externo: true },
    },
    {
      n: '3',
      icon: UserRound,
      titulo: 'Pratique com um plano',
      texto: `A Ativação acompanhada: duas sessões individuais pra montar sua rotina de prática e 30 dias de acompanhamento. R$ ${PRECO_ADESAO}, uma vez só.`,
      cta: { label: 'Conhecer a ativação', href: '/planos/adesao/', externo: false },
    },
  ]

  return (
    <section className={cn('section-padding bg-surface-alt border-y border-surface-line', className)}>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10">
          <p className="text-brand-red text-sm font-bold uppercase tracking-widest mb-3">Próximo passo</p>
          <h2 className="text-3xl md:text-4xl font-bold text-ink mb-3">
            Do primeiro encontro à <span className="gradient-text">prática com plano</span>
          </h2>
          <p className="text-ink-muted max-w-2xl mx-auto">
            Comece de graça. Se quiser praticar entre um encontro e outro, a gente ajuda a montar a rotina.
          </p>
        </div>
        <ol className="grid md:grid-cols-3 gap-5">
          {passos.map((p) => {
            const Icon = p.icon
            const classeCta =
              'mt-auto inline-flex items-center gap-2 font-semibold text-brand-red hover:underline'
            return (
              <li
                key={p.n}
                className="relative flex flex-col rounded-2xl border border-surface-line bg-surface-card p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-red-deep text-white font-bold">
                    {p.n}
                  </span>
                  <Icon className="w-5 h-5 text-brand-red" />
                </div>
                <h3 className="text-xl font-bold text-ink mb-2">{p.titulo}</h3>
                <p className="text-ink-soft leading-relaxed mb-5">{p.texto}</p>
                {p.cta.externo ? (
                  <a href={p.cta.href} target="_blank" rel="noopener noreferrer" className={classeCta}>
                    {p.cta.label}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link href={p.cta.href} className={classeCta}>
                    {p.cta.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
        <p className="text-center text-ink-muted mt-8">
          Quer comparar encontro, aula com professor e ativação?{' '}
          <Link href="/aula-de-conversacao-em-ingles/" className="font-semibold text-brand-red hover:underline">
            Veja os formatos de aula de conversação
          </Link>
        </p>
      </div>
    </section>
  )
}
