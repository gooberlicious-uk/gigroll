# GigRoll

Tools for performing musicians: a setlist that keeps every song's tempo, key, lyrics and performance notes, plus a built-in metronome. One web app that runs on iPad, iPhone and Android.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app |
| `manifest.webmanifest` | Lets Android and iOS install it as a home-screen app |
| `sw.js` | Lets it keep working with no signal |
| `icon-192.png`, `icon-512.png` | Home-screen icons |
| `icon-maskable-512.png` | Android home-screen icon, with the drawing kept inside the shape Android cuts icons to |
| `apple-touch-icon.png` | iPhone and iPad home-screen icon |
| `icon.svg` | Browser-tab icon (the same drawing as the PNG icons) |
| `share.png` | The picture shown when someone shares the link (in Messages, WhatsApp and the like) |

## Open it

GigRoll is hosted on GitHub Pages at **https://gigroll.thelastcallsocialclub.co.uk/**. Send that link to the band; nobody needs an account. (The old gooberlicious-uk.github.io/gigroll address redirects there, but each address keeps its own saved sets, so add the new one to the home screen.)

1. Open the link on each device:
   - **iPhone / iPad (Safari):** Share button, then **Add to Home Screen**.
   - **Android (Chrome):** the ⋮ menu, then **Install app** or **Add to Home screen**.
2. Open it once while you have signal. After that it works offline. On a weak signal it opens the saved copy after 3 seconds.

Each device keeps its own copy of the set. To move a set between devices, or keep a copy, use **Settings (gear) → Save backup file**. On iPhone and iPad it opens the share sheet (Save to Files, AirDrop, Messages); other devices usually download a `.json` file. On the other device, use **Settings → Open backup file** and pick that file. It replaces the set straight away, and **Undo** shows for a few seconds. Backups include lyrics. Each set is stored only in that device's browser, never on a server. After the first change you save, the app asks the browser to keep its data even when the device is short of space (Chrome and Safari decide on their own; Firefox may ask). **Settings** says whether the browser agreed.

## Updating it

1. Change `index.html`.
2. Raise `VERSION` in `sw.js` (for example from `gigroll-v9` to `gigroll-v10`) so installed copies pick up the new version. The number shows in the bottom corner of Settings.
3. Commit and push to `main`. GitHub Pages republishes within a minute or two, and each device gets the new version the next time it opens the app with signal. On a weak signal it opens the saved copy and has the new one ready for the time after.

Leave the `CNAME` file in place: it holds the custom domain, and deleting it switches the site back to the github.io address.

To try changes before pushing, serve the folder from any local web server (for example `python -m http.server 8765`) and open http://localhost:8765/.

## At the gig

- Tap a song to open it. The **Metronome / Lyrics** switch at the top swaps between the beat light and the song's lyrics. The beat keeps running while you read lyrics.
- Add or change lyrics in the song's **Edit** card. A line in square brackets, like `[Chorus]`, shows as a section label. **A− / A+** change the lyrics text size for that song; each song keeps its own size.
- **Start** flashes the round beat light in the main colour (yellow unless you change it) on every quarter note, whatever the time signature. It comes on at full brightness and slightly bigger, holds for the first 20% of the beat, then fades and shrinks back until it is dark at 80%. Beat 1 lights white instead, and shows when a quarter note lands on the bar line, so in 7/8 it is every other bar. To stop accenting beat 1, turn off **Settings → Accent beat 1**. **Settings → Colour** changes the main colour.
- Tempo is always in quarter notes, and the light and the click follow it: a 6/8 song at 66 BPM flashes 66 times a minute, three per bar.
- **−/+** and **Tap** change the tempo for tonight only. Use **Save** if you want to keep the new tempo.
- A Bluetooth page-turner pedal or the arrow keys move to the next or previous song. Space starts and stops the beat.
- The screen stays awake on devices that support it (iOS 16.4+ when installed, recent Android Chrome).
- The click sound is off by default. On iPhone, the ring/silent switch also mutes it.
