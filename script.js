// ---- Edit these two lines if the repo or file name changes ----
const REPO = "injuzystudios/wingman";
const FILE = "Wingman.exe";
// ---------------------------------------------------------------

const releases = `https://github.com/${REPO}/releases`;
const latest = `${releases}/latest/download/${FILE}`;
document.querySelectorAll("[data-download]").forEach(a => {
  // Header and hero buttons scroll to the download section; the main one downloads.
  if (a.closest("#get")) a.href = latest;
});
document.querySelectorAll("[data-releases]").forEach(a => (a.href = releases));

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

// Demo: detect the site in a pasted link
const sites = {
  tiktok: /tiktok\.com/i,
  instagram: /instagram\.com|instagr\.am/i,
  pinterest: /pinterest\.|pin\.it/i,
  facebook: /facebook\.com|fb\.watch|fb\.com/i,
  youtube: /youtube\.com|youtu\.be|youtube-nocookie\.com/i,
  threads: /threads\.(net|com)/i,
};
const names = { tiktok: "TikTok", instagram: "Instagram", pinterest: "Pinterest", facebook: "Facebook", youtube: "YouTube", threads: "Threads" };
const input = document.getElementById("demo-link");
const status = document.getElementById("demo-status");
const chips = [...document.querySelectorAll("#chips span")];
input.addEventListener("input", () => {
  const v = input.value.trim();
  const hit = Object.keys(sites).find(k => sites[k].test(v));
  chips.forEach(c => c.classList.toggle("hit", c.dataset.site === hit));
  status.textContent = !v ? "Ready for a link" : hit ? `Ready to download from ${names[hit]}` : "Paste a link to one post";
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
