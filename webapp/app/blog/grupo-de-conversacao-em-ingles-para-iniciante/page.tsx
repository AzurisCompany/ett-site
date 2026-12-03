import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import BlogLayout from '@/components/BlogLayout'
import { getBlogPost } from '@/lib/blog-posts'
import { DESAFIO_WHATSAPP } from '@/lib/desafio'

/* Etapa 3 do plano de SEO com foco em conversação (PLANO-SEO-CONVERSACAO-2026-12-03.md).
   Fatos do encontro conferidos em app/online/page.tsx e app/conversacao/page.tsx
   (sala do ETT Speak no navegador, nome e e-mail na entrada, 1h30, as 4 etapas);
   Daily conferido em lib/ferramentas-paginas.ts + telas enviadas pelo Alessandro (03/12/2026);
   demo pública em DAILY_DEMO;
   ferramentas citadas só as "disponivel" de lib/ferramentas.ts. Sem promessa de resultado. */

const SLUG = 'grupo-de-conversacao-em-ingles-para-iniciante'
const SITE_URL = 'https://englishtalktime.com.br'
const ORG_ID = `${SITE_URL}/#organization`
const post = getBlogPost(SLUG)!
/* Versão demo do Daily, aberta, indicada pelo Alessandro em 03/12/2026. */
const DAILY_DEMO = 'https://ett-daily.vercel.app/'
const OG_IMAGE = '/images/blog/primeiro-encontro-og.jpg'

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
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: post.title }],
  },
  // Sem isto o X herda o cartão genérico do layout (twitter:* não deriva do openGraph do post).
  twitter: {
    card: 'summary_large_image',
    title: post.title,
    description: post.description,
    images: [OG_IMAGE],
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
      image: `${SITE_URL}${OG_IMAGE}`,
      wordCount: 1500,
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

        <h2>Ensaie antes com o Daily, a ferramenta de fala do ETT</h2>
        <p>
          A melhor forma de chegar tranquilo no primeiro encontro é já ter respondido, em voz alta, as
          perguntas que vão aparecer lá. É isso que o <Link href="/ferramentas/daily/">Daily</Link> faz. Ele é
          a versão digital do planner de prática do ETT e traz os cartões <strong lang="en">“Tell me
          about…”</strong>: 16 temas de conversa, 8 pessoais e 8 profissionais, do tipo que surge no warm-up
          e no tema do dia.
        </p>
        <figure className="my-8">
          <Image
            src="/images/blog/daily-tell-me-about.webp"
            alt="Tela do Daily com os cartões Tell Me About: trilha Personal (Tell me your name and a hobby you love, Tell me about your weekend, Tell me about where you live…) e trilha Professional (Tell me your role and what you do, Tell me about your last project…), de 1 a 21 minutos"
            width={912}
            height={1247}
            className="w-full max-w-xl mx-auto h-auto rounded-2xl border border-surface-line shadow-md"
          />
          <figcaption className="text-center text-sm text-ink-muted mt-3">
            Os cartões “Tell me about…” do Daily: trilha pessoal e trilha profissional, com o tempo de fala
            crescendo de 1 a 21 minutos.
          </figcaption>
        </figure>
        <p>Cada cartão funciona como um ensaio guiado:</p>
        <ul>
          <li>
            <strong>Uma pergunta e um tempo.</strong> <em lang="en">“Tell me your name and a hobby you
            love”</em> em 1 minuto; <em lang="en">“Walk me through your responsibilities”</em> em 2. O tempo
            vai aumentando de um cartão pro outro.
          </li>
          <li>
            <strong>Abertura e pontos principais.</strong> O cartão divide a resposta em começo e
            desenvolvimento, com o tempo sugerido pra cada parte.
          </li>
          <li>
            <strong>Word Bank.</strong> Antes de falar, você anota até 6 palavras-chave que quer usar.
          </li>
          <li>
            <strong>Start Talk.</strong> Você aperta o botão, fala até o cronômetro acabar e o app transcreve o
            que você disse, pra você reler e ouvir de novo.
          </li>
        </ul>
        <figure className="my-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <Image
              src="/images/blog/daily-cartao-pessoal.webp"
              alt="Cartão 01 da trilha pessoal do Daily: Tell me your name and a hobby you love, 1 minuto, com abertura, pontos principais, botão Start Talk e Word Bank"
              width={651}
              height={1202}
              className="w-full h-auto rounded-2xl border border-surface-line shadow-md"
            />
            <Image
              src="/images/blog/daily-cartao-profissional.webp"
              alt="Cartão 03 da trilha profissional do Daily: Walk me through your responsibilities, 2 minutos, com abertura, pontos principais, botão Start Talk e Word Bank"
              width={651}
              height={1224}
              className="w-full h-auto rounded-2xl border border-surface-line shadow-md"
            />
          </div>
          <figcaption className="text-center text-sm text-ink-muted mt-3">
            Um cartão da trilha pessoal e um da profissional: pergunta, tempo, Word Bank e o botão pra falar.
          </figcaption>
        </figure>
        <p>
          <strong>Sugestão pro primeiro encontro:</strong> faça os cartões 01 e 02 da trilha pessoal (nome,
          hobby e fim de semana, 1 minuto cada). É praticamente o que você vai responder no warm-up. Se usa
          inglês no trabalho, faça também o 01 da profissional: <em lang="en">“Tell me your role and what you
          do.”</em>
        </p>
        <p>
          Não precisa criar conta: o que você grava fica salvo no próprio aparelho. Funciona no celular, e a
          interface é em inglês.
        </p>
        <p className="flex flex-col sm:flex-row gap-3">
          <a
            href={DAILY_DEMO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-red-deep !text-white font-bold text-sm !no-underline hover:bg-brand-red-deep/90 transition-all"
          >
            Testar o Daily agora
          </a>
          <Link
            href="/ferramentas/daily/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-surface-line !text-ink font-semibold text-sm !no-underline hover:border-brand-red/40 transition-all"
          >
            Ver tudo o que o Daily faz
          </Link>
        </p>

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
          Além dos cartões do Daily, o{' '}
          <Link href="/ferramentas/level-check/">Level Check</Link> ajuda: ele estima o seu nível a partir de
          uma lista de cerca de 3.000 palavras frequentes e mostra o que falta.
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
          é gratuito: uma ferramenta do ETT Player por dia (o Daily é uma delas), uns 15 minutos, com o Miguel acompanhando pelo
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
