# Plano de SEO com foco em conversação (03/12/2026)

Decidido com o Alessandro em 03/12/2026, por perguntas interativas. Objetivo: o site deixar de só
atrair quem busca prática grátis e passar a **converter** quem chega pelo Google.

## Andamento

- ✅ Etapa 1 no ar em 03/12/2026 (`657f278`).
- ✅ Etapa 2 no ar em 03/12/2026: `/aula-de-conversacao-em-ingles/` (sitemap, rodapé "Aula de conversação" e link no bloco Próximo passo).
- ✅ Etapa 3, post 1 no ar em 03/12/2026: `/blog/grupo-de-conversacao-em-ingles-para-iniciante/`.
- ⏳ Etapa 3, post 2 ("conversar com nativo"): depois do 1º encontro do J.G. (sáb 05/12).

## Decisões

| Tema | Decisão |
|---|---|
| Conversão principal | **Encontro grátis (isca) → Desafio de 7 dias (WhatsApp do Miguel) → Ativação R$ 97** |
| Palavra "aula" | **"Aula de conversação em inglês" e "professor de conversação" liberados**, sempre deixando claro que as aulas são dos professores parceiros e que o encontro do ETT é gratuito. "Curso" continua proibido; "aulas de inglês" (termo amplo) fica de fora |
| Geografia | **Online, Brasil todo**. Curitiba/IEP Talks continua como está, sem frente própria agora |
| Aulas do J.G. Franklin | **Sem preço**: formato, especialidades e botão "Entrar em contato" (LP do CRM) |
| Revisão | **Publicar e conferir no ar**: cada etapa vai ao ar quando o Alessandro disser "pode fazer o deploy"; ajustes em deploy seguinte |
| Medição | **Eventos no GA** (só após aceite de cookies) para cliques no WhatsApp do Miguel/Desafio, no checkout da Ativação e na LP do J.G. |
| Fora desta rodada | Perfil da Empresa no Google (IEP Talks), página "professor nativo" (espera mais parceiros), `/ingles-para-tech/`, "aulas de inglês online" |

## Etapa 1 — títulos, descrições e CTAs das páginas atuais (1 deploy)

- Reescrever `title`/`description` com as buscas de conversação online:
  `/conversacao/`, `/online/`, `/parceiros/`, `/parceiros/jg-franklin/`, `/planos/adesao/`, `/desafio/`
  (e `/curitiba/` só se precisar puxar pro funil, sem trocar o foco local dela).
- Bloco de próximo passo nessas páginas e nos posts de conversação:
  **"Venha no encontro grátis → faça o Desafio de 7 dias → Ativação acompanhada"**.
- Dados estruturados: `Person` no perfil do professor (conferir o que já existe em
  `app/parceiros/[slug]/`) e `FAQPage` em `/planos/adesao/`.
- Eventos de GA nos 3 cliques de conversão (conferir `components/Analytics.tsx` antes).
- Conferir: baseline das consultas no Search Console **antes** do deploy (pedir print/exportação ao Alessandro).

## Etapa 2 — página `/aula-de-conversacao-em-ingles/`

Comparação honesta dos formatos, do grátis ao pago:

1. Encontro aberto de segunda (grátis, sem cadastro, grupos de 3 a 8 pessoas)
2. Encontro com professor parceiro (J.G., sábado 9h; grátis pra quem está no Desafio ou é participante regular)
3. Aula com professor parceiro (do professor, nas condições dele, sem preço no site → LP do CRM)
4. Ativação acompanhada (R$ 97, lida de `lib/planos.ts`)

CTA principal: Desafio. Dados de `lib/professores.ts`, `lib/planos.ts` e `lib/agenda-events.ts` (nada escrito
à mão). Entra no sitemap, no menu/rodapé onde couber e com links a partir de `/conversacao/` e `/online/`.

## Etapa 3 — blog de conversação (2 posts por mês, nesta ordem)

1. **"Grupo de conversação em inglês para iniciante: como é o primeiro encontro"**: tira o medo, aumenta
   a presença na segunda, CTA pro Desafio.
2. **"Como praticar conversação com nativo"**: sotaque e ritmo, com o encontro do J.G. como exemplo.

Regras do posicionamento valem: sem promessa de resultado/prazo, ferramenta só se existir no Player, encontro
nunca como benefício pago.

## Como medir (revisar ~30 dias depois de cada etapa)

- Search Console: impressões e cliques em consultas com "conversação", "aula de conversação", "conversar em inglês".
- GA: cliques no WhatsApp do Miguel, no checkout da Ativação e na LP do J.G., por página de origem.
