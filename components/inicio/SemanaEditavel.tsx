"use client";

import { useEffect, useRef, useState } from "react";
import { hojeISO } from "@/lib/datas";
import type { LinhaSemana } from "@/lib/rotina";

type Campo = "manha" | "noite";
type Modo = "semana" | "hoje";

interface Bloco {
  horario?: string;
  descricao: string;
}

const DIAS_POR_INDICE = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
const NOME_DIA: Record<string, string> = {
  seg: "Segunda",
  ter: "Terça",
  qua: "Quarta",
  qui: "Quinta",
  sex: "Sexta",
  sab: "Sábado",
  dom: "Domingo",
};

const REGEX_HORARIO =
  /^(\d{1,2}h\d{0,2}\s?[–-]\s?\d{1,2}h\d{0,2}|\d{1,2}\s?[–-]\s?\d{1,2}h\d{0,2}|\d{1,2}h\d{0,2})\s+(.+)$/i;

function normalizarDia(dia: string): string {
  return dia
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .slice(0, 3);
}

function tituloDia(dia: string): string {
  return NOME_DIA[normalizarDia(dia)] ?? dia;
}

function quebrarBlocos(texto: string): Bloco[] {
  const limpo = texto.trim();
  if (!limpo || limpo === "—") return [];
  return limpo
    .split(/\s*·\s*|\n+/)
    .map((parte) => parte.trim())
    .filter(Boolean)
    .map((parte) => {
      const m = parte.match(REGEX_HORARIO);
      return m ? { horario: m[1], descricao: m[2] } : { descricao: parte };
    });
}

function IconeSol() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="h-3.5 w-3.5 shrink-0 text-amber-600"
    >
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconeLua() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="h-3.5 w-3.5 shrink-0 text-slate-600"
    >
      <path
        d="M12.8 10.2A5.3 5.3 0 0 1 5.8 3.2a5.5 5.5 0 1 0 7 7Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BlocoPeriodo({
  linha,
  campo,
  ehHoje,
  onSalvar,
}: {
  linha: LinhaSemana;
  campo: Campo;
  ehHoje: boolean;
  onSalvar: (ordem: number, campo: Campo, valor: string) => void;
}) {
  const [editando, setEditando] = useState(false);
  const [rascunho, setRascunho] = useState(linha[campo]);
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!editando || !ref.current) return;
    const el = ref.current;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [editando]);

  function abrirEdicao() {
    setRascunho(linha[campo] === "—" ? "" : linha[campo]);
    setEditando(true);
  }

  function confirmar() {
    setEditando(false);
    onSalvar(linha.ordem, campo, rascunho);
  }

  function cancelar() {
    setRascunho(linha[campo]);
    setEditando(false);
  }

  const ehManha = campo === "manha";
  const labelPeriodo = ehManha ? "Manhã" : "Noite";
  const fundoPeriodo = ehManha
    ? "bg-amber-50/80 ring-amber-900/[0.07] hover:bg-amber-50"
    : "bg-slate-100/80 ring-slate-900/[0.06] hover:bg-slate-100";
  const corBadgeHorario = ehHoje
    ? ehManha
      ? "bg-primary/15 text-primary-strong"
      : "bg-slate-800 text-white"
    : ehManha
      ? "bg-amber-200/65 text-amber-950"
      : "bg-slate-200/90 text-slate-800";
  const corPonto = ehManha ? "bg-amber-500/65" : "bg-slate-400";

  if (editando) {
    return (
      <div className={`min-w-0 rounded-xl p-3 ring-1 ${fundoPeriodo}`}>
        <div className="mb-1.5 flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-wide text-muted">
          {ehManha ? <IconeSol /> : <IconeLua />}
          <span>{labelPeriodo}</span>
        </div>
        <textarea
          ref={ref}
          rows={2}
          value={rascunho}
          aria-label={`${linha.dia}, ${labelPeriodo.toLowerCase()}`}
          onChange={(e) => {
            setRascunho(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = `${e.target.scrollHeight}px`;
          }}
          onBlur={confirmar}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              confirmar();
            }
            if (e.key === "Escape") {
              e.preventDefault();
              cancelar();
            }
          }}
          className="w-full resize-none overflow-hidden rounded-lg bg-surface px-2.5 py-2 text-[0.88rem] leading-snug text-foreground ring-2 ring-primary/35 focus:outline-none"
        />
        <p className="mt-1.5 text-[0.71rem] text-muted">
          Enter salva · Esc cancela · use <span className="font-mono">·</span> pra quebrar em itens
        </p>
      </div>
    );
  }

  const blocos = quebrarBlocos(linha[campo]);

  return (
    <button
      type="button"
      onClick={abrirEdicao}
      aria-label={`Editar ${linha.dia}, ${labelPeriodo.toLowerCase()}`}
      className={`group flex w-full min-w-0 flex-col rounded-xl p-3 text-left ring-1 transition-colors ${fundoPeriodo}`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-wide text-muted">
          {ehManha ? <IconeSol /> : <IconeLua />}
          <span>{labelPeriodo}</span>
        </span>
        <span className="text-[0.7rem] text-muted opacity-0 transition-opacity group-hover:opacity-100">
          Editar
        </span>
      </div>

      {blocos.length === 0 ? (
        <span className="text-[0.88rem] text-muted">—</span>
      ) : (
        <ul className="space-y-1.5">
          {blocos.map((bloco, i) => (
            <li key={i} className="flex items-start gap-2 text-[0.86rem] leading-snug text-foreground/90">
              {bloco.horario ? (
                <span
                  className={`mt-[0.05rem] shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[0.72rem] font-semibold tabular-nums ${corBadgeHorario}`}
                >
                  {bloco.horario}
                </span>
              ) : blocos.length > 1 ? (
                <span
                  aria-hidden="true"
                  className={`mt-[0.44rem] h-1.5 w-1.5 shrink-0 rounded-full ${corPonto}`}
                />
              ) : null}
              <span className="min-w-0 break-words">{bloco.descricao}</span>
            </li>
          ))}
        </ul>
      )}
    </button>
  );
}

function CardDia({
  linha,
  ehHoje,
  destaque,
  onSalvar,
}: {
  linha: LinhaSemana;
  ehHoje: boolean;
  destaque: boolean;
  onSalvar: (ordem: number, campo: Campo, valor: string) => void;
}) {
  return (
    <article
      className={`rounded-2xl p-3.5 transition-colors sm:p-4 ${
        ehHoje
          ? "bg-primary-soft/60 ring-1 ring-primary/30"
          : "bg-background/70 ring-1 ring-black/[0.055]"
      } ${destaque ? "md:col-span-2" : ""}`}
    >
      <header className="mb-3 flex items-center justify-between gap-2 px-0.5">
        <div className="flex items-center gap-2">
          <h3
            className={`text-[0.98rem] font-semibold tracking-[-0.015em] ${
              ehHoje ? "text-primary-strong" : "text-foreground"
            }`}
          >
            {tituloDia(linha.dia)}
          </h3>
          {ehHoje && (
            <span className="rounded-full bg-primary px-2 py-0.5 text-[0.68rem] font-semibold tracking-wide text-white">
              Hoje
            </span>
          )}
        </div>
        <span className="font-mono text-[0.72rem] uppercase text-muted">{linha.dia}</span>
      </header>

      <div className={`grid gap-2.5 ${destaque ? "md:grid-cols-2" : "grid-cols-1"}`}>
        <BlocoPeriodo linha={linha} campo="manha" ehHoje={ehHoje} onSalvar={onSalvar} />
        <BlocoPeriodo linha={linha} campo="noite" ehHoje={ehHoje} onSalvar={onSalvar} />
      </div>
    </article>
  );
}

// Roteiro semanal em cards visuais (Manhã/Noite) com o dia atual em destaque no topo.
// Clique em qualquer bloco para editar; Enter ou sair salva; Esc cancela.
export function SemanaEditavel({ linhasIniciais }: { linhasIniciais: LinhaSemana[] }) {
  const [linhas, setLinhas] = useState(linhasIniciais);
  const [modo, setModo] = useState<Modo>("semana");
  const [erro, setErro] = useState<string | null>(null);
  const [hoje] = useState(hojeISO);

  const diaAtual = DIAS_POR_INDICE[new Date(`${hoje}T12:00:00`).getDay()];

  function salvar(ordem: number, campo: Campo, valor: string) {
    const anterior = linhas.find((l) => l.ordem === ordem)?.[campo];
    const final = valor.trim() || "—";
    if (final === anterior) return;
    setLinhas((prev) => prev.map((l) => (l.ordem === ordem ? { ...l, [campo]: final } : l)));
    fetch("/api/semana", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ordem, campo, valor: final }),
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        setErro(null);
      })
      .catch(() => {
        setLinhas((prev) => prev.map((l) => (l.ordem === ordem ? { ...l, [campo]: anterior ?? "—" } : l)));
        setErro("Não consegui salvar a semana. Tente de novo.");
      });
  }

  const linhaHoje = linhas.find((l) => normalizarDia(l.dia) === diaAtual);
  const outrosDias = linhas.filter((l) => l !== linhaHoje);

  return (
    <section aria-labelledby="titulo-semana" className="painel p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 px-0.5">
        <div>
          <h2 id="titulo-semana" className="text-lg font-semibold">
            Semana
          </h2>
          <p className="mt-0.5 text-sm text-muted">Toque em Manhã ou Noite pra editar.</p>
        </div>

        <div className="segmentos" role="group" aria-label="Visualização da semana">
          <button
            type="button"
            className="segmento"
            aria-pressed={modo === "semana"}
            onClick={() => setModo("semana")}
          >
            Semana
          </button>
          <button
            type="button"
            className="segmento"
            aria-pressed={modo === "hoje"}
            onClick={() => setModo("hoje")}
          >
            Só hoje
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {linhaHoje && (
          <CardDia linha={linhaHoje} ehHoje destaque onSalvar={salvar} />
        )}
        {modo === "semana" &&
          outrosDias.map((l) => (
            <CardDia key={l.ordem} linha={l} ehHoje={false} destaque={false} onSalvar={salvar} />
          ))}
        {modo === "hoje" && !linhaHoje &&
          linhas.map((l) => (
            <CardDia key={l.ordem} linha={l} ehHoje={false} destaque={false} onSalvar={salvar} />
          ))}
      </div>

      {erro && <p className="mt-3 px-0.5 text-sm text-danger">{erro}</p>}
    </section>
  );
}
