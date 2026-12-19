// ---- Edit this line if the repo moves. File names must match the release assets. ----
const REPO = "injuzystudios/wingman";
// ---------------------------------------------------------------------------------------

const releases = `https://github.com/${REPO}/releases`;
const fileUrl = name => `${releases}/latest/download/${name}`;
document.querySelectorAll("[data-file]").forEach(a => (a.href = fileUrl(a.dataset.file)));
document.querySelectorAll("[data-releases]").forEach(a => (a.href = releases));

// Detect the visitor's system: label the hero button and highlight their card.
(async () => {
  const ua = navigator.userAgent;
  const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  let os = null, file = null, label = "Download Wingman";
  if (/Android/i.test(ua)) {
    os = "android"; file = "Wingman-Android.apk"; label = "Download for Android";
  } else if (/iPhone|iPad|iPod/i.test(ua)) {
    label = "Get it on your computer"; // iOS: no build yet, scroll to the downloads
  } else if (/Win/i.test(plat) || /Windows/i.test(ua)) {
    os = "windows"; file = "Wingman.exe"; label = "Download for Windows";
  } else if (/Mac/i.test(plat) || /Mac OS X/i.test(ua)) {
    os = "mac"; file = "Wingman-macOS-Apple-Silicon.zip"; label = "Download for Mac";
    try { // Chromium browsers can tell Intel Macs apart; Safari can't, so it falls back to the card.
      const v = await navigator.userAgentData.getHighEntropyValues(["architecture"]);
      if (v.architecture === "x86") file = "Wingman-macOS-Intel.zip";
      else if (v.architecture !== "arm") file = null;
    } catch { file = null; }
  } else if (/Linux|X11/i.test(plat + ua)) {
    os = "linux"; label = "Download for Linux";
    file = /aarch64|arm64|armv8/i.test(plat + ua) ? "Wingman-Linux-arm64.tar.gz" : "Wingman-Linux-x64.tar.gz";
  }
  const card = os && document.querySelector(`.os[data-os="${os}"]`);
  if (card) card.classList.add("mine");
  document.getElementById("hero-dl-label").textContent = label;
  // Download directly when we're sure which file fits; otherwise go to the cards.
  if (file) document.getElementById("hero-dl").href = fileUrl(file);
})();

// Floating bubbles
const bubbles = document.getElementById("bubbles");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduced) {
  for (let i = 0; i < 18; i++) {
    const b = document.createElement("span");
    const size = 14 + Math.random() * 46;
    b.style.width = b.style.height = size + "px";
    b.style.left = Math.random() * 100 + "%";
    b.style.animationDuration = 14 + Math.random() * 18 + "s";
    b.style.animationDelay = -Math.random() * 30 + "s";
    bubbles.appendChild(b);
  }
}

// App preview: spins once on the first hover, then tilts in 3D toward the mouse
const win = document.querySelector(".window");
if (win && !reduced && matchMedia("(hover: hover)").matches) {
  let spun = false, frame = 0;
  win.addEventListener("pointerenter", () => {
    if (spun) return;
    spun = true;
    win.classList.add("spin");
    win.addEventListener("animationend", () => win.classList.remove("spin"), { once: true });
  });
  win.addEventListener("pointermove", e => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const r = win.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;  // -0.5 .. 0.5
      const y = (e.clientY - r.top) / r.height - 0.5;
      win.classList.add("tilting");
      win.style.setProperty("--ry", `${x * 22}deg`);
      win.style.setProperty("--rx", `${-y * 18}deg`);
      win.style.setProperty("--s", "1.04");
      win.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
      win.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
      win.style.setProperty("--glare", "1");
      win.style.setProperty("--sx", `${-x * 40}px`);
      win.style.setProperty("--sy", `${30 - y * 20}px`);
    });
  });
  win.addEventListener("pointerleave", () => {
    cancelAnimationFrame(frame);
    win.classList.remove("tilting");
    ["--rx", "--ry", "--s", "--gx", "--gy", "--glare", "--sx", "--sy"].forEach(p => win.style.removeProperty(p));
  });
}

// Demo: detect the site in a pasted link
const sites = {
  spotify: /^(?:spotify:track:|(?:https?:\/\/)?(?:open\.spotify\.com|spotify\.link|spotify\.app\.link|spoti\.fi)\/)/i,
  apple: /^(?:https?:\/\/)?music\.apple\.com\//i,
  soundcloud: /^(?:https?:\/\/)?(?:[\w-]+\.)*soundcloud\.com\//i,
  bandcamp: /^(?:https?:\/\/)?(?:[\w-]+\.)*bandcamp\.com\//i,
  vimeo: /^(?:https?:\/\/)?(?:[\w-]+\.)*vimeo\.com\//i,
  tiktok: /tiktok\.com/i,
  instagram: /instagram\.com|instagr\.am/i,
  pinterest: /pinterest\.|pin\.it/i,
  facebook: /facebook\.com|fb\.watch|fb\.com/i,
  youtube: /youtube\.com|youtu\.be|youtube-nocookie\.com/i,
  threads: /threads\.(net|com)/i,
};
const names = { spotify: "Spotify", apple: "Apple Music", soundcloud: "SoundCloud", bandcamp: "Bandcamp", vimeo: "Vimeo", tiktok: "TikTok", instagram: "Instagram", pinterest: "Pinterest", facebook: "Facebook", youtube: "YouTube", threads: "Threads" };
const input = document.getElementById("demo-link");
const status = document.getElementById("demo-status");
const chips = [...document.querySelectorAll("#chips span")];
input.addEventListener("input", () => {
  const v = input.value.trim();
  const hit = Object.keys(sites).find(k => sites[k].test(v));
  chips.forEach(c => c.classList.toggle("hit", c.dataset.site === hit));
  status.textContent = !v ? "Ready for a link" : ["spotify","apple"].includes(hit) ? "Choose a YouTube version in Wingman" : hit ? `${names[hit]} link recognized` : "Check this link in Wingman";
});

// Demo: format toggle
const hints = {
  MP4: "Video with sound.",
  MKV: "Matroska video with the original audio track.",
  MP3: "Audio only. Small and plays everywhere.",
  WAV: "Uncompressed 16-bit PCM. Larger files.",
};
const fmtButtons = [...document.querySelectorAll("#formats button")];
const hint = document.getElementById("format-hint");
fmtButtons.forEach(btn =>
  btn.addEventListener("click", () => {
    fmtButtons.forEach(b => { b.classList.toggle("on", b === btn); b.setAttribute("aria-checked", b === btn); });
    hint.textContent = hints[btn.textContent.trim()];
  })
);

// Demo: five-minute code countdown
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const codeEl = document.getElementById("code");
const timeEl = document.getElementById("time");
const ring = document.getElementById("ring");
const CIRC = 2 * Math.PI * 19;
let left = 300;
const newCode = () => {
  const group = () => Array.from({ length: 4 }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join("");
  codeEl.textContent = Array.from({ length: 7 }, group).join("-");
  left = 300;
  tick();
};
const tick = () => {
  const m = Math.floor(left / 60), s = String(left % 60).padStart(2, "0");
  timeEl.textContent = `${m}:${s}`;
  ring.style.strokeDashoffset = CIRC * (1 - left / 300);
  ring.style.stroke = left > 60 ? "#2f9e2f" : left > 20 ? "#f0a400" : "#d62c20";
};
document.getElementById("newcode").addEventListener("click", newCode);
setInterval(() => { left--; if (left < 0) return newCode(); tick(); }, 1000);
newCode();

// Background music (same track as the app). Browsers only allow sound after the first tap or key, so it starts then.
// The mute button only mutes the music; the click sounds stay on, like in the app.
;(()=>{
  const music=document.getElementById('music'),mute=document.getElementById('mute')
  let muted=localStorage.getItem('wingman-muted')==='1',ctx
  music.volume=.26
  const show=()=>{music.muted=muted;mute.textContent=muted?'🔇 Unmute':'♫ Mute';mute.setAttribute('aria-pressed',muted)}
  const start=()=>{if(!muted)music.play().catch(()=>{})}
  show()
  addEventListener('pointerdown',start,{once:true})
  addEventListener('keydown',start,{once:true})
  mute.addEventListener('click',()=>{muted=!muted;localStorage.setItem('wingman-muted',muted?'1':'0');show();start()})
  // The app's click: a short falling tone, made in code so there is no file to load.
  document.addEventListener('click',e=>{
    if(!e.target.closest('button,a,summary,input[type=checkbox]'))return
    try{
      ctx??=new AudioContext();const a=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
      a.frequency.setValueAtTime(e.target.checked?990:765,t);a.frequency.exponentialRampToValueAtTime(620,t+.029)
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.021,t+.002);g.gain.exponentialRampToValueAtTime(.0001,t+.058)
      a.connect(g).connect(ctx.destination);a.start();a.stop(t+.061)
    }catch{}
  })
})()
