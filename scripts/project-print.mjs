#!/usr/bin/env node
/**
 * Processa o print de página inteira de um projeto do portfólio (ex.: GoFullPage, PNG)
 * para o modal "Projetos que já colocamos no ar".
 *
 * Uso: pnpm print:projeto <id-do-projeto> <caminho/do/print.png>
 *   ex.: pnpm print:projeto ingles ~/Downloads/screencapture-transworld.png
 *
 * O que faz:
 * - limita a largura a 1600px (nitidez boa até em tela retina no modal de ~1100px);
 * - fatia a página em blocos de até 1600px de altura. Motivos: WebP/AVIF têm limite de
 *   16.383px por lado, uma imagem única muito alta pesa centenas de MB decodificada no
 *   celular, e as fatias permitem carregar sob demanda conforme o usuário rola;
 * - salva as fatias em WebP em public/projetos-k7/completo/<id>/ (o next/image ainda
 *   entrega AVIF/WebP no tamanho certo para cada tela);
 * - registra largura e alturas em components/k7-landing/project-prints.json.
 *
 * O PNG original não deve ir para o Git (costuma ter de 5 a 30 MB).
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MAX_WIDTH = 1600;
const SLICE_HEIGHT = 1600;
const QUALITY = 82;

const [id, input] = process.argv.slice(2);
if (!id || !input || !/^[a-z0-9-]+$/.test(id)) {
  console.error("Uso: pnpm print:projeto <id-do-projeto> <caminho/do/print.png>");
  process.exit(1);
}

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "projetos-k7", "completo", id);
const manifestPath = path.join(root, "components", "k7-landing", "project-prints.json");

// Prints muito altos passam do limite padrão de pixels do sharp.
sharp.cache(false);
const source = sharp(input, { limitInputPixels: false });
const meta = await source.metadata();
if (!meta.width || !meta.height) throw new Error("Não foi possível ler as dimensões do print.");

const width = Math.min(meta.width, MAX_WIDTH);
const resized = await sharp(input, { limitInputPixels: false })
  .resize({ width, withoutEnlargement: true })
  .flatten({ background: "#ffffff" })
  .png()
  .toBuffer({ resolveWithObject: true });
const height = resized.info.height;

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

const slices = [];
let totalBytes = 0;
for (let top = 0, index = 1; top < height; top += SLICE_HEIGHT, index++) {
  const sliceHeight = Math.min(SLICE_HEIGHT, height - top);
  const file = String(index).padStart(2, "0") + ".webp";
  const info = await sharp(resized.data, { limitInputPixels: false })
    .extract({ left: 0, top, width, height: sliceHeight })
    .webp({ quality: QUALITY, effort: 6, smartSubsample: true })
    .toFile(path.join(outDir, file));
  totalBytes += info.size;
  slices.push({ src: `/projetos-k7/completo/${id}/${file}`, height: sliceHeight });
}

let manifest = {};
try { manifest = JSON.parse(await readFile(manifestPath, "utf8")); } catch { /* primeiro print */ }
manifest[id] = { width, height, slices };
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(manifestPath, JSON.stringify(sorted, null, 2) + "\n");

console.log(`${id}: ${meta.width}x${meta.height} -> ${width}x${height}, ${slices.length} fatias, ${(totalBytes / 1024).toFixed(0)} KB no total.`);
