// Builds web-sized media in public/media from the original project folders.
// Sources are only read. Outputs that already exist are skipped; pass --force to rebuild.
// Needs ffmpeg with libx264 and libwebp. Usage: node scripts/import-media.mjs [--force] [--featured]
// --featured only transcodes the videos listed in content/site.mjs.
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "media");
const desk = join(homedir(), "Desktop");
const mg = join(desk, "MOTION GRAPHICS");
const force = process.argv.includes("--force");
const onlyFeatured = process.argv.includes("--featured");

const UP = join(desk, "youtube-uploads");
const SH = join(mg, "01-shantilal-hospital");
const PD = join(mg, "03-pro-dental");
const QJ = join(mg, "07-quick-jobs");
const YT = join(mg, "08-yt-channels");
const packs = (folder) => join(mg, folder, "_saved-from-exports", "_COVERS & POST PACKS");

// Full videos: id, source file, poster time in seconds.
export const videoSources = [
  ["shantilal-effort-trailer", join(UP, "ready/SHANTILAL EFFORT TRAILER.mp4"), 6],
  ["shantilal-outside-that-door", join(UP, "ready/SHANTILAL OUTSIDE THAT DOOR.mp4"), 6],
  ["shantilal-knee-13", join(UP, "ready/SHANTILAL KNEE SERIES EP 13.mp4"), 12],
  ["shantilal-knee-14", join(UP, "ready/SHANTILAL KNEE SERIES EP 14.mp4"), 9],
  ["shantilal-knee-15", join(UP, "ready/SHANTILAL KNEE SERIES EP 15.mp4"), 16],
  ["shantilal-rare-spine", join(UP, "ready/SHANTILAL RARE SPINE.mp4"), 9],
  ["shantilal-trust-editorial", join(UP, "ready/SHANTILAL TRUST EDITORIAL.mp4"), 1],
  ["shantilal-9pm-en", join(UP, "ready/SHANTILAL 9PM TO 9AM ENGLISH.mp4"), 1.5],
  ["shantilal-9pm-te", join(UP, "SHANTILAL 9PM TO 9AM TELUGU.mov"), 1.5],
  ["shantilal-sheru-bhai", join(UP, "ready/SHERU BHAI X SHANTILAL.MP4"), 6],
  ["shantilal-knee-ep2", join(UP, "KNEE SERIES EPISODE 2.mov"), 15],
  ["shantilal-cases-reviews", join(SH, "preview/SHANTILAL-CASES-REVIEWS-V4.mp4"), 5],
  ["pro-dental-veneers", join(PD, "final-export/PRO DENTAL VENEERS EP 4.mp4"), 2],
  ["pro-dental-smile-care", join(PD, "preview/PRO_DENTAL_V5_HYPERFRAMES_PREVIEW.mp4"), 8],
  ["event-andrew-19th", join(QJ, "preview/ANDREW-19TH-EVENT-V3.mp4"), 5],
  ["event-jamspot", join(QJ, "preview/jamspot-telugu-preview.mp4"), 4],
  ["lab-1000-bc", join(YT, "04-stickman-trials/final-export/WHAT IF 3000 YEARS BACK 1000 BC.mp4"), 10],
  ["lab-mars", join(YT, "3D Style trails/preview/HOW-TO-KEEP-A-HUMAN-ON-MARS-V3-TERRARIUM.mp4"), 20],
  ["lab-tiffin", join(YT, "04-stickman-trials/preview/HINDI-EP01-TIFFIN-KYUN-CHHUPAYA.mp4"), 5],
  ["lab-airbag", join(QJ, "preview/AIRBAG-SCIFI-MOVIE-PREVIEW.mp4"), 5],
];

// Stills cut from QA contact sheets. Tiles with phone numbers or end cards are skipped on purpose.
const grid = (cols, w, h, pad = 0) => ({ cols, w, h, pad });
const RE = packs("02-real-estate");
const IHM = packs("04-ihm");
const QP = packs("07-quick-jobs");
export const frameSources = [
  ["re-02", join(RE, "video-02-contact-sheet.png"), grid(3, 540, 960, 12), [0, 2, 4]],
  ["re-03", join(RE, "video-03-contact-sheet.png"), grid(3, 540, 960, 12), [0, 2, 5]],
  ["re-04", join(RE, "video-04-contact-sheet.png"), grid(3, 360, 640), [0, 4, 7]],
  ["re-05", join(RE, "video-05-contact-sheet.png"), grid(3, 360, 640), [2, 5, 7]],
  ["re-06", join(RE, "video-06-contact-sheet.png"), grid(3, 360, 640), [0, 4, 7]],
  ["re-07", join(RE, "video-07-contact-sheet.png"), grid(3, 360, 640), [0, 3, 4]],
  ["re-08", join(RE, "video-08-contact-sheet.png"), grid(3, 360, 640), [1, 3, 4]],
  ...[6, 7, 8, 9, 10, 11, 12].map((n) => [`ihm-${n}`, join(IHM, `IHM VIDEO ${n} - QA SHEET.png`), grid(3, 360, 640), [0, 3, 4]]),
  ["tribeca-sundowner", join(packs("05-tribeca-cafe"), "tribeca-v1-qa.png"), grid(3, 360, 640), [2, 5, 8]],
  ["event-sai-jamming", join(QP, "SAI JAMMING NIGHT - QA SHEET.png"), grid(3, 360, 640), [0, 4, 6]],
  ["event-rohith-birthday", join(QP, "ROHITH BIRTHDAY HYPE - QA SHEET.png"), grid(5, 360, 640), [0, 2, 6]],
  ["event-vizag-cosmic", join(QP, "VIZAG COSMIC HOUSE - QA SHEET.png"), grid(7, 3440 / 7, 873), [0, 3, 5]],
  ["event-kinda-chic", join(QP, "KINDA CHIC 4-PACK - QA SHEET.png"), grid(2, 360, 450), [0, 1, 3]],
  ["event-new-year", join(QP, "NEW YEAR 2027 TEASER - QA SHEET.png"), grid(5, 2772 / 5, 984), [0, 1, 2]],
];

// Designed stills shown whole.
export const stillSources = [
  ["tribeca-flyer-sat", join(mg, "05-tribeca-cafe/12 dec/SATURDAY 12TH DEC.png")],
  ["tribeca-flyer-sun", join(mg, "05-tribeca-cafe/13 dec/SUNDAY 13TH DEC.png")],
  ["tribeca-flyer-rakesh", join(QJ, "_saved-flyers/TRIBECA RAKESH LIVE.png")],
];

// Brand logos from each website's public folder.
export const logoSources = [
  ["shantilal", join(desk, "Shantilal/public/brand/shantilal-hospital-logo.png")],
  ["prodental", join(desk, "prodental/public/brand/logo-full-white.png")],
  ["tribeca", join(desk, "tribecacafe/public/brand/logo-white.png")],
  ["bassik", join(desk, "Bassik.in/public/logos/bassik.png")],
  ["clubrogue", join(desk, "clubrogue/public/logos/club-rogue.png")],
  ["kiik69", join(desk, "kiik69/public/logos/logo.PNG")],
  ["firefly", join(desk, "Firefly/public/FIREFLY LOGO.svg")],
  ["hopcity", join(desk, "hopcity/public/brand/hopcity-logo.png")],
  ["mirchixpress", join(desk, "mirchixpress/public/brand/logo-white.png")],
  ["skyhy", join(desk, "skyhy/public/logo/shyhy-logo-white.png")],
  ["alehouse", join(desk, "alehouse/public/logo/alehouse-logo.png")],
  ["jsliveevents", join(desk, "jsliveevents/public/JS LOGO.png")],
];

// Hero reel: six 3-second chapters, silent. Order must match `heroStory` in content/portfolio.mjs.
const heroSegments = [
  { src: join(UP, "ready/SHANTILAL EFFORT TRAILER.mp4"), ss: 3 },
  { src: join(UP, "ready/SHANTILAL KNEE SERIES EP 14.mp4"), ss: 8 },
  { still: join(out, "frames/re-05-2.webp") },
  { src: join(PD, "final-export/PRO DENTAL VENEERS EP 4.mp4"), ss: 1.5 },
  { src: join(QJ, "preview/ANDREW-19TH-EVENT-V3.mp4"), ss: 3.5 },
  { src: join(desk, "nikhileshwebsite/assets/margin-lab.mp4"), ss: 0.3 },
];
export const HERO_SEGMENT_SECONDS = 3;

const run = (args) => {
  const r = spawnSync("ffmpeg", ["-nostdin", "-v", "error", "-y", ...args], { stdio: ["ignore", "inherit", "inherit"] });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${args.join(" ")}`);
};
const fresh = (file) => force || !existsSync(file);
const need = (src) => {
  if (!existsSync(src)) throw new Error(`Missing source: ${src}`);
  return src;
};
const fit = "scale=540:960:force_original_aspect_ratio=decrease,pad=540:960:(ow-iw)/2:(oh-ih)/2,setsar=1";

async function videos() {
  mkdirSync(join(out, "work"), { recursive: true });
  const keep = onlyFeatured ? new Set((await import("../content/site.mjs")).featured.map((v) => v.id)) : null;
  for (const [id, src, posterAt] of videoSources) {
    if (keep && !keep.has(id)) continue;
    const mp4 = join(out, "work", `${id}.mp4`);
    const poster = join(out, "work", `${id}.webp`);
    if (fresh(mp4)) {
      run(["-i", need(src), "-map", "0:v:0", "-map", "0:a:0?", "-vf", `${fit},fps=30`, "-c:v", "libx264", "-preset", "slow", "-crf", "28",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-c:a", "aac", "-b:a", "96k", "-ac", "2", mp4]);
      console.log("video", id);
    }
    if (fresh(poster)) run(["-ss", String(posterAt), "-i", need(src), "-frames:v", "1", "-vf", fit, "-c:v", "libwebp", "-quality", "74", poster]);
  }
}

function frames() {
  mkdirSync(join(out, "frames"), { recursive: true });
  for (const [id, sheet, g, tiles] of frameSources) {
    tiles.forEach((tile, i) => {
      const file = join(out, "frames", `${id}-${i + 1}.webp`);
      if (!fresh(file)) return;
      const col = tile % g.cols;
      const row = Math.floor(tile / g.cols);
      const x = Math.floor(g.pad + col * (g.w + g.pad));
      const y = Math.floor(g.pad + row * (g.h + g.pad));
      run(["-i", need(sheet), "-vf", `crop=${Math.floor(g.w)}:${Math.floor(g.h)}:${x}:${y},scale=360:-2`, "-c:v", "libwebp", "-quality", "76", file]);
    });
    console.log("frames", id);
  }
  for (const [id, src] of stillSources) {
    const file = join(out, "frames", `${id}.webp`);
    if (fresh(file)) run(["-i", need(src), "-vf", "scale=540:-2", "-c:v", "libwebp", "-quality", "78", file]);
  }
  const cover = join(out, "frames", "event-new-year-cover.webp");
  if (fresh(cover)) run(["-i", need(join(QP, "NEW YEAR 2027 TEASER - COVER.jpg")), "-vf", "scale=540:-2", "-c:v", "libwebp", "-quality", "76", cover]);
}

function logos() {
  mkdirSync(join(out, "sites"), { recursive: true });
  for (const [slug, src] of logoSources) {
    const svg = src.endsWith(".svg");
    const file = join(out, "sites", `${slug}.${svg ? "svg" : "webp"}`);
    if (!fresh(file)) continue;
    if (svg) copyFileSync(need(src), file);
    else run(["-i", need(src), "-vf", "scale='min(640,iw)':-2,format=rgba", "-c:v", "libwebp", "-quality", "82", "-pix_fmt", "yuva420p", file]);
    console.log("logo", slug);
  }
}

function heroReel() {
  const file = join(out, "work", "hero-reel.mp4");
  const poster = join(out, "work", "hero-reel.webp");
  const t = HERO_SEGMENT_SECONDS;
  if (fresh(file)) {
    const inputs = [];
    const chains = [];
    heroSegments.forEach((s, i) => {
      if (s.still) {
        inputs.push("-framerate", "24", "-loop", "1", "-t", String(t), "-i", need(s.still));
        chains.push(`[${i}:v]scale=1080:1920,zoompan=z='1+0.0011*in':d=1:s=432x768:fps=24,setsar=1,format=yuv420p[v${i}]`);
      } else {
        inputs.push("-ss", String(s.ss), "-t", String(t), "-i", need(s.src));
        chains.push(`[${i}:v]${fit},scale=432:768,fps=24,format=yuv420p[v${i}]`);
      }
    });
    const concat = heroSegments.map((_, i) => `[v${i}]`).join("") + `concat=n=${heroSegments.length}:v=1:a=0[out]`;
    run([...inputs, "-filter_complex", [...chains, concat].join(";"), "-map", "[out]", "-c:v", "libx264", "-preset", "slower", "-crf", "30",
      "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", file]);
    console.log("hero reel");
  }
  if (fresh(poster)) run(["-ss", "0.8", "-i", file, "-frames:v", "1", "-c:v", "libwebp", "-quality", "74", poster]);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await videos();
  frames();
  logos();
  heroReel();
  console.log("Media ready in", out);
}
