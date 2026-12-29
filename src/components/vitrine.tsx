"use client";
import { useRouter, useSearchParams } from "next/navigation"; import { useState } from "react"; import { CHAOS, TENIS, chaoDe } from "@/dados/loja"; import { Cartao } from "./cartao";
export function Vitrine() {
  const q = useSearchParams().get("chao") ?? "", chao = chaoDe(q), rota = useRouter(); const [ordem, setOrdem] = useState("destaque");
  const lista = TENIS.filter((t) => !chao || t.chao === chao.id).sort((a, b) => (ordem === "menor" ? a.preco - b.preco : ordem === "maior" ? b.preco - a.preco : ordem === "leve" ? a.peso - b.peso : 0));
  const ir = (id: string) => rota.replace(id ? `/loja?chao=${id}` : "/loja", { scroll: false });
  return (
    <>
      <div className="loja-topo" style={chao ? { backgroundColor: chao.cor, backgroundImage: `linear-gradient(90deg, ${chao.cor}e6, ${chao.cor}88 45%, ${chao.cor}00 80%), url(/fotos/chao-${chao.id}.jpg)`, color: chao.tinta } : undefined}><h1 key={q}>{chao ? chao.nome : "Todos os chãos"}</h1><p>{chao ? chao.texto : "Oito modelos, quatro pisos. Filtre pelo lugar onde você joga."}</p></div>
      <div className="filtros"><div role="group" aria-label="Filtrar por chão"><button type="button" aria-pressed={!chao} onClick={() => ir("")}>Todos</button>{CHAOS.map((c) => <button type="button" key={c.id} aria-pressed={q === c.id} onClick={() => ir(c.id)}><i style={{ background: c.cor }} />{c.nome}</button>)}</div>
        <label>Ordenar <select value={ordem} onChange={(e) => setOrdem(e.target.value)}><option value="destaque">Destaques</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="leve">Mais leve</option></select></label></div>
      <p className="so-leitor" aria-live="polite">{lista.length} modelos</p>
      <div className={`grade ${chao ? "dupla" : ""}`}>{lista.map((t, i) => <Cartao key={t.id} t={t} prioridade={i < 4} />)}</div>
    </>
  );
}
