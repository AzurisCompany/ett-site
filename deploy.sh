#!/usr/bin/env bash
#
# Deploy do ETT-site:
#   1. Build do Next.js     (webapp/ -> webapp/out/)
#   2. Copia o export       (webapp/out/* -> raiz, p/ GitHub Pages)
#   3. git add + commit + push
#
# Uso:
#   ./deploy.sh                            # mensagem automática com timestamp
#   ./deploy.sh "fix: ajuste CTA do ebook" # mensagem custom
#
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

if [[ ! -d webapp ]] || [[ ! -d .git ]]; then
  echo "Erro: rode da raiz do repo (precisa de webapp/ e .git/)." >&2
  exit 1
fi

# -------------------------------------------------------------------
# 0. ESTÁ NA ÚLTIMA VERSÃO? (desde 03/12/2026: duas pessoas trabalham no repo)
#    Se o origin/main tiver commit que este clone não tem, para aqui: o build
#    sairia sem o trabalho da outra pessoa e o push seria recusado no meio.
# -------------------------------------------------------------------
BRANCH="$(git rev-parse --abbrev-ref HEAD)"
if [[ "$BRANCH" != "main" ]]; then
  echo "Erro: deploy roda no main (branch atual: $BRANCH)." >&2
  exit 1
fi
git fetch -q origin main
ATRAS="$(git rev-list --count HEAD..origin/main)"
if [[ "$ATRAS" != "0" ]]; then
  echo "Erro: o GitHub tem $ATRAS commit(s) que este clone não tem:" >&2
  git log --oneline HEAD..origin/main >&2
  echo "Rode 'git pull --rebase' (ou 'git pull --ff-only' sem mudança local), confira e rode o deploy de novo." >&2
  exit 1
fi

# -------------------------------------------------------------------
# 1. BUILD
# -------------------------------------------------------------------
echo "==> [1/4] Build do Next.js..."
( cd webapp && npm run build )

OUT="$ROOT/webapp/out"
if [[ ! -d "$OUT" ]]; then
  echo "Erro: webapp/out/ nao existe - build falhou?" >&2
  exit 1
fi

# -------------------------------------------------------------------
# 2. COPIA P/ RAIZ (GitHub Pages serve daqui)
# -------------------------------------------------------------------
echo "==> [2/4] Espelhando export estatico para a raiz..."

# 2a) Remove .html/.txt orfaos na raiz que nao existem mais no export
shopt -s nullglob
for f in "$ROOT"/*.html "$ROOT"/*.txt; do
  bn=$(basename "$f")
  if [[ ! -f "$OUT/$bn" ]]; then
    rm -f "$f"
    echo "    (rm orfao) $bn"
  fi
done
shopt -u nullglob

# 2b) Espelha cada entrada top-level de webapp/out/ na raiz
#     Diretorios sao recriados do zero (rm -rf + cp -r);
#     arquivos sao sobrescritos.
shopt -s nullglob
for entry in "$OUT"/*; do
  bn=$(basename "$entry")
  if [[ -d "$entry" ]]; then
    rm -rf "$ROOT/$bn"
    cp -r "$entry" "$ROOT/$bn"
  else
    cp "$entry" "$ROOT/"
  fi
done
shopt -u nullglob

# 2c) Dotfiles do export (o glob acima nao pega): .htaccess da pagina 404.
if [[ -f "$OUT/.htaccess" ]]; then
  cp "$OUT/.htaccess" "$ROOT/.htaccess"
fi

# -------------------------------------------------------------------
# 3. STAGE + COMMIT
# -------------------------------------------------------------------
echo "==> [3/4] Mudancas:"
git status --short

git add -A

if git diff --cached --quiet; then
  echo "    Nada a comitar. Encerrando."
  exit 0
fi

COMMIT_MSG="${1:-Deploy: rebuild static site $(date -u +'%Y-%m-%d %H:%M UTC')}"
git commit -m "$COMMIT_MSG"

# -------------------------------------------------------------------
# 4. PUSH
# -------------------------------------------------------------------
echo "==> [4/4] Push..."
git push

SHA=$(git rev-parse --short HEAD)
BR=$(git rev-parse --abbrev-ref HEAD)
echo
echo "==> Done. ${SHA} -> ${BR}"
