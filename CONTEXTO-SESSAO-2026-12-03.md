# Contexto da sessão — 03/12/2026

Sessão longa: re-leitura, correção do Search Console, **plano de SEO com foco em conversação**
(3 etapas, todas no ar), **regra de duas pessoas no repo** e **kit de divulgação automático por post do blog**.
7 deploys, todos conferidos na produção.

## ⚠️ Duas regras novas (valem pra toda sessão)

1. **Duas pessoas trabalham no repo.** Antes de qualquer alteração e antes de cada deploy:
   `git fetch origin` + `git pull --ff-only` (ou `--rebase` com mudança local). O `deploy.sh` ganhou o
   **passo 0**: recusa rodar fora do `main` e **para** se o `origin/main` tiver commit que o clone não tem.
   Nunca force push. Na abertura desta sessão a cópia local estava **6 commits atrás** (posts do J.G. e do
   IEP Talks, imersões → LP da Cherry Top, Business School fora da lista; outra sessão, 24/11–02/12, sem handoff).
2. **Todo post novo do blog tem kit de divulgação** em `/divulgacao/blog-<slug>/` e **botões de compartilhar**
   no post. Gerador: `cd webapp && npm run kit:blog -- <slug>` (1ª rodada cria `scripts/kits/blog/<slug>.mjs`
   pra preencher; 2ª gera). Detalhes em `novoConteudo/PROCESSO-DIVULGACAO-ETT.md`, seção "Kit de post do blog".

## Commits (todos no `main`, publicados)

| Commit | O que mudou |
|---|---|
| `f867dc2` | **301 de verdade no `.htaccess`** (mod_rewrite): `/planos/`→`/#precos` (acabou o 403 de agosto), `/planos/conhecer/`→`/planos/adesao/`, `/en/method|schedule/`→`/en/`, `/es/metodo|agenda/`→`/es/`. Motivo: e-mail do GSC "Excluída pela tag noindex" (era o `/planos/conhecer/`, meta refresh + noindex, intencional). Faixa "Voltamos" (`AnuncioReinicio`, vencida em 30/11) apagada |
| `657f278` | **Etapa 1 do SEO**: títulos/descrições de conversação (`/conversacao/`, `/online/`, `/parceiros/`, perfil do J.G. via `tituloSeo` em `lib/professores.ts`, `/planos/adesao/`, `/desafio/`); bloco **`components/encontros/ProximoPasso.tsx`** (encontro grátis → Desafio → Ativação) em `/conversacao/`, `/online/`, `/curitiba/`, perfil do professor e todos os posts; **FAQPage** na ativação; **eventos de GA** `clique_whatsapp` (destino `desafio`/`whatsapp`), `clique_checkout` (`ativacao`/`assinatura`/`aceleracao`) e `clique_contato_parceiro` — ouvinte único em `components/Analytics.tsx`, só após aceite de cookies |
| `248b76f` | **Etapa 2**: página **`/aula-de-conversacao-em-ingles/`** (4 formatos lidos de `lib/professores.ts`, `lib/planos.ts`, `lib/desafio.ts`; FAQPage + Breadcrumb; sem framer); sitemap, rodapé "Aula de conversação" e link no `ProximoPasso` |
| `6bd6366` | **Etapa 3, post 1**: `/blog/grupo-de-conversacao-em-ingles-para-iniciante/` (com FAQPage) + regra de git pull no `CLAUDE.md` e passo 0 no `deploy.sh` |
| `810703f` | Post 1 ganhou a seção do **Daily** (cartões "Tell me about…" = as perguntas que aparecem nos encontros; demo pública **https://ett-daily.vercel.app/**), 3 telas em `public/images/blog/daily-*.webp`, **imagem de topo** (logo ETT + chamada + telas) e cartão da listagem com a logo. `BlogPostMeta` ganhou `heroImage`/`heroImageAlt` (BlogLayout renderiza) |
| `99f3264` | **Kit automático por post** (`scripts/kits/build_blog_kit.mjs`, `npm run kit:blog`), **botões de compartilhar em todo post** (`components/blog/CompartilharPost.tsx` + `lib/compartilhar.ts`, UTM `utm_campaign=blog-<slug>`) e o kit do post 1 em `/divulgacao/blog-grupo-de-conversacao-em-ingles-para-iniciante/` |
| `ed5ef2b` | Este handoff |
| `baff64b` | Botão **"Enviar com imagem"** (compartilhamento nativo com a arte anexada, só celular), campo `shareImage`, bloco `twitter` no post e aviso de prévia do WhatsApp no kit (ver adendo) |

## Plano de SEO com foco em conversação

Arquivo: **`PLANO-SEO-CONVERSACAO-2026-12-03.md`** (decisões tomadas por perguntas interativas).
Resumo: conversão = encontro grátis → Desafio de 7 dias (Miguel) → Ativação R$ 97; "aula de conversação em
inglês" liberado (sempre como aula dos professores parceiros; "curso" e "aulas de inglês" amplo não);
geografia = online, Brasil todo; aulas do J.G. **sem preço** (só contato pela LP do CRM); Alessandro revisa
**no ar** (publicar quando ele disser "pode fazer").

- ✅ Etapa 1, ✅ Etapa 2, ✅ Etapa 3 post 1.
- ⏳ **Etapa 3 post 2: "Como praticar conversação com nativo"** — combinado pra **depois do 1º encontro do
  J.G. (sábado 05/12)**. Perguntar ao Alessandro como foi antes de escrever. Lembrar: post novo = kit novo.
- Fora desta rodada: Perfil da Empresa no Google (IEP Talks), página "professor nativo" (esperar 2º/3º
  professor), `/ingles-para-tech/`.

## Kit de post do blog — como funciona

- Modelo de página indicado pelo Alessandro: `dssbr.com.br/divulgacao/jose-motta-palestrante/` →
  **01 Imagens → 02 Textos para redes → 03 Links**, com quadro de destaque no topo.
- Configuração por post: `webapp/scripts/kits/blog/<slug>.mjs` (titulo, lede, nota, hub, arte{badge,
  chamada, subtitulo, imagens[], rodape}, links[], textos{linkedin, instagram, whatsapp, x, repost} com `{URL}`).
- Artes: HTML/CSS no Chromium (Playwright em `/mnt/d/2026/01-enrequecimento/node_modules/playwright`,
  máquina do Alessandro — **na máquina da outra pessoa o caminho precisa existir ou ser ajustado**).
  1ª versão das verticais tinha as telas por cima do texto; corrigido com layout em coluna (as telas ocupam o
  espaço que sobra). **Olhar as 5 artes sempre.**
- Travas: recusa `TODO` na configuração, recusa X > 280 (URL conta 23), post inexistente; cartão do hub não duplica.

## Adendo — imagem no compartilhamento do WhatsApp

No 1º teste o WhatsApp mandou só título + link, sem imagem. As tags do post estavam certas (`og:image`
1200×630 JPEG, 85 KB, servida em 200 pro robô do WhatsApp/Facebook/X): a prévia é montada pelo aparelho de
quem envia e, pelo `wa.me`, a mensagem foi enviada antes do cartão carregar. Feito: botão **"Enviar com
imagem"** (Web Share API com a arte anexada, só onde o navegador compartilha arquivo), campo `shareImage` em
`BlogPostMeta`, bloco `twitter` no post (o X herdava o cartão genérico do layout) e aviso no kit.
**Teste pendente do Alessandro:** no celular, abrir o post → "Enviar com imagem" → WhatsApp (a arte deve ir
anexada). No computador, esperar o cartão da prévia antes de enviar. Se algum iPhone abrir o WhatsApp sem a
arte, pedir print + modelo do aparelho.

## Adendo — baseline do Search Console e 2 redirecionamentos

Export do GSC (02/09–01/12) em `novoConteudo/seo/` (fora do git, `.gitignore`): **209 cliques, 4.467
impressões**, cliques por mês 53 → 63 → 86; `/conversacao/` CTR 2,65% (pos 8,1), `/online/` 17 cliques;
"grupo de conversação em ingles" 27 impr e 0 clique. Comparar em ~03/01/2027. Os dados mostraram o 404
(`/blog/praticar-ingles-curitiba-gratis/`, slug antigo) e o `www.` servindo o site em 200: os dois viraram
301 no `.htaccess`.

## Pendências

- 🟡 **3 arquivos da Cherry Top untracked** em `novoConteudo/parceiros/` (`cherrytop-lp-miolo.fonte.html`,
  `cherrytop-lp-miolo.html`, `cherrytop-lp-topo.webp`) — de outra sessão (LP `crm.../lp/cherrytop` já no ar).
  Ficaram **fora de todos os commits** desta sessão (exclusão temporária no `.git/info/exclude`, sempre
  desfeita). Alessandro ainda não decidiu; pode ser da outra pessoa.
- 🟡 Search Console (Alessandro): **Validar correção** na linha do noindex; **solicitar indexação** de
  `/aula-de-conversacao-em-ingles/`, `/conversacao/`, `/online/` e do post novo; export das consultas ✅ recebido.
- 🟡 Conferir os eventos novos no GA (Relatórios → Engajamento → Eventos) depois de ~24 h.
- 🔴 SSL de `englishtalktime.com` e `.lat` continua sem resposta (~6 meses).
- 🟢 Indicação semanal do parceiro: 10 itens da janela do RSS são Vídeo/Story/Song; elegível pela URL
  direta continua *"O Melhor Método para Aprender Inglês Talvez Não Seja o Ideal"* (22/11).
- Continuam abertos: Termos/Política com o advogado, depoimentos fictícios em `/en/` e `/es/`, i18n.

## Armadilhas desta sessão

- `.prose-blog a` (globals.css) sobrescreve cor/sublinhado de botão dentro de post: usar `!text-white` e
  `!no-underline` no botão.
- Screenshot local: `python3 -m http.server` em background + Playwright; o `pkill` no fim devolve exit 144
  (cosmético). Bloco sem framer (`ProximoPasso`, página de aula) sai inteiro no HTML e na captura.
- O texto do `CLAUDE.md` raiz de rotas ganhou `/aula-de-conversacao-em-ingles/`.
