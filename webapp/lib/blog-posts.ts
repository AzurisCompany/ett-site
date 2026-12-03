export interface BlogPostMeta {
  slug: string
  title: string
  description: string
  excerpt: string
  date: string // YYYY-MM-DD
  readMinutes: number
  category: string
  tags: string[]
  /**
   * Post de evento que já aconteceu (YYYY-MM-DD do evento). O post continua no ar,
   * ganha a faixa "Evento realizado em dd/mm/aaaa", desce pro fim da listagem e sai
   * do "Continue lendo".
   */
  realizado?: string
  /** Imagem do cartão na listagem do blog (ex.: foto do professor parceiro). */
  cardImage?: string
  /** Legenda abaixo da imagem do cartão (também usada como alt). */
  cardImageLabel?: string
  /** Imagem de topo do post (2:1, ex.: 1600×800 webp), logo abaixo do título. */
  heroImage?: string
  heroImageAlt?: string
  /**
   * Imagem de compartilhamento (1200×630, JPEG/PNG — nunca webp): a mesma do og:image do post.
   * Vai anexada no botão "Enviar com imagem" (compartilhamento nativo do celular). Sem ela,
   * usa /images/og-ett-2026.png.
   */
  shareImage?: string
}

export const blogPosts: BlogPostMeta[] = [
  {
    slug: 'grupo-de-conversacao-em-ingles-para-iniciante',
    title: 'Grupo de Conversação em Inglês para Iniciante: Como É o Primeiro Encontro',
    description:
      'Vai entrar num grupo de conversação em inglês pela primeira vez? Veja o que precisa antes, como o encontro funciona, como ensaiar as perguntas com o Daily do ETT e frases pra quando travar. Online, gratuito e em grupos de 3 a 8 pessoas.',
    excerpt:
      'O medo do primeiro encontro costuma ser maior que o encontro. Aqui está, passo a passo, o que acontece numa conversação em grupo do ETT, o que levar e as frases que salvam quando a palavra some.',
    date: '2026-12-03',
    readMinutes: 6,
    category: 'Conversação',
    tags: ['grupo de conversação', 'iniciante', 'primeiro encontro', 'conversação em inglês online', 'Daily'],
    cardImage: '/images/blog/primeiro-encontro-card.webp',
    heroImage: '/images/blog/primeiro-encontro-topo.webp',
    shareImage: '/images/blog/primeiro-encontro-og.jpg',
    heroImageAlt:
      'English Talk Time: seu primeiro encontro de conversação em inglês. Ensaie antes com o Daily do ETT, com cartões de conversa como "Tell me your name and a hobby you love".',
  },
  {
    slug: 'iep-talks-conversacao-ingles-engenharia',
    title:
      'IEP Talks: conversação em inglês com foco em engenharia, todo sábado no Instituto de Engenharia do Paraná',
    description:
      'O IEP Talks é o encontro presencial de conversação em inglês do ETT, promovido pelo Instituto de Engenharia do Paraná: todo sábado, das 10h às 12h, no IEP (Rua Emiliano Perneta, 174, Curitiba), com leitura guiada, vocabulário técnico e discussão. Gratuito, sem cadastro e aberto a qualquer nível.',
    excerpt:
      'Todo sábado de manhã, o Instituto de Engenharia do Paraná vira uma sala de conversação em inglês com temas de engenharia: leitura guiada, vocabulário técnico e discussão em pequenos grupos. Gratuito, sem cadastro e aberto a qualquer pessoa.',
    date: '2026-12-01',
    readMinutes: 4,
    category: 'Parcerias',
    tags: ['IEP Talks', 'IEP', 'Curitiba', 'inglês técnico', 'engenharia', 'conversação'],
    cardImage: '/images/logoiep.jpg',
    cardImageLabel: 'IEP',
  },
  {
    slug: 'professor-parceiro-jg-franklin',
    title:
      'J.G. Franklin, professor nativo norte-americano, é o novo parceiro do ETT — com encontro aos sábados de manhã',
    description:
      'O ETT recebe seu primeiro professor parceiro: J.G. Franklin, norte-americano de Tacoma (EUA), professor de inglês há 18 anos e ator com quase 100 créditos. A partir de 05/12/2026 ele conduz um Encontro ETT de conversação online aos sábados, das 9h às 10h.',
    excerpt:
      'Norte-americano, falante nativo, 18 anos ensinando inglês e quase 100 trabalhos como ator. O J.G. Franklin chega como primeiro professor parceiro do ETT e passa a conduzir um encontro de conversação online aos sábados, das 9h às 10h, a partir de 5 de dezembro.',
    date: '2026-11-24',
    readMinutes: 4,
    category: 'Parcerias',
    tags: ['professor parceiro', 'J.G. Franklin', 'professor nativo', 'encontro online', 'conversação'],
    cardImage: '/images/parceiros/jg-franklin.webp',
    cardImageLabel: 'J.G. Franklin',
  },
  {
    slug: 'cherrytop-business-meal',
    title:
      'CherryTop Business Meal: uma hora de inglês de negócios, online e gratuita (realizado em 1º de agosto)',
    description:
      'Evento realizado. A Cherry Top, parceira que oferece as imersões divulgadas pelo ETT, fez no sábado 01/08/2026, das 12h às 13h, uma experiência online gratuita pra praticar negotiation, networking e team building em inglês.',
    excerpt:
      'Evento realizado em 1º de agosto: uma hora praticando inglês em situações de negócio — negociação, networking e trabalho em equipe. Online, gratuito, realização da Cherry Top.',
    date: '2026-07-27',
    realizado: '2026-08-01',
    readMinutes: 4,
    category: 'Encontros',
    tags: ['inglês de negócios', 'Cherry Top', 'networking', 'encontro online'],
  },
  {
    slug: 'parceria-aprendendo-ingles',
    title: 'ETT firma parceria com o Aprendendo Inglês',
    description:
      'O English Talk Time fecha parceria com o portal Aprendendo Inglês para dar aos participantes mais uma fonte confiável de conteúdo gratuito — artigos, músicas e newsletter diária — pra manter o inglês na rotina entre um encontro de conversação e outro.',
    excerpt:
      'Novidade na comunidade ETT: agora você conta com o conteúdo do Aprendendo Inglês — dicas práticas, Easy English Songs e uma newsletter diária — pra manter contato com o idioma todo dia, fora dos nossos encontros.',
    date: '2026-06-06',
    readMinutes: 3,
    category: 'Parcerias',
    tags: ['parceria', 'Aprendendo Inglês', 'rotina de estudo', 'conteúdo gratuito'],
  },
  {
    slug: 'como-destravar-conversacao-em-ingles',
    title:
      'Como Destravar a Conversação em Inglês (Quando Você Entende, Mas Trava na Hora de Falar)',
    description:
      'O bloqueio de fala em inglês não é falta de gramática — é falta de prática real e estruturada. Veja por que você trava e o que costuma ajudar a começar a falar.',
    excerpt:
      'Você estudou anos, entende um podcast, lê documentação técnica… mas na primeira reunião em inglês trava. Não é problema de vocabulário. É outra coisa — e dá pra trabalhar nisso com prática.',
    date: '2026-05-12',
    readMinutes: 8,
    category: 'Conversação',
    tags: ['destravar inglês', 'conversação', 'fala em inglês'],
  },
  {
    slug: 'praticar-ingles-em-curitiba-gratis',
    title:
      'Praticar Inglês em Curitiba de Graça: o IEP Talks, Todo Sábado às 10h (e o Online de Segunda)',
    description:
      'Onde praticar inglês em Curitiba sem pagar: o IEP Talks, encontro de conversação presencial do ETT todo sábado, das 10h às 12h, no IEP (Rua Emiliano Perneta, 174). Entrada franca, sem cadastro. E, pra quem não pode ir, o encontro online de segunda às 20h.',
    excerpt:
      'Em Curitiba sobram cursos pra estudar e faltam lugares pra praticar a fala. O IEP Talks é um deles: todo sábado de manhã, no Centro, aberto a qualquer pessoa, sem cadastro e sem pagar.',
    date: '2026-05-08',
    readMinutes: 5,
    category: 'Curitiba',
    tags: ['Curitiba', 'praticar inglês', 'conversação em inglês Curitiba'],
  },
  {
    slug: 'grupo-de-conversacao-vs-aula-particular',
    title:
      'Grupo de Conversação em Inglês vs. Aula Particular: Qual Realmente Destrava a Fala?',
    description:
      'Comparativo honesto entre grupo de conversação, aula particular 1-on-1 (Cambly, professor próprio) e apps. Onde cada um funciona — e onde não. Pra você não gastar errado.',
    excerpt:
      'Cambly, Tandem, Preply, aula com professor, conversation club, app de fluência — todo mundo promete a mesma coisa. A maioria entrega coisas diferentes. Aqui está a verdade sem patrocínio.',
    date: '2026-05-04',
    readMinutes: 9,
    category: 'Guia',
    tags: ['conversation club', 'aula particular', 'comparativo'],
  },
]

export function getBlogPost(slug: string): BlogPostMeta | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function getRelatedPosts(currentSlug: string, limit = 2): BlogPostMeta[] {
  return blogPosts.filter((p) => p.slug !== currentSlug && !p.realizado).slice(0, limit)
}
