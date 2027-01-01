# Rye or Die for Windows

An Electron window around the same `index.html`, `sim.js`, `net.js` and `game.js` as on the web. Nothing in the game is duplicated: `prepare.js` copies the files into `game/` before every start and build.

```sh
npm ci
npm start          # run from source, add -- --windowed for a window
npm run dist       # dist/RyeOrDie-<version>-setup.exe, on Windows
```

GitHub Actions (`.github/workflows/desktop.yml`) builds the installer on Windows, installs it, starts it and uninstalls it.

- The version in `package.json` must match `VERSION` in `game.js`; the build stops otherwise.
- `SERVER=wss://host/ws npm run dist` sets the server for online co-op. Default: `wss://ryeordie.laferrari.eu/ws`.
- F11 or Alt+Enter switches full screen, Alt+F4 quits, F3 shows performance.
- Progress is stored in `%APPDATA%\Rye or Die` and survives an update or uninstall. Progress from the browser moves over with the encrypted export and import.
- The page runs sandboxed without Node.js. Fonts are bundled (SIL Open Font License, `fonts/`).
- The installer is not signed, so SmartScreen warns. Automatic updates are not set up yet.
