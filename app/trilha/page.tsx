import { TrilhaView } from "@/components/TrilhaView";

export default function TrilhaPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <h1 className="text-4xl font-bold tracking-[-0.03em]">Trilha: Consultoria de IA</h1>
      <p className="mt-2 max-w-lg text-sm text-muted">
        6 semanas, 1 aula por sessão. Negócio na Ter/Sex, 🔧 Técnico (Anwar + Ronnald) em paralelo na Seg/Qui. Depois de cada uma, anota no diário: &ldquo;roubo pro Sanc: ___&rdquo;.
      </p>
      <TrilhaView />
    </div>
  );
}
