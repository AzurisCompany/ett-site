import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AdesaoDetalhe, { perguntas } from '@/components/planos/AdesaoDetalhe'
import { detalhesPlanos } from '@/lib/planos'

/* Layout próprio desde 09/11/2026 (components/planos/AdesaoDetalhe.tsx).
   Dedicação e Aceleração seguem o mesmo modelo (components/planos/). */
const plano = detalhesPlanos.adesao

export const metadata: Metadata = {
  title: `Plano Acompanhado para Praticar Inglês: Ativação de ${plano.preco} | English Talk Time`,
  description: plano.intro,
  alternates: { canonical: '/planos/adesao/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: `${plano.nome} — ${plano.preco}`,
    description: plano.intro,
    url: `https://englishtalktime.com.br/planos/adesao/`,
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: perguntas.map((f) => ({
    '@type': 'Question',
    name: f.pergunta,
    acceptedAnswer: { '@type': 'Answer', text: f.resposta },
  })),
}

export default function Page() {
  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      {/* FAQ estruturado: as mesmas perguntas que aparecem na página (plano de SEO de 03/12/2026). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <AdesaoDetalhe />
      <Footer />
    </main>
  )
}
