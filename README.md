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

On upgrade cards: ✕ take, □ reroll, △ skip.

## Hero stats

Every hero starts out weak. Coins from the field buy permanent stats in the Smithy: 15 stats plus an extra reroll and a second life, 72 levels in total. All coins can be refunded.
Prices and effects live in `UP` in `sim.js` and `upCost` in `game.js`, the base hero in `createRun`.

## Files

- `index.html`: page, menus and HUD
- `sim.js`: the simulation alone, no page needed: runs in the browser and in Node, seeded, for the future multiplayer server
- `game.js`: drawing, sound, input, translations and saves (`localStorage`)
- `test/`: simulation tests, run with `node --test`

## Deploy with Caddy

```caddyfile
rye.example.com {
    root * /srv/rye-or-die
    encode zstd gzip
    header Cache-Control "no-cache"
    file_server
}
```
