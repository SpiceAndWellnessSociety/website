// Renders each page of a cookbook PDF to public/cookbook/<year>/NN.webp, cropped to the trim box.
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import { createCanvas } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import sharp from "sharp";

const [pdf, year] = process.argv.slice(2);
if (!pdf || !/^\d{4}$/.test(year ?? "")) {
  console.error("Usage: npm run cookbook:pages -- <pdf> <year>");
  process.exit(1);
}

const width = 1200;
const out = `public/cookbook/${year}`;
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const bytes = readFileSync(pdf);
// pdfjs doesn't expose the trim box; Canva exports write it as plain text, the same on every page
const trim = bytes.toString("latin1").match(/\/TrimBox\s*\[([^\]]+)\]/)?.[1].trim().split(/\s+/).map(Number);
const doc = await getDocument({ data: new Uint8Array(bytes) }).promise;
for (let n = 1; n <= doc.numPages; n++) {
  const page = await doc.getPage(n);
  const [x0, y0, x1, y1] = trim ?? page.view;
  const scale = width / (x1 - x0);
  const height = Math.round((y1 - y0) * scale);
  const [, , , viewTop] = page.view;
  const viewport = page.getViewport({ scale, offsetX: -x0 * scale, offsetY: -(viewTop - y1) * scale });
  const canvas = createCanvas(width, height);
  await page.render({ canvas, canvasContext: canvas.getContext("2d"), viewport }).promise;
  const file = `${out}/${String(n).padStart(2, "0")}.webp`;
  await sharp(canvas.toBuffer("image/png")).webp({ quality: 80 }).toFile(file);
  console.log(file);
}
