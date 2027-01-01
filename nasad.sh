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
# Od verze 0.6.2 spustí i server pro multiplayer v Docker Compose (compose.yaml), pro každou
# větev vlastní. Síť, na které běží Caddy, si najde sám, jinak ji zadej: CADDY_NET=síť ./nasad.sh test
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
chyba() { echo "CHYBA: $*" >&2; exit 1; }

VETEV="${1:-$(git branch --show-current)}"
REF="${2:-origin/$VETEV}"
case "$VETEV" in
  main) CIL="$HOME/projects/rye-or-die";      URL="https://ryeordie.laferrari.eu"; CEKAM=200; WS=101 ;;
  test) CIL="$HOME/projects/rye-or-die-test"; URL="https://rod.laferrari.eu";      CEKAM=401; WS="101 401" ;;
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
# Server pro multiplayer. Běží-li už ve stejné verzi, Compose ho nechá být a hry se nepřeruší.
SERVER=""
if git cat-file -e "$COMMIT:compose.yaml" 2>/dev/null; then
  SERVER="rye-or-die-$VETEV-server"
  docker compose version >/dev/null 2>&1 || chyba "chybí docker compose nebo k němu nemáš práva, nic se nenasadilo"
  CADDY="$(docker ps --filter publish=443 --format '{{.Names}}' | head -n1)"
  if [ -z "${CADDY_NET:-}" ] && [ -n "$CADDY" ]; then
    CADDY_NET="$(docker inspect -f '{{range $n, $_ := .NetworkSettings.Networks}}{{println $n}}{{end}}' "$CADDY" | head -n1)"
  fi
  case "${CADDY_NET:-}" in ""|host|bridge|none) chyba "nenašel jsem síť, na které běží Caddy. Zadej ji: CADDY_NET=síť ./nasad.sh $VETEV" ;; esac
  mkdir "$TMP/server"
  git archive "$COMMIT" compose.yaml .dockerignore sim.js net.js server | tar -x -C "$TMP/server"
  echo "Server: $SERVER v síti $CADDY_NET"
  NAME="rye-or-die-$VETEV" CADDY_NET="$CADDY_NET" ORIGINS="${ORIGINS:-$URL,app://game}" \
    docker compose -p "rye-or-die-$VETEV" -f "$TMP/server/compose.yaml" up -d --build --wait --wait-timeout 120 \
    || chyba "server se nespustil, stránka zůstala beze změny. Log: docker logs rye-or-die-$VETEV-server-1"
fi

for f in $SOUBORY; do install -m 644 "$TMP/$f" "$CIL/$f"; done
echo "Nasazeno: $(git describe --tags --always "$COMMIT") -> $URL"

# Test je za heslem, takže bez přihlášení musí vracet 401
for p in / $(printf "/%s " $SOUBORY); do
  kod="$(curl -s -o /dev/null -m 20 -w '%{http_code}' "$URL$p" || true)"
  echo "$URL$p -> $kod"
  [ "$kod" = "$CEKAM" ] || chyba "čekal jsem $CEKAM"
done
if [ -n "$SERVER" ]; then
  kod="$(curl -s --http1.1 -o /dev/null -m 4 -w '%{http_code}' -H 'Connection: Upgrade' -H 'Upgrade: websocket' -H "Origin: $URL" \
    -H 'Sec-WebSocket-Version: 13' -H 'Sec-WebSocket-Key: cnllIG9yIGRpZSB0ZXN0IQ==' "$URL/ws" || true)"
  echo "$URL/ws -> $kod"
  if [[ " $WS " != *" $kod "* ]] || { [ -n "$CADDY" ] && ! docker exec "$CADDY" grep -qs "$SERVER" /etc/caddy/Caddyfile; }; then
    echo "POZOR: server běží, ale Caddy na něj nejspíš nepředává /ws. Do bloku ${URL#https://} v Caddyfile přidej řádek:" >&2
    echo "    reverse_proxy /ws $SERVER:8080" >&2
  fi
fi
echo "Hotovo. V prohlížeči dej Ctrl+Shift+R."
