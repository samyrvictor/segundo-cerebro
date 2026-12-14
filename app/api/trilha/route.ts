import { NextRequest } from "next/server";
import { db, ok } from "@/lib/db";
import { URLS_TRILHA } from "@/lib/trilha";

export const runtime = "nodejs";

export async function GET() {
  const linhas = ok(await db().from("trilha_feitos").select("id"));
  return Response.json({ feitas: linhas.map((l) => l.id as string) });
}

// Aceita { ids: string[], feito: boolean } — vários de uma vez pra migrar o que estava no localStorage.
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const { ids, feito } = body ?? {};

  if (!Array.isArray(ids) || ids.length === 0 || !ids.every((id) => URLS_TRILHA.has(id)) || typeof feito !== "boolean") {
    return Response.json({ error: "Dados inválidos." }, { status: 400 });
  }

  if (feito) {
    ok(await db().from("trilha_feitos").upsert(ids.map((id: string) => ({ id }))));
  } else {
    ok(await db().from("trilha_feitos").delete().in("id", ids));
  }
  return Response.json({ ok: true });
}
