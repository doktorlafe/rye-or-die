# Changelog

## 0.7.1
- Fix: the Forge, Collection and Statistics opened after a run in company left the lobby and ended in the main menu. "Back" now returns to the results, and from there to the lobby.
- The Forge can be opened from the lobby. What you buy or unlock between runs counts in the next online run; before, it needed joining the lobby again.

## 0.7.0
- Five new weapons, each with an evolution: Leaping Sickles, Thunder Candles, Bees, Red Rooster and Wailing Wind. Five new items they need.
- Second map, the Black Forest, with five new kinds of enemies and four bosses. Defeating Lucifer on the field opens it. Tougher, with 30 % more coins.
- Weapons, items and the map are unlocked by tasks. "Collection" in the menu shows what is missing and how to get it. Something unlocked appears on cards from the next run.
- Older saves keep everything the game had before, and past statistics count towards the new tasks.
- The limit of five weapons and five items is now visible: empty places under the score and a count on the level-up screen.
- Online the host picks the map, and everyone's cards offer what they have unlocked themselves. Message format 3: page and server must be updated together.

## 0.6.3
- Much faster drawing with a full horde: all sprites, blood and projectiles go to the graphics card in one call. On Intel HD Graphics 630 a whole frame with 2,500 enemies takes about 9 ms instead of 37.
- F3 shows frames per second, the time spent in the simulation and in drawing, and the graphics card in use.
- `desktop/`: the game as a Windows program (Electron).

## 0.6.2
- "Multiplayer" in the menu opens a list of lobbies on the server. Open your own with a name and an optional password, or join one. Code and link still work, and the host can remove a player.
- The online server runs in Docker Compose, and `nasad.sh` starts it together with the page.
- Nicknames in the lobby, above the heroes and in the results.
- Steadier connection: the picture adapts to an uneven network, a silent connection is noticed, and the seat survives a reload of the page.

## 0.6.0
- Online co-op for two to four players ("Po síti" in the menu): one opens a room, the others join with its code or link. Each has their own screen.
- The server (`server/`) runs the whole game. Browsers send only directions and choices.
- A lost connection reconnects by itself for a minute, and a bot plays for the hero meanwhile.
- New files: `net.js`, which the page needs, and `server/`. `nasad.sh` deploys `net.js`; the server is run separately.

## 0.5.1
- Fix: during a Rampage the browser smoothed the whole picture on larger screens, so everything looked blurry. Pixels stay sharp now; only the intended blur towards the edges is left.

## 0.5.0
- Two players on one screen ("Ve dvou" in the menu). Each picks a hero and a device: WASD, arrow keys, mouse or a controller.
- Shared experience and coins. Cards are picked on the run, without a pause, in each player's corner.
- A downed hero gets up when the other one stays close for 2.5 seconds. The run ends when both are down.
- With two heroes the horde is larger and tougher. Runs of two keep their own record and stay out of the statistics.
- Playing alone is unchanged.

## 0.4.0
- The simulation is split from drawing, sound and input into `sim.js`, the first step to multiplayer. Play is unchanged.
- Fix: gaining several levels at once lost all but the first choice of card.
- `nasad.sh` deploys `sim.js` too.

## 0.3.4
- Coins are whole numbers everywhere. Fractions from bonuses carry over to the next pickup, so no income is lost.

## 0.3.3
- The run timer counts up from 0:00 instead of showing the time of day from 11:48.

## 0.3.2
- Saved game screen: export your progress to an encrypted file or text and import it elsewhere.
- Altered or damaged saves are refused. An import shows both saves before replacing anything and can be undone.

## 0.3.1
- Statistics screen, in the menu and after a run: runs, deaths, wins, average and longest survival, when and to what you die, kills by monster, damage by weapon, heroes, recent runs and totals.
- A run left by closing the tab is counted on the next visit.
- Statistics stay in the browser and can be reset without touching coins or upgrades.
- Long menus scroll with the stick and the arrow keys.

## 0.3.0
- Rampage has a cinematic look: black-and-white field, red blood, blur, slow motion, heartbeat and muffled music. It can be turned off.
- Rampage also starts below 25% health, at most once a minute.
- Controllers: clear card selection with the left stick or d-pad, and a held stick no longer moves the selection.
- Fix: with many gems on the ground, experience went to a random gem far away. It now goes to the nearest one.

## 0.2.0
- The base hero is much weaker.
- The Smithy sells 15 permanent stats, with a full refund.
- Critical hits, luck, duration, amount, greed and growth now affect the whole run.
- Current stats are shown on the pause screen.
- Coins, prices, early bosses and the middle of the run are rebalanced.

## 0.1.3
- New name, English and Czech, version number in the game.
- The hero follows the mouse cursor.
- PS4 and PS5 controllers.
