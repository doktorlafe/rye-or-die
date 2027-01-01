# Rye or Die

Twelve minutes till noon. You only walk, the weapons do the cutting.

A pixel-art horde survivor for the browser, set in a rye field full of Czech folklore monsters, with up to 2,500 enemies at once.
Plain JavaScript and Canvas 2D: no engine, no libraries, no build step. In English and Czech.

## Run

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080>. Controllers need HTTPS or localhost.

## Controls

| | Walk | Aim | Game speed | Pause |
|---|---|---|---|---|
| Mouse | hero follows the cursor | automatic, or by mouse | buttons at the bottom | Pause button |
| Keyboard | WASD, arrows | automatic | 1–6 | Esc, P |
| PS4, PS5 | left stick, d-pad | right stick | L1, R1 | Options |
| Phone | drag a finger | second finger | buttons at the bottom | Pause button |

Two players share one screen ("Two players" in the menu). Each takes WASD (cards: Q E choose, F take, R reroll, X skip), the arrow keys (K L, Enter, M, N), the mouse (click) or a controller (d-pad, ✕, □, △). Stand by a downed partner for 2.5 s to revive them.

On upgrade cards: ✕ take, □ reroll, △ skip.

## Hero stats

Every hero starts out weak. Coins from the field buy permanent stats in the Smithy: 15 stats plus an extra reroll and a second life, 72 levels in total. All coins can be refunded.
Weapons (`WP`), items (`PS`), maps (`MAPS`) and the limit per run (`SLOTS`) live in `sim.js`, the unlocking tasks in `TASK` in `game.js`. A key without a task is available from the start. Prices and effects live in `UP` in `sim.js` and `upCost` in `game.js`, the base hero in `createRun`.

## Files

- `index.html`: page, menus and HUD
- `sim.js`: the simulation alone, no page needed: runs in the browser and in Node, seeded, for the future multiplayer server
- `net.js`: format of the online messages, shared by the page and the server
- `server/`: online server
- `game.js`: drawing, sound, input, translations and saves (`localStorage`)
- `desktop/`: the Windows program, see [its README](desktop/README.md)
- `test/`: simulation tests, run with `node --test`

## Deploy with Caddy

```caddyfile
rye.example.com {
    root * /srv/rye-or-die
    encode zstd gzip
    header Cache-Control "no-cache"
    reverse_proxy /ws 127.0.0.1:8094
    file_server
}
```

## Online server

Runs in Docker Compose (`compose.yaml`, `server/Dockerfile`). `nasad.sh` builds and starts one server per branch. They listen only on the host itself: `test` on 127.0.0.1:8095, `main` on 127.0.0.1:8094 (`SERVER_PORT` changes it). Caddy must run on the host or with `network_mode: host`, and needs one line in the site block: `reverse_proxy /ws 127.0.0.1:8095`.

- Log: `docker logs -f rye-or-die-test-server-1`
- State: `docker exec rye-or-die-test-server-1 wget -qO- http://127.0.0.1:8080/health`
- An unchanged server is left running on the next deploy. A changed one restarts, which ends the runs in progress.

Without Docker: Node.js 20 or newer, one dependency (`ws`). It needs `sim.js` and `net.js` in the folder above `server/`.

```
cd server && npm ci --omit=dev && node server.js
```

- Listens on `127.0.0.1:8080`, plain HTTP. Change with `HOST` and `PORT`.
- The page connects to `wss://<its own address>/ws`, so the web server must pass `/ws` on as a WebSocket.
- `GET /health`: rooms, players, time of one simulation step (`stepMs`, must stay well under 16), memory.
- `MAX_ROOMS` (10 lobbies at once), `BACK_SECONDS` (60), `ORIGINS` (for example `https://ryeordie.laferrari.eu,app://game`, where `app://game` is the Windows app; empty allows any page).
- The list of lobbies is public to everyone who can open `/ws`. Lobby passwords stay in memory and are never logged or sent to players.
- Keeps nothing on disk. A restart ends the runs in progress.
- Restart it whenever `sim.js`, `net.js` or `server/` changes. Page and server must be of the same version.
- To try it on one computer, run it and open `http://localhost:8080`: it serves the game too.
