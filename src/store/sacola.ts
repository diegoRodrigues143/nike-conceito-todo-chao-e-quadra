"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { tenisDe } from "@/dados/loja";
export type Item = { id: string; tam: number; q: number };
type E = { itens: Item[]; idas: string[]; aberta: boolean; feito: string | null; por: (id: string, tam: number) => void; mudar: (id: string, tam: number, d: number) => void; ir: (id: string) => void; abrir: (v: boolean) => void; concluir: () => void };
/** Sacola e encontros marcados ficam só no navegador. */
export const useSacola = create<E>()(persist((set) => ({
  itens: [], idas: [], aberta: false, feito: null,
  por: (id, tam) => set((s) => ({ feito: null, aberta: true, itens: s.itens.some((i) => i.id === id && i.tam === tam) ? s.itens.map((i) => (i.id === id && i.tam === tam ? { ...i, q: Math.min(5, i.q + 1) } : i)) : [{ id, tam, q: 1 }, ...s.itens] })),
  mudar: (id, tam, d) => set((s) => ({ itens: s.itens.map((i) => (i.id === id && i.tam === tam ? { ...i, q: Math.min(5, i.q + d) } : i)).filter((i) => i.q > 0) })),
  ir: (id) => set((s) => ({ idas: s.idas.includes(id) ? s.idas.filter((x) => x !== id) : [...s.idas, id] })),
  abrir: (aberta) => set((s) => ({ aberta, feito: aberta ? null : s.feito })),
  concluir: () => set((s) => ({ itens: [], feito: s.itens.map((i) => tenisDe(i.id)?.nome).join(", ") })),
}), { name: "nike-conceito", version: 1, skipHydration: true, partialize: ({ itens, idas }) => ({ itens, idas }), merge: (v, a) => { const s = (v ?? {}) as Partial<E>; return { ...a, idas: s.idas ?? [], itens: (s.itens ?? []).filter((i) => tenisDe(i.id)) }; } }));
