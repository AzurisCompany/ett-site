// Gerador do KIT DE DIVULGAÇÃO DE UM POST DO BLOG (regra de 03/12/2026: todo post novo do
// blog ganha um kit em /divulgacao/blog-<slug>/ com artes, textos e links de compartilhamento).
//
// Uso (a partir de webapp/):
//   node scripts/kits/build_blog_kit.mjs <slug-do-post>
// Lê a configuração em scripts/kits/blog/<slug>.mjs (copie um existente) e gera, em
// public/divulgacao/blog-<slug>/:
//   assets/  → banner.png + banner.webp (1920×1080), og-1200x630.png, feed-1080x1080.png,
//              feed-1080x1350.png, story-1080x1920.png  (HTML/CSS fotografado no Chromium)
//   index.html → a página do kit (noindex): links de compartilhamento, artes, textos
//   textos.md  → os 5 blocos de texto
// e coloca o cartão do kit em primeiro no hub (public/divulgacao/index.html), se ainda não estiver.
//
// Os links de compartilhamento usam o MESMO esquema de UTM de lib/compartilhar.ts
// (utm_source=<rede>, utm_medium=social, utm_campaign=blog-<slug>). Mudou lá, muda aqui.
// Processo e regras de copy: novoConteudo/PROCESSO-DIVULGACAO-ETT.md (seção "Kit de post do blog").
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
const require = createRequire(import.meta.url)
// Playwright da máquina do Alessandro (mesmo do gerador de logos e dos outros kits).
const { chromium } = require('/mnt/d/2026/01-enrequecimento/node_modules/playwright')

const slug = process.argv[2]
if (!slug) {
  console.error('Uso: node scripts/kits/build_blog_kit.mjs <slug-do-post>')
  process.exit(1)
}

const WEBAPP = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..')
const PUB = path.join(WEBAPP, 'public')
const cfgPath = path.join(WEBAPP, 'scripts', 'kits', 'blog', `${slug}.mjs`)
if (!fs.existsSync(cfgPath)) {
  // 1ª rodada: cria o esqueleto a partir de lib/blog-posts.ts e para, pra alguém escrever os textos.
  const posts = fs.readFileSync(path.join(WEBAPP, 'lib', 'blog-posts.ts'), 'utf8')
  const i = posts.indexOf(`slug: '${slug}'`)
  if (i < 0) {
    console.error(`Post "${slug}" não encontrado em lib/blog-posts.ts. Crie o post antes do kit.`)
    process.exit(1)
  }
  const bloco = posts.slice(i, posts.indexOf('\n  },', i))
  const campo = (n) => (bloco.match(new RegExp(`${n}:\\s*\\n?\\s*'((?:[^'\\\\]|\\\\.)*)'`)) || [])[1] || ''
  const titulo = campo('title')
  const desc = campo('description')
  const modelo = `// Configuração do kit do post /blog/${slug}/ (esqueleto gerado em ${new Date().toLocaleDateString('pt-BR')}).
// Preencha os campos marcados com TODO e rode de novo: npm run kit:blog -- ${slug}
// {URL} nos textos vira o link do post com a UTM da rede do bloco.
// Regras de copy: fato verificável, sem promessa de resultado nem prazo (PROCESSO-DIVULGACAO-ETT.md §5.1).
// Modelo preenchido: scripts/kits/blog/grupo-de-conversacao-em-ingles-para-iniciante.mjs
export default {
  titulo: ${JSON.stringify(titulo)},
  lede: ${JSON.stringify('Imagens, textos e links para divulgar o post do blog: ' + desc)},
  nota: '', // opcional: quadro de destaque no topo do kit (aceita HTML simples)
  hub: 'TODO: uma frase pro cartão na central /divulgacao/',
  arte: {
    badge: 'Blog ETT',
    chamada: 'TODO: chamada curta da arte (até ~8 palavras)',
    subtitulo: 'TODO: uma linha de apoio',
    imagens: [], // até 2 telas/fotos de public/, ex.: 'images/blog/minha-tela.webp'
    rodape: 'Leia no blog · englishtalktime.com.br/blog',
  },
  links: [], // links extras na seção 03, ex.: ['Agenda', 'https://englishtalktime.com.br/agenda/']
  textos: {
    linkedin: \`TODO (2–4 parágrafos; termina com {URL} e 4–5 hashtags)\`,
    instagram: \`TODO (gancho, 1 parágrafo, "link na bio", hashtags)\`,
    whatsapp: \`TODO (2–4 linhas com {URL})\`,
    x: \`TODO (até 280 caracteres; a URL conta 23) {URL}\`,
    repost: \`TODO (1ª pessoa, pronto pra um parceiro colar) {URL}\`,
  },
}
`
  fs.mkdirSync(path.dirname(cfgPath), { recursive: true })
  fs.writeFileSync(cfgPath, modelo)
  console.log(`Esqueleto criado: scripts/kits/blog/${slug}.mjs`)
  console.log('Preencha os TODO e rode de novo: npm run kit:blog -- ' + slug)
  process.exit(0)
}
const cfg = (await import(pathToFileURL(cfgPath).href)).default
if (JSON.stringify(cfg).includes('TODO')) {
  console.error(`A configuração ainda tem TODO: scripts/kits/blog/${slug}.mjs`)
  process.exit(1)
}

const KIT = `blog-${slug}`
const DIR = path.join(PUB, 'divulgacao', KIT)
const OUT = path.join(DIR, 'assets')
fs.mkdirSync(OUT, { recursive: true })

const SITE = 'https://englishtalktime.com.br'
const postUrl = (rede) =>
  rede
    ? `${SITE}/blog/${slug}/?` +
      new URLSearchParams({ utm_source: rede, utm_medium: 'social', utm_campaign: `blog-${slug}` }).toString()
    : `${SITE}/blog/${slug}/`
const fileUrl = (p) => 'file://' + path.join(PUB, p)
const font = (w) => 'file://' + path.join(WEBAPP, 'scripts', 'fonts', `Inter-${w}.ttf`)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Textos: {URL} vira o link do post com a UTM da rede de cada bloco.
const BLOCOS = [
  ['linkedin', 'LinkedIn', 'institucional', 'linkedin'],
  ['instagram', 'Instagram', 'feed · link na bio', 'instagram'],
  ['whatsapp', 'WhatsApp / Telegram', 'encaminhável', 'whatsapp'],
  ['x', 'X / Twitter', '≤280 caracteres', 'x'],
  ['repost', 'Repost', '1ª pessoa', 'repost'],
]
const texto = (k, rede) => cfg.textos[k].trim().replaceAll('{URL}', postUrl(rede))

// X conta qualquer URL como 23 caracteres.
{
  const t = texto('x', 'x').replace(/https?:\/\/\S+/g, 'x'.repeat(23))
  if ([...t].length > 280) {
    console.error(`Texto do X com ${[...t].length} caracteres (máx. 280).`)
    process.exit(1)
  }
}

// ---------------------------------------------------------------- artes
const FORMATOS = [
  ['banner.png', 1920, 1080, 'wide'],
  ['og-1200x630.png', 1200, 630, 'wide'],
  ['feed-1080x1080.png', 1080, 1080, 'square'],
  ['feed-1080x1350.png', 1080, 1350, 'tall'],
  ['story-1080x1920.png', 1080, 1920, 'story'],
]

function arte(W, H, kind) {
  const u = W / 100 // medidas em frações da largura
  const wide = kind === 'wide'
  const imgs = (cfg.arte.imagens || []).map((p) => fileUrl(p))
  const tTitulo = { wide: 4.6, square: 6.2, tall: 7.0, story: 8.2 }[kind]
  const tSub = { wide: 1.9, square: 2.9, tall: 3.2, story: 3.8 }[kind]
  const logoW = { wide: 22, square: 30, tall: 36, story: 44 }[kind]
  const gap = { wide: 1.6, square: 2.4, tall: 3, story: 3.6 }[kind] * u
  const telas = imgs.map((src, i) => `<img class="tela t${i}" src="${src}">`).join('')
  // wide: texto à esquerda, telas à direita (posição fixa).
  // demais: coluna — logo/selo/título/sub, depois as telas ocupam o espaço que sobrar
  // (cortadas embaixo), e o rodapé fecha. Assim título comprido nunca fica sob as telas.
  const css = wide
    ? `.txt{position:absolute;left:${6 * u}px;top:${8 * u * (H / W)}px;width:${47 * u}px}
       .rod{position:absolute;left:${6 * u}px;bottom:${3.2 * u}px}
       .tela{position:absolute}
       .t0{right:${15 * u}px;top:${H * 0.08}px;height:${H * 0.84}px;z-index:2}
       .t1{right:${4 * u}px;top:${H * 0.14}px;height:${H * 0.76}px}`
    : `body{display:flex;flex-direction:column;padding:${7 * u}px ${7 * u}px ${(kind === 'story' ? 12 : 6) * u}px}
       .telas{flex:1;position:relative;overflow:hidden;margin:${gap * 1.4}px -${7 * u}px ${gap}px;min-height:0}
       .tela{position:absolute;top:${2 * u}px;width:${kind === 'square' ? 34 : 40}%}
       .t0{left:${kind === 'square' ? 14 : 9}%;z-index:2}
       .t1{left:${kind === 'square' ? 50 : 51}%;top:${6 * u}px}`
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;font-weight:600;src:url(${font(600)})}
@font-face{font-family:Inter;font-weight:800;src:url(${font(800)})}
*{box-sizing:border-box;margin:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{font-family:Inter;color:#fff;position:relative;
  background:radial-gradient(${W * 0.9}px ${H * 0.8}px at 25% 35%, #162B4E 0%, #0A1630 70%)}
body:after{content:'';position:absolute;left:0;right:0;bottom:0;height:${Math.max(8, H * 0.012)}px;background:#D72229}
.logo{width:${logoW * u}px;display:block}
.badge{display:inline-block;margin-top:${gap * 1.3}px;background:#D72229;color:#fff;font-weight:800;
  font-size:${wide ? 1.3 * u : 2.3 * u}px;letter-spacing:.12em;text-transform:uppercase;border-radius:999px;padding:.45em 1.1em}
h1{font-weight:800;font-size:${tTitulo * u}px;line-height:1.08;letter-spacing:-.02em;margin-top:${gap}px}
p{font-weight:600;color:#F05A60;font-size:${tSub * u}px;line-height:1.3;margin-top:${gap * 0.8}px}
.rod{font-weight:600;color:#A8B0C0;font-size:${wide ? 1.4 * u : 2.6 * u}px}
.tela{border-radius:${1.4 * u}px;box-shadow:0 ${1.5 * u}px ${4 * u}px rgba(0,0,0,.55)}
${css}
</style></head><body>
<div class="txt">
  <img class="logo" src="${fileUrl('images/ett-logo-institucional-negativa.svg')}">
  <span class="badge">${esc(cfg.arte.badge || 'Blog ETT')}</span>
  <h1>${esc(cfg.arte.chamada)}</h1>
  <p>${esc(cfg.arte.subtitulo)}</p>
</div>
<div class="telas">${telas}</div>
<div class="rod">${esc(cfg.arte.rodape || 'Leia no blog · englishtalktime.com.br/blog')}</div>
</body></html>`
}

const browser = await chromium.launch()
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kit-blog-'))
for (const [nome, W, H, kind] of FORMATOS) {
  const page = await browser.newPage({ viewport: { width: W, height: H } })
  const f = path.join(tmp, `${nome}.html`)
  fs.writeFileSync(f, arte(W, H, kind))
  await page.goto('file://' + f)
  await page.waitForLoadState('networkidle')
  await page.screenshot({ path: path.join(OUT, nome) })
  await page.close()
  console.log('arte', nome)
}
await browser.close()
// Chromium não exporta webp: banner.webp sai pelo PIL.
execFileSync('python3', [
  '-c',
  `from PIL import Image; Image.open(${JSON.stringify(path.join(OUT, 'banner.png'))}).convert('RGB').save(${JSON.stringify(path.join(OUT, 'banner.webp'))},'WEBP',quality=86,method=6)`,
], { stdio: ['ignore', 'ignore', 'ignore'] })

// ---------------------------------------------------------------- links de compartilhamento
const e = encodeURIComponent
const share = [
  ['WhatsApp', `https://wa.me/?text=${e(texto('whatsapp', 'whatsapp'))}`],
  ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${e(postUrl('linkedin'))}`],
  ['X', `https://twitter.com/intent/tweet?text=${e(texto('x', 'x'))}`],
  ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${e(postUrl('facebook'))}`],
  ['Telegram', `https://t.me/share/url?url=${e(postUrl('telegram'))}&text=${e(cfg.titulo)}`],
]

// ---------------------------------------------------------------- textos.md
fs.writeFileSync(
  path.join(DIR, 'textos.md'),
  `# Textos — ${cfg.titulo}

Kit: ${SITE}/divulgacao/${KIT}/
Post: ${postUrl()}
Gerado por \`node scripts/kits/build_blog_kit.mjs ${slug}\` (fonte: \`scripts/kits/blog/${slug}.mjs\`).
Cada link leva a UTM da rede (utm_campaign=blog-${slug}).

Regra de copy: fato verificável, sem promessa de resultado nem prazo.

${BLOCOS.map(([k, nome, , rede]) => `---\n\n## ${nome}\n\n${texto(k, rede)}\n`).join('\n')}
---

## Links de compartilhamento

${share.map(([n, h]) => `- ${n}: ${h}`).join('\n')}
- Link pra copiar: ${postUrl('copia')}
`,
)

// ---------------------------------------------------------------- index.html
const artes = [
  ['banner.png', 'Banner 16:9', '1920×1080', 'banner.webp'],
  ['og-1200x630.png', 'Prévia de link', '1200×630'],
  ['feed-1080x1080.png', 'Feed 1:1', '1080×1080'],
  ['feed-1080x1350.png', 'Feed 4:5', '1080×1350'],
  ['story-1080x1920.png', 'Story 9:16', '1080×1920'],
]
const html = `<!doctype html>
<!--
  ETT — KIT DE DIVULGAÇÃO DO POST: ${cfg.titulo}
  GERADO por webapp/scripts/kits/build_blog_kit.mjs a partir de webapp/scripts/kits/blog/${slug}.mjs.
  Não editar à mão: mude a configuração e rode o script de novo.
  noindex de propósito (kit é material de trabalho, fora do sitemap).
-->
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Kit de divulgação — ${esc(cfg.titulo)} · Blog ETT</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
  :root{--bg:#0A1630;--panel:#0E1D3C;--panel2:#132649;--border:#24395F;--text:#F3F5F9;--muted:#A8B0C0;--red:#D72229;--red-soft:#F05A60}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--text);font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.55;-webkit-font-smoothing:antialiased}
  a{color:var(--red-soft)}
  .wrap{max-width:1060px;margin:0 auto;padding:0 20px}
  header{border-bottom:1px solid var(--border);background:radial-gradient(900px 320px at 90% -10%, rgba(215,34,41,.22), transparent 60%),linear-gradient(180deg,#0E1D3C,#0A1630)}
  .top{display:flex;align-items:center;gap:16px;padding:22px 0}
  .top img{height:38px}
  .top span{font-size:13px;color:var(--muted);letter-spacing:.14em;text-transform:uppercase;font-weight:700}
  .badge{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#fff;background:var(--red);border-radius:999px;padding:6px 14px}
  h1{font-size:clamp(26px,4vw,40px);line-height:1.12;margin:16px 0 10px;font-weight:800;letter-spacing:-.02em}
  .lede{color:var(--muted);max-width:64ch;margin:0 0 26px}
  h2{font-size:20px;margin:40px 0 6px;font-weight:800}
  h2 .n{color:var(--red-soft);font-size:13px;letter-spacing:.14em;display:block;margin-bottom:6px}
  .hint{color:var(--muted);font-size:14px;margin:0 0 18px;max-width:72ch}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:16px}
  .art{background:var(--panel);border:1px solid var(--border);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}
  .art .ph{background:#071025;display:flex;align-items:center;justify-content:center;min-height:150px;padding:10px}
  .art .ph img{max-width:100%;max-height:230px;display:block;border-radius:6px}
  .art .meta{padding:12px 14px 14px;border-top:1px solid var(--border)}
  .art .meta strong{display:block;font-size:14px}
  .art .meta small{display:block;color:var(--muted);font-size:12px;margin-top:2px}
  .btn{display:inline-block;margin-top:10px;background:var(--red);color:#fff;font-weight:800;font-size:13px;text-decoration:none;border:0;border-radius:8px;padding:9px 14px;cursor:pointer;font-family:inherit}
  .btn.ghost{background:transparent;color:var(--text);border:1px solid var(--border)}
  .btn:hover{filter:brightness(1.1)}
  .links{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}
  .url{display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:10px 14px;margin-top:14px}
  .url code{color:#E5E9F2;font-size:13px;word-break:break-all;flex:1}
  .url .btn{margin-top:0}
  .txt{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:16px 18px;margin-bottom:16px}
  .txt .head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}
  .txt .head em{color:var(--muted);font-style:normal;font-size:12.5px;flex:1}
  .txt .head .btn{margin-top:0}
  pre{white-space:pre-wrap;word-wrap:break-word;background:var(--panel2);border:1px solid var(--border);border-radius:10px;padding:14px;margin:0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13.5px;color:#E5E9F2}
  .nota{background:rgba(168,169,172,.08);border:1px solid rgba(168,169,172,.3);border-radius:12px;padding:14px 16px;color:#E5E7EB;font-size:14px;margin:0 0 26px;max-width:72ch}
  footer{border-top:1px solid var(--border);margin-top:56px;padding:26px 0 60px;color:var(--muted);font-size:13px}
</style>
</head>
<body>
<header><div class="wrap">
  <div class="top"><img src="/images/ett-logo-horizontal-negativa.svg" alt="English Talk Time"><span>Kit de divulgação · Blog</span></div>
  <span class="badge">Post do blog</span>
  <h1>${esc(cfg.titulo)}</h1>
  <p class="lede">${esc(cfg.lede)}</p>
  ${cfg.nota ? `<div class="nota">${cfg.nota}</div>` : ''}
</div></header>

<div class="wrap">
  <h2><span class="n">01</span>Imagens</h2>
  <p class="hint">Composições do ETT com a chamada do post. Baixe a arte feita para cada rede: o 4:5 tem mais alcance no feed do Instagram; o 9:16 é pro story.</p>
  <div class="grid">
    ${artes
      .map(
        ([f, nome, tam, extra]) => `<div class="art"><div class="ph"><img src="./assets/${f}" alt=""></div>
      <div class="meta"><strong>${nome}</strong><small>${tam}</small>
        <a class="btn" href="./assets/${f}" download>Baixar PNG</a>${extra ? `\n        <a class="btn ghost" href="./assets/${extra}" download>WebP</a>` : ''}</div></div>`,
      )
      .join('\n    ')}
  </div>

  <h2><span class="n">02</span>Textos para redes</h2>
  <p class="hint">Copie e publique. Cada texto já tem o link do post com a marcação da rede. As mesmas versões estão em <a href="./textos.md" target="_blank">textos.md</a>.</p>
  ${BLOCOS.map(
    ([k, nome, obs, rede], i) => `<div class="txt"><div class="head"><strong>${nome}</strong><em>${obs}</em>
    <button class="btn" data-copy="t${i + 1}">Copiar</button></div><pre id="t${i + 1}">${esc(texto(k, rede))}</pre></div>`,
  ).join('\n  ')}
  <h2><span class="n">03</span>Links</h2>
  <p class="hint">Um clique abre a rede já com o post (os mesmos botões estão no post, no blog). Cada link leva uma marcação (UTM) pra sabermos de onde veio a visita. Pra prévia de link, compartilhe sempre o <b>post</b>, nunca esta página (ela é <code>noindex</code>).</p>
  <div class="links">
    ${share.map(([n, h]) => `<a class="btn" href="${esc(h)}" target="_blank" rel="noopener">Compartilhar no ${n} ↗</a>`).join('\n    ')}
  </div>
  <div class="url"><code id="link">${esc(postUrl('copia'))}</code><button class="btn" data-copy="link">Copiar link</button></div>
  <div class="nota" style="margin-top:16px"><b>WhatsApp sem imagem?</b> A prévia (imagem + título) é montada pelo aparelho de quem envia, enquanto a mensagem é escrita: espere o cartão aparecer acima do texto antes de enviar. Se enviar antes, vai só o link. Pra garantir a imagem: no celular, use o botão <b>Enviar com imagem</b> do post (anexa a arte), ou baixe o <b>Feed 1:1</b> aqui e mande junto com o texto do WhatsApp.</div>
  <div class="links" style="margin-top:16px">
    <a class="btn ghost" href="${esc(postUrl())}" target="_blank" rel="noopener">O post no blog →</a>
    ${(cfg.links || []).map(([n, h]) => `<a class="btn ghost" href="${esc(h)}" target="_blank" rel="noopener">${esc(n)} →</a>`).join('\n    ')}
    <a class="btn ghost" href="/divulgacao/" target="_blank">Todos os kits →</a>
  </div>
</div>

<footer><div class="wrap">ETT · English Talk Time — material de divulgação. Kit gerado em ${new Date().toLocaleDateString('pt-BR')}.</div></footer>
<script>
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var txt = document.getElementById(b.dataset.copy).innerText;
      var done = function () { var o = b.textContent; b.textContent = 'Copiado ✓'; setTimeout(function () { b.textContent = o }, 1600) };
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(txt).then(done) }
      else { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done() } catch (e) { alert('Selecione e copie manualmente.') } document.body.removeChild(ta) }
    });
  });
</script>
</body>
</html>
`
fs.writeFileSync(path.join(DIR, 'index.html'), html)

// ---------------------------------------------------------------- cartão no hub
const hubPath = path.join(PUB, 'divulgacao', 'index.html')
let hub = fs.readFileSync(hubPath, 'utf8')
if (!hub.includes(`href="./${KIT}/"`)) {
  const marca = '<!-- ↓ kit mais novo sempre em primeiro -->'
  if (!hub.includes(marca)) throw new Error('Marcador do hub não encontrado')
  const card = `${marca}
    <a class="card" href="./${KIT}/">
      <div class="thumb"><img src="./${KIT}/assets/og-1200x630.png" alt=""></div>
      <div class="body">
        <span class="b b-blue">Blog</span>
        <h2>${esc(cfg.titulo)}</h2>
        <p>${esc(cfg.hub)}</p>
        <span class="date">Criado em ${new Date().toLocaleDateString('pt-BR')}</span>
      </div>
    </a>
`
  hub = hub.replace(marca, card)
  fs.writeFileSync(hubPath, hub)
  console.log('cartão adicionado ao hub')
}
console.log(`Kit pronto: public/divulgacao/${KIT}/`)
