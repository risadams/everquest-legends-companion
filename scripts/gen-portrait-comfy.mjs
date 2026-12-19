// Generates candidate pencil-sketch portraits on a LOCAL ComfyUI server, to match the
// race/class plates (the July 2026 originals came from Stable Horde; this reproduces the look).
//
//   node scripts/gen-portrait-comfy.mjs <id> "<subject>" [seed ...] [--host http://127.0.0.1:8000]
//
// Writes art/candidates/<id>_<seed>.png. Pick one, copy it to art/race-raw/<id>.png (or
// class-raw), whiten the paper if it came out grey (SDXL paper is ~205; target 255), then run
// `node scripts/optimize-class-art.mjs races|classes`. Whiten by flood-filling from the corners,
// NOT a whole-image -level: that also bleaches skin (it washed out the first Half Dark Elf).
//   magick <raw> -fuzz 9% -fill white -draw "color 2,2 floodfill" -draw "color 861,2 floodfill" \
//     -draw "color 2,1149 floodfill" -draw "color 861,1149 floodfill" <raw>
// Dark-skinned races need it spelled out in the subject ("face and hands shaded in deep charcoal
// grey graphite, dark-skinned complexion") and "pale skin, fair skin" in the negative, or SDXL
// draws them pale.
//
// ComfyUI Desktop listens on 8000 (a manual install on 8188). Uses the SDXL base checkpoint.
// Subject tips: say "bare head" + "no hood" in the subject for races (hoods hide ears/hair),
// and keep it to what's in the picture; the style lines below carry the house look.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const hostIdx = args.indexOf('--host');
const HOST = hostIdx === -1 ? 'http://127.0.0.1:8000' : args.splice(hostIdx, 2)[1];
const [id, subject, ...seedArgs] = args;
if (!id || !subject) {
  console.error('usage: node scripts/gen-portrait-comfy.mjs <id> "<subject>" [seed ...]');
  process.exit(1);
}
const seeds = seedArgs.length ? seedArgs.map(Number) : [5, 42, 1234, 8080];
const CKPT = 'sdXL_v10VAEFix.safetensors';

const positive = [
  'soft graphite pencil sketch on white paper, light delicate pencil shading, loose sketchbook linework, black and white,',
  `half-length portrait of ${subject},`,
  'classic fantasy roleplaying game character art, three-quarter view, plain white background, masterpiece'
].join(' ');
const NEG_EXTRA = process.env.NEG_EXTRA ? process.env.NEG_EXTRA + ', ' : '';
const negative =
  NEG_EXTRA + 'hood, hooded, cowl, heavy ink, solid black areas, comic book, color, colour, painting, watercolor, photo, 3d render, ' +
  'text, watermark, signature, frame, border, blurry, lowres, deformed hands, extra fingers, cropped head, nsfw, cleavage';

const graph = (seed) => ({
  1: { class_type: 'CheckpointLoaderSimple', inputs: { ckpt_name: CKPT } },
  2: { class_type: 'CLIPTextEncode', inputs: { text: positive, clip: ['1', 1] } },
  3: { class_type: 'CLIPTextEncode', inputs: { text: negative, clip: ['1', 1] } },
  4: { class_type: 'EmptyLatentImage', inputs: { width: 864, height: 1152, batch_size: 1 } },
  5: {
    class_type: 'KSampler',
    inputs: {
      model: ['1', 0], positive: ['2', 0], negative: ['3', 0], latent_image: ['4', 0],
      seed, steps: 30, cfg: 6.5, sampler_name: 'dpmpp_2m', scheduler: 'karras', denoise: 1
    }
  },
  6: { class_type: 'VAEDecode', inputs: { samples: ['5', 0], vae: ['1', 2] } },
  7: { class_type: 'SaveImage', inputs: { images: ['6', 0], filename_prefix: `eql_${id}_${seed}` } }
});

const outDir = join(ROOT, 'art', 'candidates');
mkdirSync(outDir, { recursive: true });

const queued = [];
for (const seed of seeds) {
  const res = await fetch(`${HOST}/prompt`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ prompt: graph(seed) })
  });
  const body = await res.json();
  if (!body.prompt_id) throw new Error(`ComfyUI refused the prompt: ${JSON.stringify(body).slice(0, 500)}`);
  queued.push([seed, body.prompt_id]);
}

for (const [seed, promptId] of queued) {
  for (;;) {
    const entry = (await (await fetch(`${HOST}/history/${promptId}`)).json())[promptId];
    if (entry?.status?.status_str === 'error') {
      console.error(`seed ${seed} failed: ${JSON.stringify(entry.status.messages).slice(0, 500)}`);
      break;
    }
    if (entry?.status?.completed) {
      for (const output of Object.values(entry.outputs)) {
        for (const im of output.images ?? []) {
          const q = new URLSearchParams({ filename: im.filename, subfolder: im.subfolder, type: im.type });
          const buf = Buffer.from(await (await fetch(`${HOST}/view?${q}`)).arrayBuffer());
          const out = join(outDir, `${id}_${seed}.png`);
          writeFileSync(out, buf);
          console.log(`wrote ${out}`);
        }
      }
      break;
    }
    await new Promise((r) => setTimeout(r, 2000));
  }
}
