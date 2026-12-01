import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import BlogLayout from '@/components/BlogLayout'
import { getBlogPost } from '@/lib/blog-posts'
import { CONTATO_IEP_TALKS, IEP_ENDERECO, IEP_MAPA } from '@/lib/agenda-events'

const SLUG = 'iep-talks-conversacao-ingles-engenharia'
const SITE_URL = 'https://englishtalktime.com.br'
const ORG_ID = `${SITE_URL}/#organization`
const BANNER = '/images/blog/iep-talks.jpg'
const post = getBlogPost(SLUG)!

export const metadata: Metadata = {
  title: `${post.title} | Blog ETT`,
  description: post.description,
  keywords: [
    'IEP Talks',
    'Instituto de Engenharia do Paraná',
    'conversação em inglês Curitiba',
    'inglês para engenheiros',
    'inglês técnico engenharia',
    'English Talk Time IEP',
  ],
  alternates: { canonical: `/blog/${SLUG}/` },
  openGraph: {
    type: 'article',
    locale: 'pt_BR',
    title: post.title,
    description: post.description,
    url: `${SITE_URL}/blog/${SLUG}/`,
    publishedTime: `${post.date}T09:00:00-03:00`,
    authors: ['English Talk Time'],
    images: [{ url: BANNER, alt: 'IEP Talks: conversação em inglês com foco em temas de engenharia' }],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog/` },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.category,
          item: `${SITE_URL}/blog/${SLUG}/`,
        },
      ],
    },
    {
      '@type': 'BlogPosting',
      '@id': `${SITE_URL}/blog/${SLUG}/#post`,
      headline: post.title,
      description: post.description,
      datePublished: `${post.date}T09:00:00-03:00`,
      dateModified: `${post.date}T09:00:00-03:00`,
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: `${SITE_URL}/blog/${SLUG}/`,
      url: `${SITE_URL}/blog/${SLUG}/`,
      inLanguage: 'pt-BR',
      keywords: post.tags.join(', '),
      image: `${SITE_URL}${BANNER}`,
      about: {
        '@type': 'Organization',
        name: 'Instituto de Engenharia do Paraná (IEP)',
        url: 'https://iep.org.br/',
      },
      wordCount: 650,
      articleSection: post.category,
    },
  ],
}

export default function Post() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogLayout post={post}>
        <figure className="mb-8 overflow-hidden rounded-2xl border border-surface-line">
          <Image
            src={BANNER}
            alt="IEP Talks: conversação em inglês com foco em temas de engenharia"
            width={996}
            height={506}
            className="w-full h-auto"
            priority
          />
        </figure>

        <p>
          Todo sábado de manhã, o 5º andar do <strong>Instituto de Engenharia do Paraná (IEP)</strong>,
          no Centro de Curitiba, vira uma sala de conversação em inglês. É o{' '}
          <strong>IEP Talks</strong>, encontro semanal com <strong>foco em temas de engenharia</strong>{' '}
          e o único encontro presencial do English Talk Time. Vale para quem quer praticar a fala e
          também ganhar vocabulário técnico. Este post conta o que é o IEP Talks, como ele funciona
          e como participar.
        </p>

        <h2>O que é o IEP</h2>
        <p>
          O IEP é uma das entidades de engenharia mais tradicionais do Paraná e caminha para os
          seus <strong>100 anos</strong>. A sede fica na {IEP_ENDERECO}, e a agenda do instituto
          vai de palestras técnicas e workshops a eventos culturais para engenheiros, estudantes e
          a comunidade.
        </p>
        <p>
          O IEP Talks nasceu dentro dele: quem promove o encontro é o instituto, por meio da sua{' '}
          <strong>Câmara Técnica Universitária</strong>. Nas palavras do IEP, o objetivo é{' '}
          <em>
            &quot;oferecer um ambiente descontraído e colaborativo para praticar o idioma e
            desenvolver vocabulário técnico, contribuindo para a formação de profissionais mais
            preparados para os desafios do mercado global&quot;
          </em>
          .
        </p>

        <h2>Como funciona o encontro</h2>
        <p>Pela descrição do próprio IEP, o encontro segue quatro etapas:</p>
        <ul>
          <li>
            <strong>Dinâmica de introdução</strong>, para quebrar o gelo e todo mundo se apresentar
          </li>
          <li>
            <strong>Leitura guiada</strong> de um texto curto, de 10 a 15 minutos, tirado da BBC, de
            artigos técnicos ou de sites de tecnologia
          </li>
          <li>
            <strong>Análise do vocabulário</strong> e da compreensão do texto
          </li>
          <li>
            <strong>Discussão</strong>: opiniões e argumentos sobre o tema
          </li>
        </ul>
        <p>
          O texto é o ponto de partida, mas o centro do encontro é a conversa. Não é aula: ninguém
          fica explicando gramática na frente da sala. A conversa acontece em{' '}
          <strong>grupos de 3 a 8 pessoas</strong>, com rodízio, para todo mundo falar, e ninguém é
          corrigido em público. O roteiro e a condução são do ETT, e o espaço e o tema técnico vêm
          do IEP.
        </p>

        <h2>Precisa ser engenheiro?</h2>
        <p>
          Não. Os temas costumam vir da engenharia e da tecnologia, o que ajuda muito quem trabalha
          ou estuda nessas áreas e precisa ler documentação, participar de reunião ou apresentar
          projeto em inglês. Mas o encontro é <strong>aberto a qualquer pessoa</strong>, de qualquer
          área e em qualquer nível. Não tem prova de nível na porta.
        </p>

        <h2>Quando, onde e quanto custa</h2>
        <ul>
          <li>
            <strong>Quando:</strong> todo sábado, das 10h às 12h. As próximas datas ficam na{' '}
            <Link href="/agenda/">agenda</Link>.
          </li>
          <li>
            <strong>Onde:</strong> IEP, 5º andar, {IEP_ENDERECO}.{' '}
            <a href={IEP_MAPA} target="_blank" rel="noopener noreferrer">
              Ver no mapa
            </a>
            .
          </li>
          <li>
            <strong>Quanto custa:</strong> nada. A entrada é franca, sem cadastro e sem plano.
          </li>
          <li>
            <strong>Como participar:</strong> é só chegar no horário. Não precisa avisar antes nem
            preparar nada.
          </li>
        </ul>
        <p>
          Ficou com alguma dúvida? O Miguel Donizete acompanha o IEP Talks e responde pelo WhatsApp.
        </p>
        <p>
          <a href={CONTATO_IEP_TALKS.whatsapp} target="_blank" rel="noopener noreferrer">
            Falar com o {CONTATO_IEP_TALKS.nome} sobre o IEP Talks
          </a>
        </p>

        <h2>E quem não está em Curitiba?</h2>
        <p>
          Tem o <strong>encontro online, toda segunda, das 20h às 21h30</strong>, direto no
          navegador. Ele também é gratuito, sem cadastro e aberto a qualquer pessoa. Tem gente que
          faz os dois: o IEP Talks no sábado e o online na segunda.
        </p>

        <h2>Por que o IEP é parceiro do ETT</h2>
        <p>
          O ETT é uma plataforma de apoio à prática do inglês: ferramentas, encontros de
          conversação e parceiros. O IEP entra como parceiro institucional e abre a casa para o
          encontro presencial. Assim, a prática da fala chega a quem prefere conversar olho no olho,
          num lugar ligado à engenharia de Curitiba há quase um século.
        </p>
        <p>
          Leia também{' '}
          <Link href="/blog/praticar-ingles-em-curitiba-gratis/">
            onde praticar inglês em Curitiba de graça
          </Link>
          , veja os <Link href="/parceiros/">outros parceiros do ETT</Link> e conheça o IEP em{' '}
          <a href="https://iep.org.br/iep-talks/" target="_blank" rel="noopener noreferrer">
            iep.org.br
          </a>
          .
        </p>
      </BlogLayout>
    </>
  )
}
