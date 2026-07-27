import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { PDFParse } from "pdf-parse";

const PDF_PATH = "F:/Downloads/Zenlabs brochure (1).pdf";
const OUT_DIR = path.resolve("public/images/brochure");
const TEXT_OUT = path.resolve("scripts/brochure-content.txt");

const buffer = await readFile(PDF_PATH);
const parser = new PDFParse({ data: buffer });

const infoResult = await parser.getInfo({ parsePageInfo: true });
const textResult = await parser.getText();
const imageResult = await parser.getImage({ imageThreshold: 50 });

await parser.destroy();

await mkdir(OUT_DIR, { recursive: true });
await writeFile(TEXT_OUT, textResult.text, "utf8");

let imageIndex = 0;
const manifest = [];

for (const page of imageResult.pages) {
  for (const image of page.images) {
    imageIndex += 1;
    const ext = image.kind === "jpeg" ? "jpg" : image.kind || "png";
    const filename = `brochure-${String(imageIndex).padStart(2, "0")}-p${page.pageNumber}.${ext}`;
    const outPath = path.join(OUT_DIR, filename);
    await writeFile(outPath, image.data);
    manifest.push({
      file: `/images/brochure/${filename}`,
      page: page.pageNumber,
      width: image.width,
      height: image.height,
      kind: image.kind,
    });
  }
}

await writeFile(
  path.resolve("scripts/brochure-images.json"),
  JSON.stringify({ pages: infoResult.total, images: manifest }, null, 2),
  "utf8"
);

console.log("Pages:", infoResult.total);
console.log("Text length:", textResult.text.length);
console.log("Images saved:", manifest.length);
console.log("Text ->", TEXT_OUT);
manifest.forEach((m) => console.log(`${m.file} (${m.width}x${m.height})`));
