import type { Metadata } from 'next'
import Link from 'next/link'
import BlogLayout from '@/components/BlogLayout'
import { getBlogPost } from '@/lib/blog-posts'
import { DESAFIO_WHATSAPP } from '@/lib/desafio'

/* Etapa 3 do plano de SEO com foco em conversação (PLANO-SEO-CONVERSACAO-2026-12-03.md).
   Fatos do encontro conferidos em app/online/page.tsx e app/conversacao/page.tsx
   (sala do ETT Speak no navegador, nome e e-mail na entrada, 1h30, as 4 etapas);
   ferramentas citadas só as "disponivel" de lib/ferramentas.ts. Sem promessa de resultado. */

const SLUG = 'grupo-de-conversacao-em-ingles-para-iniciante'
const SITE_URL = 'https://englishtalktime.com.br'
const ORG_ID = `${SITE_URL}/#organization`
const post = getBlogPost(SLUG)!

export const metadata: Metadata = {
  title: `${post.title} | Blog ETT`,
  description: post.description,
  keywords: [
    'grupo de conversação em inglês para iniciante',
    'grupo de conversação em inglês',
    'primeiro encontro de conversação em inglês',
    'conversação em inglês para iniciantes',
    'medo de falar inglês',
    'frases para ganhar tempo em inglês',
    'conversação em inglês online',
  ],
  alternates: { canonical: `/blog/${SLUG}/` },
  openGraph: {
    type: 'article',
    locale: 'pt_BR',
    title: post.title,
    description: post.description,
    url: `${SITE_URL}/blog/${SLUG}/`,
    publishedTime: `${post.date}T09:00:00-03:00`,
    authors: ['DSSBR & GUBigData IA'],
    images: [{ url: '/images/og-ett-2026.png', width: 1200, height: 630, alt: post.title }],
  },
}

const frases = [
  { en: 'Could you say that again, please?', pt: 'Pode repetir, por favor?' },
  { en: 'Sorry, could you speak a bit slower?', pt: 'Desculpe, pode falar um pouco mais devagar?' },
  { en: 'How do you say “…” in English?', pt: 'Como se diz “…” em inglês?' },
  { en: 'Let me think for a second…', pt: 'Deixa eu pensar um segundo…' },
  { en: 'What I mean is…', pt: 'O que eu quero dizer é…' },
  { en: 'I’m not sure how to say this, but…', pt: 'Não sei bem como dizer isso, mas…' },
  { en: 'Sorry, I lost my train of thought.', pt: 'Desculpe, perdi o fio da meada.' },
  { en: 'That’s a good question. I think…', pt: 'Boa pergunta. Eu acho que…' },
]

const faq = [
  {
    pergunta: 'Iniciante pode participar de grupo de conversação em inglês?',
    resposta:
      'Pode. Os encontros do ETT são abertos a qualquer nível. Eles rendem mais a partir do básico-intermediário (A2), quando você já monta frases simples, mas quem está começando também aproveita ouvindo, respondendo perguntas curtas e usando frases prontas pra ganhar tempo.',
  },
  {
    pergunta: 'Preciso me inscrever ou pagar pro encontro online?',
    resposta:
      'Não. O encontro online de segunda, das 20h às 21h30, é gratuito e sem inscrição. No horário, você abre a sala do ETT Speak no navegador e informa nome e e-mail na entrada.',
  },
  {
    pergunta: 'Quantas pessoas tem no grupo?',
    resposta:
      'Os grupos de conversa são de 3 a 8 pessoas, e parte do encontro acontece em duplas ou trios, pra todo mundo ter tempo de falar.',
  },
  {
    pergunta: 'E se eu não entender o que estão falando?',
    resposta:
      'É normal no começo. Pedir pra repetir ou falar mais devagar faz parte da conversa e é, em si, prática de inglês. Ninguém espera que você entenda tudo.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog/` },
        { '@type': 'ListItem', position: 3, name: post.category, item: `${SITE_URL}/blog/${SLUG}/` },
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
      keywords: 'grupo de conversação em inglês, iniciante, primeiro encontro, conversação em inglês online',
      image: `${SITE_URL}/images/og-ett-2026.png`,
      wordCount: 1100,
      articleSection: post.category,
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

export default function Post() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BlogLayout post={post}>
        <p>
          Você já decidiu que precisa falar mais inglês. Achou um grupo de conversação, marcou na agenda… e
          na hora de entrar bate a dúvida: <em>e se eu travar? e se todo mundo falar melhor que eu? e se eu
          não entender nada?</em>
        </p>
        <p>
          Quase todo mundo sente isso antes do primeiro encontro. E quase sempre o medo é maior que o
          encontro. Pra tirar o mistério, este post mostra, passo a passo, como é a primeira vez num grupo de
          conversação do English Talk Time: o que você precisa antes, o que acontece durante, as frases que
          salvam quando a palavra some e o que fazer depois.
        </p>

        <h2>Antes de entrar: o que você precisa</h2>
        <p>Menos do que parece. Pro encontro online de segunda, das 20h às 21h30:</p>
        <ul>
          <li>
            <strong>Um navegador.</strong> A sala é a do ETT Speak e abre direto no computador ou no celular,
            sem instalar nada.
          </li>
          <li>
            <strong>Nome e e-mail.</strong> É o que a sala pede na entrada. Não tem conta pra criar, inscrição
            nem pagamento.
          </li>
          <li>
            <strong>Um fone com microfone</strong> e um canto mais quieto da casa. Ajuda você a ouvir e evita
            eco pros outros.
          </li>
          <li>
            <strong>Uns minutos de aquecimento</strong>, se quiser: ouvir um podcast curto ou falar sozinho
            sobre o seu dia, em inglês, antes de entrar. O cérebro chega já no idioma.
          </li>
        </ul>
        <p>
          A data e o link estão na <Link href="/agenda/">agenda</Link> e na página do{' '}
          <Link href="/online/">encontro online</Link>.
        </p>

        <h2>Como é o encontro, do começo ao fim</h2>
        <p>
          São 1h30 de conversa em grupos de 3 a 8 pessoas. Todo encontro segue o mesmo roteiro, então na
          segunda vez você já sabe o que vem:
        </p>
        <ol>
          <li>
            <strong>Warm-up.</strong> Apresentações rápidas, um quebra-gelo e algumas palavras-chave do tema.
            Ninguém precisa fazer discurso: nome, de onde fala e uma coisa sobre você já basta.
          </li>
          <li>
            <strong>Tema do dia.</strong> Uma situação do dia a dia ou do trabalho: apresentar-se, viagem,
            reunião, entrevista, opinião sobre um assunto.
          </li>
          <li>
            <strong>Pares.</strong> Conversa em duplas ou trios. É aqui que você mais fala, e é aqui que o
            nervosismo costuma passar: não tem palco nem plateia.
          </li>
          <li>
            <strong>Fechamento.</strong> Volta pro grupo: o que funcionou, palavras e expressões que apareceram
            e o tema da próxima semana.
          </li>
        </ol>

        <h2>E se eu travar? Frases pra ganhar tempo</h2>
        <p>
          Travar faz parte. A diferença entre quem trava e fica em silêncio e quem trava e continua é ter
          algumas frases prontas. Deixe estas à mão no primeiro encontro:
        </p>
        <ul>
          {frases.map((f) => (
            <li key={f.en}>
              <strong lang="en">{f.en}</strong> ({f.pt})
            </li>
          ))}
        </ul>
        <p>
          Pedir pra repetir não é sinal de fraqueza. Em conversa de verdade, até entre nativos, as pessoas
          pedem esclarecimento o tempo todo. Num grupo de conversação isso é, literalmente, o exercício.
        </p>

        <h2>Três erros comuns na primeira vez</h2>
        <ul>
          <li>
            <strong>Esperar a frase perfeita.</strong> Enquanto você monta a frase inteira na cabeça, a
            conversa já foi. Fale a versão simples, mesmo com erro. O grupo entende.
          </li>
          <li>
            <strong>Traduzir tudo do português.</strong> Prefira as palavras que você já tem em inglês, mesmo
            que a frase saia mais curta. Se faltar uma palavra, descreva:{' '}
            <em lang="en">&quot;the thing you use to…&quot;</em>.
          </li>
          <li>
            <strong>Sair nos primeiros minutos.</strong> O começo é a parte mais tensa. Fique até as conversas em
            pares: é onde o encontro fica mais leve.
          </li>
        </ul>

        <h2>Ainda sou muito iniciante. Vale a pena?</h2>
        <p>
          Qualquer nível pode participar. O encontro rende mais a partir do básico-intermediário (A2), quando
          você já monta frases simples. Se você está antes disso, dá pra entrar ouvindo, respondendo perguntas
          curtas e usando as frases acima, e ir preparando o terreno entre um encontro e outro.
        </p>
        <p>
          Duas ferramentas do ETT Player ajudam nisso. O{' '}
          <Link href="/ferramentas/level-check/">Level Check</Link> estima o seu nível a partir de uma lista
          de cerca de 3.000 palavras frequentes e mostra o que falta. O{' '}
          <Link href="/ferramentas/daily/">Daily</Link> tem cartões de conversa e pitch cronometrado: você
          responde falando e o app transcreve, um bom ensaio antes da segunda-feira.
        </p>

        <h2>Depois do primeiro encontro</h2>
        <p>
          O mais importante é voltar na semana seguinte. Um encontro solto ajuda a perder o medo; o hábito
          semanal é o que mantém o inglês em uso.
        </p>
        <p>
          Se quiser praticar também entre um encontro e outro, o{' '}
          <a href={DESAFIO_WHATSAPP} target="_blank" rel="noopener noreferrer">
            Desafio de 7 dias
          </a>{' '}
          é gratuito: uma ferramenta do ETT Player por dia, uns 15 minutos, com o Miguel acompanhando pelo
          WhatsApp. E se estiver em dúvida entre continuar no grupo, ter aula com um professor ou praticar com
          um plano, a gente comparou os formatos em{' '}
          <Link href="/aula-de-conversacao-em-ingles/">aula de conversação em inglês</Link>.
        </p>

        <h2>Perguntas frequentes</h2>
        {faq.map((f) => (
          <div key={f.pergunta}>
            <h3>{f.pergunta}</h3>
            <p>{f.resposta}</p>
          </div>
        ))}

        <p>
          Leia também:{' '}
          <Link href="/blog/como-destravar-conversacao-em-ingles/">
            como destravar a conversação em inglês quando você entende, mas trava na hora de falar
          </Link>
          .
        </p>
      </BlogLayout>
    </>
  )
}
