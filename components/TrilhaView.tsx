"use client";

import { useEffect, useState } from "react";
import { Check } from "./Check";
import { SEMANAS, URLS_TRILHA, linkDaAula } from "@/lib/trilha";

// Progresso antigo, de quando a trilha salvava só no navegador. Migrado pro Supabase no 1º load.
const CHAVE_ANTIGA = "trilha-consultoria-ia";

function salvar(ids: string[], feito: boolean) {
  return fetch("/api/trilha", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids, feito }),
  }).then((res) => {
    if (!res.ok) throw new Error();
  });
}

export function TrilhaView() {
  const [feitas, setFeitas] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/trilha")
      .then((res) => res.json())
      .then((data) => {
        const doBanco: string[] = data.feitas ?? [];
        let locais: string[] = [];
        try {
          locais = JSON.parse(localStorage.getItem(CHAVE_ANTIGA) ?? "[]");
        } catch {}
        const faltando = locais.filter((u) => URLS_TRILHA.has(u) && !doBanco.includes(u));
        setFeitas([...doBanco, ...faltando]);
        if (faltando.length) salvar(faltando, true).then(() => localStorage.removeItem(CHAVE_ANTIGA)).catch(() => {});
        else localStorage.removeItem(CHAVE_ANTIGA);
      })
      .catch(() => {});
  }, []);

  function alternar(url: string) {
    const feito = !feitas.includes(url);
    const antes = feitas;
    setFeitas(feito ? [...feitas, url] : feitas.filter((u) => u !== url));
    salvar([url], feito).catch(() => setFeitas(antes));
  }

  return (
    <div className="mt-8 flex flex-col gap-8">
      {SEMANAS.map((s) => {
        const total = s.aulas.length;
        const ok = s.aulas.filter(([, url]) => feitas.includes(url)).length;
        return (
          <section key={s.nome}>
            <h2 className="flex items-baseline justify-between text-lg font-semibold">
              {s.nome}
              <span className="text-xs font-normal text-muted">
                {ok}/{total}
              </span>
            </h2>
            <ul className="mt-2">
              {s.aulas.map(([titulo, url]) => (
                <li key={url} className="flex items-center gap-2">
                  <Check feito={feitas.includes(url)} label={titulo} onToggle={() => alternar(url)} />
                  <a
                    href={linkDaAula(url)}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-primary-strong hover:bg-black/[0.04]"
                  >
                    abrir ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
