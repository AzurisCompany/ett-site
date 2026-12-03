'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

const GA_MEASUREMENT_ID = 'G-4Q2GYMRY7F'

const CONSENT_STORAGE_KEY = 'ett-cookie-consent'
const CONSENT_EVENT = 'ett-consent-changed'

export type ConsentStatus = 'accepted' | 'rejected' | null

export function getConsentStatus(): ConsentStatus {
  if (typeof window === 'undefined') return null
  const v = window.localStorage.getItem(CONSENT_STORAGE_KEY)
  if (v === 'accepted' || v === 'rejected') return v
  return null
}

export function setConsentStatus(status: 'accepted' | 'rejected') {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(CONSENT_STORAGE_KEY, status)
  window.dispatchEvent(new Event(CONSENT_EVENT))
}

export { CONSENT_EVENT }

/** Qual evento de conversão um link dispara (null = nenhum). */
function classificarLink(href: string): { nome: string; destino: string } | null {
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return null
  }
  if (url.hostname === 'wa.me' || url.hostname.endsWith('whatsapp.com')) {
    const texto = decodeURIComponent(url.search).toLowerCase()
    return { nome: 'clique_whatsapp', destino: texto.includes('desafio') ? 'desafio' : 'whatsapp' }
  }
  if (url.hostname.endsWith('azuris.com.br') && url.pathname.startsWith('/ett/')) {
    return { nome: 'clique_checkout', destino: url.pathname.replace('/ett/', '').replace(/\/$/, '') }
  }
  if (url.hostname === 'crm.englishtalktime.com.br' && url.pathname.startsWith('/lp/')) {
    return { nome: 'clique_contato_parceiro', destino: url.pathname.replace('/lp/', '').replace(/\/$/, '') }
  }
  return null
}

export default function Analytics() {
  const [accepted, setAccepted] = useState(false)

  useEffect(() => {
    setAccepted(getConsentStatus() === 'accepted')
    const handler = () => setAccepted(getConsentStatus() === 'accepted')
    window.addEventListener(CONSENT_EVENT, handler)
    return () => window.removeEventListener(CONSENT_EVENT, handler)
  }, [])

  /* Eventos de conversão (plano de SEO de 03/12/2026): um ouvinte só, por delegação,
     classifica cliques em links que saem pro funil. Só existe depois do aceite de
     cookies, como o resto do GA. Ver no GA: Relatórios → Engajamento → Eventos. */
  useEffect(() => {
    if (!accepted) return
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      const evento = classificarLink(a.href)
      if (!evento) return
      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
      gtag?.('event', evento.nome, {
        destino: evento.destino,
        link_text: (a.textContent || '').trim().slice(0, 80),
        page_path: window.location.pathname,
        transport_type: 'beacon',
      })
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [accepted])

  if (!accepted) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  )
}
