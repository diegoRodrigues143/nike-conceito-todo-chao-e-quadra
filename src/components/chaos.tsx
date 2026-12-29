"use client";
import Image from "next/image"; import Link from "next/link"; import { useState } from "react"; import { CHAOS, TENIS, reais } from "@/dados/loja";
/** Quatro faixas de chão. A que recebe o ponteiro, o foco ou o toque abre e mostra o par. */
export function Chaos() {
  const [a, setA] = useState(0);
  return (
    <section id="chao" className="chaos">
      <header><h2>Onde você pisa?</h2></header>
      <div className="faixas">
        {CHAOS.map((c, i) => { const t = TENIS.find((x) => x.chao === c.id)!; return (
          <article key={c.id} className={`faixa ${a === i ? "aberta" : ""}`} style={{ ["--cor" as string]: c.cor, ["--tinta" as string]: c.tinta }} onPointerEnter={(e) => { if (e.pointerType === "mouse") setA(i); }}>
            <Image src={`/fotos/chao-${c.id}.jpg`} alt="" fill sizes="(min-width: 800px) 60vw, 100vw" className="faixa-chao" />
            <button type="button" className="faixa-nome" aria-expanded={a === i} onClick={() => setA(i)} onFocus={() => setA(i)}><span>{c.nome}</span></button>
            <div className="faixa-dentro" inert={a !== i}>
              <Link href={`/tenis/${t.id}`} className="faixa-par"><Image src={`/fotos/${t.id}-1.jpg`} alt={`Par de ${t.nome} visto de cima`} fill sizes="(min-width: 800px) 28vw, 60vw" /></Link>
              <div className="faixa-texto"><p>{c.texto}</p><p className="faixa-preco"><b>{t.nome}</b> {reais(t.preco)}</p><Link href={`/loja?chao=${c.id}`} className="botao claro">Tênis de {c.esporte.toLowerCase()}</Link></div>
            </div>
          </article>); })}
      </div>
    </section>
  );
}
