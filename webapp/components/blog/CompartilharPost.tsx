'use client'

import { useEffect, useState } from 'react'
import { Check, Image as ImageIcon, Link2, Send, Share2 } from 'lucide-react'
import { linksDeCompartilhamento, urlDoPost } from '@/lib/compartilhar'
import { cn } from '@/lib/utils'

/**
 * Botões de compartilhar do post (todos os posts, via BlogLayout). Links simples
 * (sem SDK de rede social, sem cookie); o "Copiar link" usa a API do navegador.
 * O clique em wa.me já vira evento clique_whatsapp no GA (components/Analytics.tsx).
 *
 * "Enviar com imagem" (só aparece onde o navegador compartilha arquivo — na prática, celular):
 * usa o compartilhamento nativo do aparelho com a imagem do post ANEXADA. Existe porque a
 * prévia do link no WhatsApp é montada pelo aparelho de quem envia enquanto a mensagem é
 * escrita; pelo wa.me o texto chega pronto e, se a pessoa envia antes do cartão carregar,
 * a mensagem vai sem imagem (03/12/2026).
 */
export default function CompartilharPost({
  slug,
  titulo,
  imagem = '/images/og-ett-2026.png',
  className = '',
}: {
  slug: string
  titulo: string
  imagem?: string
  className?: string
}) {
  const [copiado, setCopiado] = useState(false)
  const [nativo, setNativo] = useState(false)

  useEffect(() => {
    try {
      const teste = new File([''], 'x.jpg', { type: 'image/jpeg' })
      setNativo(typeof navigator.canShare === 'function' && navigator.canShare({ files: [teste] }))
    } catch {
      setNativo(false)
    }
  }, [])

  async function enviarComImagem() {
    const url = urlDoPost(slug, 'nativo')
    try {
      const r = await fetch(imagem)
      const blob = await r.blob()
      const nome = imagem.split('/').pop() || 'ett.jpg'
      const arquivo = new File([blob], nome, { type: blob.type || 'image/jpeg' })
      // Alguns apps (WhatsApp incluído) ignoram o campo url quando há arquivo: o link vai no texto.
      await navigator.share({ files: [arquivo], title: titulo, text: `${titulo}\n${url}` })
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return // a pessoa fechou o menu
      await navigator.share?.({ title: titulo, text: titulo, url }).catch(() => {})
    }
  }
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
      {nativo && (
        <button
          type="button"
          onClick={enviarComImagem}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-red-deep text-white text-sm font-bold hover:bg-brand-red-deep/90 transition-all"
        >
          <ImageIcon className="w-4 h-4" /> Enviar com imagem
        </button>
      )}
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
