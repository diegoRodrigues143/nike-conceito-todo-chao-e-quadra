"use client";
import { useState } from "react"; import { ENCONTROS, chaoDe } from "@/dados/loja"; import { useSacola } from "@/store/sacola";
export function Encontros() {
  const [a, setA] = useState(ENCONTROS[0].id), e = ENCONTROS.find((x) => x.id === a)!, c = chaoDe(e.chao)!; const idas = useSacola((s) => s.idas), ir = useSacola((s) => s.ir), vou = idas.includes(e.id);
  return (
    <section className="encontros">
      <div className="agenda"><h2>Tem jogo essa semana</h2>{ENCONTROS.map((x) => <button key={x.id} type="button" aria-pressed={x.id === a} onClick={() => setA(x.id)}><b>{x.dia}</b><span>{x.nome}{idas.includes(x.id) && <small>Você vai</small>}</span><em>{x.hora}</em></button>)}</div>
      <div className="mapa" style={{ backgroundColor: c.cor, backgroundImage: `linear-gradient(${c.cor}cc, ${c.cor}cc), url(/fotos/chao-${c.id}.jpg)`, color: c.tinta }}>
        <svg key={e.id} viewBox="0 0 430 320" aria-hidden><path d={e.rota} pathLength={1} /></svg>
        <div className="mapa-pe"><div><h3>{e.nome}</h3><p>{e.dado}<br />{e.lugar}</p></div><button type="button" className={`botao ${vou ? "claro" : "laranja"}`} aria-pressed={vou} onClick={() => ir(e.id)}>{vou ? "Marcado, até lá" : "Vou nesse"}</button></div>
      </div>
    </section>
  );
}
