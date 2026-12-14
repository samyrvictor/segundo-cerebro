// Copia as notas da trilha (Cold Vault, repo privado no GitHub) pra `fontes`,
// pra abrirem dentro do app em /nota/trilha-*. Rodar de novo quando editar uma nota.
// Uso (dentro de frontend/): npm run trilha-notas

import fs from "node:fs/promises";
import path from "node:path";

process.loadEnvFile(path.resolve(import.meta.dirname, "..", ".env.local"));

import { caminhoNoArsenal, slugDaNota, URLS_TRILHA } from "@/lib/trilha";
import { salvarPaginaFixa } from "@/lib/wiki";

const ARSENAL = path.resolve(import.meta.dirname, "..", "..", "..", "..", "ia-arsenal-estudos");

const caminhos = [...URLS_TRILHA].map(caminhoNoArsenal).filter((c): c is string => c !== null);

async function main() {
  for (const caminho of caminhos) {
    // Tira o frontmatter na mão: algumas notas têm YAML inválido (ex.: "ex.: 90:26").
    const corpo = (await fs.readFile(path.join(ARSENAL, caminho), "utf-8")).replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "").trim();
    const titulo = corpo.match(/^# (.+)$/m)?.[1].trim() ?? path.basename(caminho, ".md");
    const { slug } = await salvarPaginaFixa({ slug: slugDaNota(caminho), titulo, plataforma: "ia-arsenal-estudos", corpo });
    console.log(`ok  /nota/${slug}  ←  ${caminho}`);
  }
  console.log(`${caminhos.length} notas copiadas.`);
}

main();
