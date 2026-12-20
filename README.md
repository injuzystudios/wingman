<p align="center"><img src="assets/logo.svg" width="96" alt="Wingman"></p>

<h1 align="center">Wingman</h1>
<p align="center"><b>Save media from anywhere. Send up to 128 GB to anyone.</b><br>
Free for Windows, macOS, Linux and Android · Version 5.17 · <a href="https://injuzystudios.github.io/wingman/">Website</a></p>

| | Download | |
|---|---|---|
| **Android** preview 0.11 | [Wingman-Android.apk](../../releases/latest/download/Wingman-Android.apk) | Open the APK to install |
| **Windows** 10/11 | [Wingman.exe](../../releases/latest/download/Wingman.exe) | Just open it |
| **macOS** Apple Silicon | [Wingman-macOS-Apple-Silicon.zip](../../releases/latest/download/Wingman-macOS-Apple-Silicon.zip) | Unzip, right-click Wingman.app → Open |
| **macOS** Intel | [Wingman-macOS-Intel.zip](../../releases/latest/download/Wingman-macOS-Intel.zip) | Unzip, right-click Wingman.app → Open |
| **Linux** x64 | [Wingman-Linux-x64.tar.gz](../../releases/latest/download/Wingman-Linux-x64.tar.gz) | Extract, run `./Wingman` |
| **Linux** ARM64 | [Wingman-Linux-arm64.tar.gz](../../releases/latest/download/Wingman-Linux-arm64.tar.gz) | Extract, run `./Wingman` |

---

## Save media
Paste one public link per line or share a link to Wingman on Android. Wingman recognizes 1,891 domains including SoundCloud, Bandcamp, Vimeo and YouTube. Download availability varies by item.

Spotify track and Apple Music song links search YouTube. Review the channel and duration before choosing a version you have permission to save. Protected streaming audio cannot be exported.

- **MP4** or **MKV**: video with sound
- **MP3** or **WAV**: audio only (WAV is uncompressed 16-bit)
- **Best available** quality by default, or pick a resolution
- **Open page** for stories and login-only posts: play it in a private in-app window and click *Use playing media*

## Send files
- Create a room and give your friend the **one-time code**. It's valid for **5 minutes** and lets in one person.
- Compare the eight-character room IDs, then send files and folders **both ways**.
- Up to **128 GB and 25,000 files per transfer**.
- File names and contents are **encrypted on your PC** before they go through the ppng.io relay.
- Received files wait in your **Inbox** for review before anything is saved.

## Requirements
- **Windows 10 or 11.** *Open page* uses the Microsoft Edge WebView2 runtime, which comes with Windows 11.
- **macOS.** The app isn't signed by Apple yet: right-click Wingman.app and choose Open, or use System Settings → Privacy & Security → Open Anyway.
- **Linux.** A glibc desktop distro with the usual GTK, NSS and audio libraries. Run `./Wingman` as a normal user and keep the `runtime` folder beside it.

All versions can join the same rooms. For sends over 8 GB, the Windows side needs 5.3 or later.

Only download media you have permission to save. Wingman isn't affiliated with any of the sites above.

---

## Website
The landing page in this repo (`index.html`, `style.css`, `script.js`, `assets/`) is served with GitHub Pages.

**Publish it**
1. Push these files to the `main` branch.
2. Repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
3. The site appears at `https://<username>.github.io/<repo>/`.

**Ship a new version of the app**
The builds are over GitHub's 100 MB file limit, so they live in **Releases**, not in the repo:
1. **Releases → Draft a new release**, tag it (for example `v5.7`).
2. Attach all six files with exactly the names in the table above, and publish.

The download buttons point to `releases/latest/download/<file name>`, so they always serve the newest release. If you rename the repo, change `REPO` at the top of `script.js`.
