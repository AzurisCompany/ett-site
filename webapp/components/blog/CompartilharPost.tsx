'use client'

import { useState } from 'react'
import { Check, Link2, Send, Share2 } from 'lucide-react'
import { linksDeCompartilhamento, urlDoPost } from '@/lib/compartilhar'
import { cn } from '@/lib/utils'

/**
 * Botões de compartilhar do post (todos os posts, via BlogLayout). Links simples
 * (sem SDK de rede social, sem cookie); o "Copiar link" usa a API do navegador.
 * O clique em wa.me já vira evento clique_whatsapp no GA (components/Analytics.tsx).
 */
export default function CompartilharPost({
  slug,
  titulo,
  className = '',
}: {
  slug: string
  titulo: string
  className?: string
}) {
  const [copiado, setCopiado] = useState(false)
  const l = linksDeCompartilhamento(slug, titulo)
  const redes = [
    { nome: 'WhatsApp', href: l.whatsapp },
    { nome: 'LinkedIn', href: l.linkedin },
    { nome: 'X', href: l.x },
    { nome: 'Facebook', href: l.facebook },
    { nome: 'Telegram', href: l.telegram },
  ]

  async function copiar() {
    const url = urlDoPost(slug, 'copia')
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      window.prompt('Copie o link:', url)
      return
    }
    setCopiado(true)
    setTimeout(() => setCopiado(false), 1800)
  }

  const botao =
    'inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-surface-line bg-surface-card text-ink text-sm font-semibold hover:border-brand-red/50 hover:text-brand-red transition-all'

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      <span className="inline-flex items-center gap-2 text-ink-muted text-sm font-semibold mr-1">
        <Share2 className="w-4 h-4" /> Compartilhe:
      </span>
      {redes.map((r) => (
        <a key={r.nome} href={r.href} target="_blank" rel="noopener noreferrer" className={botao}>
          {r.nome === 'Telegram' ? <Send className="w-3.5 h-3.5" /> : null}
          {r.nome}
        </a>
      ))}
      <button type="button" onClick={copiar} className={botao} aria-live="polite">
        {copiado ? <Check className="w-4 h-4 text-brand-red" /> : <Link2 className="w-4 h-4" />}
        {copiado ? 'Link copiado' : 'Copiar link'}
      </button>
    </div>
  )
}
