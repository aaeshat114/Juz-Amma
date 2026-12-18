# Juz Amma Quiz

A small, offline-capable web app for strengthening Juz Amma (surahs 78 to 114) that you have **already memorized**.

> **This app is not for memorizing surahs.** It's for making what you already know more flexible.

## Why this exists

Most of us learn the Quran as a chain: each ayah leads to the next, starting from the beginning. That is great for reciting, but it can be fragile. If you lose your place halfway through a surah, or someone asks you to start from the middle, the chain breaks.

This quiz trains the other side of memory: knowing **where an ayah sits inside its surah**, and **where a surah sits inside the Quran**, instead of relying on pure sequential recall.

## What you can practice

**Ayah practice**

- **What comes next:** you're shown an ayah and pick the one that follows it.
- **What comes before:** the same, but backwards.
- **Odd one out:** one of four ayahs doesn't belong to the surah. Spot it.
- **Arrange the ayahs:** put a few consecutive ayahs back into their correct order by dragging them.

**Surah order**

- **Before or after:** which surah comes right before or after a given one.
- **Arrange the surahs:** put a handful of surahs in the order they appear in the Quran.

## Features

- **Text, audio, or mixed:** each question can show Arabic text, play audio (you hear the question and the answers), or randomly switch between the two.
- **Only what you know:** choose which surahs you have memorized in Settings. Questions only use those. Surah order questions cover every surah between your lowest and highest selection.
- **Adaptive:** questions you miss come up more often, and ones you get right come up less.
- **Progress tracking:** a strength score for each surah, for both ayah practice and surah order, plus a "needs work" list. Strength rises with correct answers and drops when you miss. It takes about 6 answers on a surah to reach 100%.
- **Light, dark, or follow your phone.**
- **Installable and offline:** works as a PWA you can add to your home screen.
- **Private:** there are no accounts and no servers. Your selections and progress are stored only in your own browser (local storage).

## Using it

1. Open **Settings** and select the surahs you have memorized.
2. Pick a question style: Text only, Audio only, or Mixed.
3. Start **Ayah practice** or **Surah order** from the home screen.
4. Check your **Progress** screen to see which surahs need more work.

## Installing on your phone

- **Android (Chrome):** open the site, then menu, then **Install app** (or **Add to Home screen**).
- **iPhone (Safari):** open the site, tap **Share**, then **Add to Home Screen**.

### Offline use

- The app and the Quran text are saved on your device after your first visit. When you're online they update automatically; when you're offline, the saved copy is used.
- **Audio** is saved the first time you play each ayah, and works offline after that. Ayahs you haven't played yet need a connection.
- The fonts load from Google Fonts and are saved after your first online visit.

## Hosting it yourself (GitHub Pages)

The app is plain static files with no build step.

### Files you need

```
index.html
manifest.webmanifest
sw.js
icon-192.png
icon-512.png
icon-maskable-512.png
apple-touch-icon.png
quran-uthmani.txt
000_versebyverse/
    078001.mp3
    078002.mp3
    ...
    114006.mp3
```

### Where the Quran text and audio come from

- **`quran-uthmani.txt`:** the Uthmani text from [Tanzil.net](https://tanzil.net/download/), downloaded as plain text **with verse numbers**. Each line looks like `78|1|text`. Keep it exactly as downloaded.
- **`000_versebyverse/`:** audio from [EveryAyah.com](https://everyayah.com). File names are `SSSAAA.mp3`: three digits for the surah, then three digits for the ayah. For example, `114006.mp3` is surah 114, ayah 6.

For Juz Amma you only need surahs **78 to 114**, which is the files from `078001.mp3` through `114006.mp3`. That's 564 files, about 28 MB in total. You can leave out everything else in the audio download, including `bismillah.mp3` and `audhubillah.mp3`. Keep the audio license note if you include one.

Tip: GitHub's browser uploader takes roughly 100 files at a time, so upload the audio in batches.

### Publishing

1. Put all the files in a repository, with `index.html` at the top level.
2. In the repository, open **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick your main branch and the root folder, then save.
4. After a minute, the site will be live at `https://<username>.github.io/<repo-name>/`.

All paths in the app are relative, so it works at that address or on a custom domain.

### Updating

If you change a file and re-upload it, the app picks up the new version the next time it's opened online, sometimes after a refresh or two. To force every device to clear its saved files, change `VERSION` at the top of `sw.js` (for example from `v1` to `v2`).

### Testing locally

The app needs to be served over http, not opened as a file. From the project folder:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Credits

- Quran text: [Tanzil.net](https://tanzil.net). Please follow Tanzil's terms of use, including keeping the text unmodified.
- Recitation audio: [EveryAyah.com](https://everyayah.com).
- Fonts: Amiri Quran and Poppins, via Google Fonts.
