import { slugify } from "./slug";

// Fonte da verdade da ordem: Samyr-OS/Estudos/trilha-consultoria-ia.md
const YT = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const GH_BASE = "https://github.com/samyrvictor/ia-arsenal-estudos/blob/main/";
const GH = (p: string) => GH_BASE + p;
const TD = (f: string) => GH(`instagram-teardowns/youtube-teardowns/${f}`);
const NC = (f: string) => GH(`sanc-os/notas-canais/${f}`);

type Aula = [titulo: string, url: string];

export const SEMANAS: { nome: string; aulas: Aula[] }[] = [
  {
    nome: "Semana 1 — Tese & mercado",
    aulas: [
      ["Matheus Dias: 3 modelos de 2027, consultoria de IA ⭐", YT("SdMa3eW6xow")],
      ["Nota: Faggion, o apocalipse do SaaS", TD("05-bruno-faggion-apocalipse-do-saas.md")],
      ["Matheus Dias: empresa enxuta + agentes, processo antes da IA", YT("HzN1Duh6_7c")],
      ["Faggion: próxima onda = fazer o impossível", YT("3jKkFcb0jvQ")],
      ["Alfredo Soares: software vertical → dados → crédito → equity", YT("WVS1khb8O0o")],
      ["Nota: canal do Bruno Faggion", NC("bruno-faggion-canal.md")],
      ["Reel: 4 ideias de riqueza do Naval", "https://www.instagram.com/ogustavovieiras/reel/DeMka-shuxg/"],
    ],
  },
  {
    nome: "Semana 2 — Consultoria & diagnóstico",
    aulas: [
      ["Pirâmide Operacional → Playbook → Estratégico", YT("KPEsRCl2y74")],
      ["10 lições em 40+ empresas", YT("zKk3lvzpYko")],
      ["80% falham por falta de mapeamento: checklist de 8 pontos", YT("l8fwraT5LtM")],
      ["Nota: Anwar, fechar o primeiro projeto de IA", TD("04-anwar-hermuche-fechar-primeiro-projeto-de-ia.md")],
      ["Nota: canal do Rodrigo Lopes", NC("rodrigo-lopes-canal-completo.md")],
      ["Nota: posicionamento & oferta", NC("posicionamento-oferta.md")],
      ["Reel: 8 automações pra vender como serviço (com preço)", "https://www.instagram.com/matheushunoff/reel/DenRhuIPfpn/"],
      ["Ronnald: como empresas de serviço de IA fazem dinheiro", YT("DWOFnYsp4H8")],
      ["Ronnald: receita recorrente com serviços de IA", YT("KZTikIIOwzs")],
      ["Ronnald: precifique seu serviço de IA como a Anthropic", YT("12lQ6G5-A6s")],
    ],
  },
  {
    nome: "Semana 3 — Prospecção & venda",
    aulas: [
      ["Playbook comercial 0 → 3 cases", GH("sanc-os/PLAYBOOK-COMERCIAL-0-A-3-CASES.md")],
      ["Captação pra empresas que precisam de cliente", YT("IImHwv3H8Dw")],
      ["5 processos que vendem em pitch B2B", YT("7_JzYDGBTms")],
      ["Proposta HTML na Vercel pós-call", YT("4QIUhUvu104")],
      ["Theo × Kfer: prospecção no WhatsApp e ancoragem", YT("mtzzlFqP5nc")],
      ["Nota: canal do Victor Baggio", NC("victor-baggio-canal.md")],
      ["Reel: reunião de vendas em 2 etapas (diagnóstico → proposta)", "https://www.instagram.com/lucasmag.ai/reel/DQ8FmYoACnK/"],
      ["Reel: 3 coisas que o lead precisa ouvir", "https://www.instagram.com/lucasmag.ai/reel/Dee96gQskrV/"],
    ],
  },
  {
    nome: "Semana 4 — Entrega técnica",
    aulas: [
      ["Ronnald Hawk: always-on agents", YT("GO6KZ2sooGY")],
      ["Speed-to-lead < 1 min", YT("dWQV4sv-Ves")],
      ["Anti-ban 2026 no WhatsApp", YT("MyfXgocoi_c")],
      ["Guardrails de entrada e saída em PT-BR", YT("y05K-Vx4Hwk")],
      ["6 travas de segurança", YT("mAV4xlcCcqY")],
      ["Nota: agentes (técnico)", NC("agentes-tecnico.md")],
      ["Nota: custos da API do WhatsApp", NC("whatsapp-api-custos.md")],
    ],
  },
  {
    nome: "Semana 5 — Cases reais",
    aulas: [
      ["Franquia de funilaria: 2 agentes 90/10", YT("1JTZCSjDZsA")],
      ["Concessionária com 600 leads/dia", YT("DkTzo9SPIGw")],
      ["SDR imobiliária 24/7", YT("pduA4jEPCKA")],
      ["Purificadores no WhatsApp", YT("rtOstD6pkpY")],
      ["Deixar pronto pros clientes", YT("wMsOV_dlsFM")],
      ["Cartela de produtos", YT("s1TRmtBKeaA")],
      ["Nota: canal do Kelvin Cleto (precificação)", NC("kelvin-cleto-canal.md")],
    ],
  },
  {
    nome: "Semana 6 — Sua operação + autoridade",
    aulas: [
      ["Segundo cérebro empresarial em 5 camadas", YT("tQarPhy-0ZQ")],
      ["Hermes no WhatsApp da equipe", YT("44uGHQnYV0Q")],
      ["Rotina Sala de Guerra das 7h", YT("m04HfcoVi-I")],
      ["Nota: Enzzo & Well, implementação simples", TD("06-enzzo-well-implementacao-simples-e-segundo-cerebro.md")],
      ["Nota: Bruno Nardon, conteúdo que vende", TD("07-bruno-nardon-conteudo-como-estrategia-vendas-g4.md")],
    ],
  },
  // Trilha técnica, em paralelo (Seg/Qui): Anwar = o porquê, Ronnald = como montar.
  {
    nome: "🔧 Técnico T1 — O agente por dentro (harness)",
    aulas: [
      ["Nota: pilares técnicos (Anwar × Ronnald)", NC("tecnicos-pilares.md")],
      ["Anwar: HARNESS, aula completa (101 min)", YT("1VdfeYSGokk")],
      ["Ronnald: o segredo do Claude Code não é o modelo", YT("fVdXQR4ctTo")],
      ["Ronnald: como construir agentes (sem hype)", YT("o1BqdXblTeo")],
      ["Ronnald: agentes × workflows, 4 exemplos", YT("1B1KHOeEpAQ")],
      ["Ronnald: guia de arquitetura de agentes 2026", YT("2AGkhMnh4ZU")],
    ],
  },
  {
    nome: "🔧 Técnico T2 — Contexto & custo",
    aulas: [
      ["Anwar: engenharia de contexto, a habilidade mais importante", YT("d4SiZLgE-KQ")],
      ["Anwar: estruturar projetos de IA (Backprop #003)", YT("MWyd6c7-D9o")],
      ["Ronnald: engenharia de contexto com exemplos", YT("aMJUnOeOs2k")],
      ["Ronnald: prompt caching do jeito certo", YT("65oPW7pf0VE")],
      ["Anwar: a IA te cobra diferente por frases idênticas", YT("TKypLu74_0o")],
    ],
  },
  {
    nome: "🔧 Técnico T3 — Dados, RAG & memória",
    aulas: [
      ["Anwar: RAG ainda faz sentido?", YT("otnlhaOiaxo")],
      ["Anwar: RAG, tudo que precisa saber", YT("s5gv0bdALFA")],
      ["Ronnald: RAG em produção, semântica não basta", YT("KFk_WtdAigY")],
      ["Ronnald: agente RAG perfeito em 5 passos", YT("LZoLvV7p25A")],
      ["Ronnald: Postgres é tudo que sua IA precisa", YT("m-SqTgZDiAc")],
      ["Ronnald: memória em agentes (como implementa)", YT("1OEkjwmEOi8")],
    ],
  },
  {
    nome: "🔧 Técnico T4 — Roteador, guardrails & ferramentas",
    aulas: [
      ["Ronnald: router na prática", YT("F5A5VHAbBbQ")],
      ["Anwar: guardrails explicados", YT("3tBVmMQ_cZ8")],
      ["Ronnald: guardrails, o controle que falta", YT("gGY1vn94rV8")],
      ["Anwar: skills ou MCP, qual usar e quando", YT("gwaxIoysfa0")],
      ["Anwar: Claude Skills pra automatizar processo", YT("VeUcY5cn0NM")],
      ["Ronnald: OpenRouter do jeito certo (fallback de provedor)", YT("3nM_gAVnOBo")],
    ],
  },
  {
    nome: "🔧 Técnico T5 — Qualidade: evals & observabilidade",
    aulas: [
      ["Ronnald: evaluators, seu agente não está pronto sem isso", YT("ME8J4iBWVIo")],
      ["Ronnald: 100% de acerto pagando centavos", YT("5g5rqrsqOZQ")],
      ["Ronnald: LLM as a Judge", YT("Xr-IWF4GIiU")],
      ["Ronnald: parei de confiar em benchmarks", YT("zzhEz8jkM1s")],
      ["Ronnald: tracing com Langfuse", YT("OpO9z12XgOk")],
      ["Anwar: observabilidade com Langfuse", YT("UErl-MrETKg")],
    ],
  },
  {
    nome: "🔧 Técnico T6 — Produção",
    aulas: [
      ["Ronnald: engenharia de IA, o manual pra parar de brincar", YT("qJeDPgTEfp0")],
      ["Ronnald: agente profissional da ideia à nuvem", YT("ObX84gnxdHM")],
      ["Ronnald: por que abandonou o N8N", YT("L0kyaLJ7YiQ")],
      ["Ronnald: workers em background (Dynamic Workflows)", YT("JAz0jPetSjI")],
      ["Ronnald: loop engineering = agente com verificação", YT("ij9a55_rib4")],
      ["Ronnald: infraestrutura de IA na prática", YT("Psue1dCqop0")],
      ["Nota: dossiê completo do Anwar", NC("anwar-hermuche-canal.md")],
      ["Nota: dossiê completo do Ronnald", NC("ronnald-hawk-canal.md")],
    ],
  },
];

// Só estas URLs podem ser marcadas (a API valida contra isto).
export const URLS_TRILHA = new Set(SEMANAS.flatMap((s) => s.aulas.map(([, url]) => url)));

// O repo do GitHub é privado (dá 404 deslogado), então as notas abrem dentro do app,
// copiadas pra `fontes` por scripts/trilha-notas.ts. A URL do GitHub segue como id do progresso.
export const caminhoNoArsenal = (url: string) => (url.startsWith(GH_BASE) ? url.slice(GH_BASE.length) : null);
export const slugDaNota = (caminho: string) => `trilha-${slugify(caminho.split("/").pop()!.replace(/\.md$/, ""))}`;
export function linkDaAula(url: string) {
  const caminho = caminhoNoArsenal(url);
  return caminho ? `/nota/${slugDaNota(caminho)}` : url;
}
