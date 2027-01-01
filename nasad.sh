#!/usr/bin/env bash
# Nasadí hru z GitHubu (origin). Větev určuje prostředí:
#   main -> produkce  https://ryeordie.laferrari.eu
#   test -> test      https://rod.laferrari.eu (za heslem)
#
#   ./nasad.sh               větev, na které právě jsi
#   ./nasad.sh test          větev test
#   ./nasad.sh main          větev main
#   ./nasad.sh main v0.1.3   do produkce konkrétní tag nebo commit (návrat zpět)
#
# Nasazuje se jen to, co je pushnuté na GitHubu.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
chyba() { echo "CHYBA: $*" >&2; exit 1; }

VETEV="${1:-$(git branch --show-current)}"
REF="${2:-origin/$VETEV}"
case "$VETEV" in
  main) CIL="$HOME/projects/rye-or-die";      URL="https://ryeordie.laferrari.eu"; CEKAM=200 ;;
  test) CIL="$HOME/projects/rye-or-die-test"; URL="https://rod.laferrari.eu";      CEKAM=401 ;;
  *) chyba "větev '$VETEV' nemá prostředí, použij main nebo test" ;;
esac
git fetch --quiet --tags origin || chyba "GitHub není dostupný"
COMMIT="$(git rev-parse --verify --quiet "$REF^{commit}")" || chyba "'$REF' v gitu není"
[ -d "$CIL" ] || chyba "chybí složka $CIL"
[ -z "$(git status --porcelain -- index.html game.js sim.js net.js)" ] || echo "POZOR: máš necommitnuté změny, ty se nenasadí" >&2
[ -z "$(git log --oneline "origin/$VETEV..$VETEV" 2>/dev/null)" ] || echo "POZOR: větev $VETEV má nepushnuté commity, ty se nenasadí" >&2

# Nejdřív všechno připravit a zkontrolovat, až potom přepisovat
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
# sim.js je ve hře od verze 0.4.0 a net.js od 0.6.0, starší verze je nemají
SOUBORY="game.js index.html"
for f in sim.js net.js; do if git cat-file -e "$COMMIT:$f" 2>/dev/null; then SOUBORY="$f $SOUBORY"; fi; done
for f in $SOUBORY; do
  git show "$COMMIT:$f" > "$TMP/$f" 2>/dev/null || chyba "v '$REF' chybí $f"
  [ -s "$TMP/$f" ] || chyba "$f je prázdný"
done
if command -v node >/dev/null; then
  for f in "$TMP"/*.js; do node --check "$f" || chyba "$(basename "$f") má chybu v syntaxi, nic se nenasadilo"; done
fi
for f in $SOUBORY; do install -m 644 "$TMP/$f" "$CIL/$f"; done
echo "Nasazeno: $(git describe --tags --always "$COMMIT") -> $URL"

# Test je za heslem, takže bez přihlášení musí vracet 401
for p in / $(printf "/%s " $SOUBORY); do
  kod="$(curl -s -o /dev/null -m 20 -w '%{http_code}' "$URL$p" || true)"
  echo "$URL$p -> $kod"
  [ "$kod" = "$CEKAM" ] || chyba "čekal jsem $CEKAM"
done
echo "Hotovo. V prohlížeči dej Ctrl+Shift+R."
