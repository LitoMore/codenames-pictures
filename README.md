# Codenames Pictures

![A five-by-five picture board after two turns. The game log shows the clues LIFEGUARD and ABYSS with the cards each team guessed.](./docs/images/picture-board.jpg)

Play [Codenames Online](https://codenames.game/) with picture cards. The host uploads a TXT word list with one picture name per line. Each player's userscript matches those names to pictures on the board. The game log shows the same names. Image URLs keep their original spelling and can be longer than the game's 36-character word limit.

## Install

Each player needs a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/). Open the installer, confirm installation, then reload any open Codenames tabs. For a local checkout, create a script in your manager, paste the contents of the `.user.js` file and save.

[Install the latest release](https://github.com/LitoMore/codenames-pictures/releases/latest/download/codenames-pictures.user.js) · [View the script](./codenames-pictures.user.js)

## Try a built-in example

1. Open the picture icon in the lower-right corner of Codenames, choose an example from **Pack** and turn on **Show picture cards**. Click the preview to see another card.
2. The host clicks **Download word list** and uploads the TXT under **Word Packs & Language → Custom Word Pack → Upload file**.
3. Check that the unique word count matches the number beside **Pack**. Select only the custom pack for an all-picture board, then start the game.
4. Everyone selects the same example and joins through the ordinary room link. Built-in examples are ready to play as soon as the userscript is installed.

Cards default to **Cover**. Each player can change the fit, alignment, padding and picture corner radius. The default radius is 0 px and the game frame clips the artwork at its own border. For an inset card, try 8 px of padding and a 6 px corner radius. Switch off pictures to see the card names.

Click or tap the magnifier in a picture card’s lower-right corner to see the entire image. Under **Magnifier**, choose **On hover** (default), **Always** or **Off**. In **On hover** mode, the button appears when you hover over the card or tab to the button. It stays visible on touchscreens without hover. Click **Close**, tap the enlarged picture or press **Esc** to return to the board.

## Make a custom pack

Copy the whole prompt below into an AI assistant with web access. When it asks, tell it what you'd like to play with, such as “ocean life” or “buildings around the world.”

```text
Make me a custom pack for Codenames Pictures, a userscript for Codenames Online
(https://github.com/LitoMore/codenames-pictures). The host uploads pack.txt
as the game's word list. Each player imports the same pack.json into the
userscript so their browser can match each word on the board to its image.

If I haven't given you a theme, ask me for one and wait for my answer.
Choose a pack name based on the theme.
Use 64 cards by default. A full Classic board needs at least 25 distinct cards.

Pick images that are easy to recognize on a small card. Vary the subjects,
colors and actions so a clue can connect several pictures. Prefer openly
licensed collections. Use any image sources I supply.

Give me two downloadable UTF-8 files:
1. pack.json — a JSON object with a "name" string and a "cards" array.
   Each card has a "name" and a "url". Use the actual name of the subject
   or skin, such as "ORCA" or "GIANT PACIFIC OCTOPUS". These names appear
   in the game log. Use uppercase names up to 36 characters including spaces
   and punctuation. Shorten long names while keeping distinguishing details.
   Use a direct HTTPS image URL or a complete data:image URI for an image
   I provide. Preserve the URL's case and query string.
2. pack.txt — copy the card names from the JSON in the same order, one per
   line, with no heading or extra text.

Before delivery, parse the JSON, check that the names and images are unique,
and verify that the TXT matches the JSON and contains the requested count.
Check that each remote URL loads an image without signing in. If you can't
verify enough images, tell me how many you found and ask for another source.

List sources and required credits separately from the files. If you can't
attach files, give their complete contents in two code blocks labeled with
the filenames so I can save them myself.
```

1. Share **pack.json** with everyone in the room. Each player opens the picture menu, turns on **Show picture cards** and selects **Import mapping JSON** to load the same file.
2. The host uploads **pack.txt** under **Word Packs & Language → Custom Word Pack → Upload file**, selects that pack and starts the game.

Your imports appear under **Pack → Imported packs**. Import a different pack name to keep both, or reimport the same name to update its artwork. To remove a pack from this browser, select it, click **Remove pack** and confirm. The menu switches back to the default built-in pack.

<details>
<summary>File format and troubleshooting</summary>

Give each card a unique, single-line name of 1–36 characters. The script exports uppercase names and normalizes whitespace. Older custom JSON files with an `id` field also work. Each image can use a direct HTTP(S) URL or a complete `data:image/…` URI. Preserve case-sensitive paths, query strings and Base64 exactly.

The script remembers your packs and selection across reloads. Switching packs or updating the selected pack refreshes the current board immediately. The host can also use **Download word list** to export the selected pack’s TXT.

If a card shows its name instead of its picture, check **Show picture cards**, the selected pack and the image URL for that name. If only one player sees different artwork, have them import the same revision of the JSON.

[Example files and artwork credits](./packs/README.md)

</details>

## Contributing

See the [contributing guide](./CONTRIBUTING.md) for development, testing and bug reports.

## License and artwork

The userscript and documentation use the [MIT License](./LICENSE). Artwork remains subject to its respective license. [Example sources and credits](./packs/README.md)
