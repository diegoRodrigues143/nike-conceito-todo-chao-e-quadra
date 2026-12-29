"use client";
import Image from "next/image"; import { useState } from "react"; import { CHAOS, NIVEL, TAMANHOS, chaoDe, esgotado, reais, type Tenis } from "@/dados/loja"; import { useSacola } from "@/store/sacola";
export function FichaTenis({ t }: { t: Tenis }) {
  const [tam, setTam] = useState<number | null>(null), [erro, setErro] = useState(false), [piso, setPiso] = useState(t.chao); const por = useSacola((s) => s.por); const c = chaoDe(t.chao)!;
  return (
    <div className="produto">
      <div className="produto-fotos"><div><Image src={`/fotos/${t.id}-1.jpg`} alt={`${t.nome} visto de cima`} fill preload sizes="(min-width: 900px) 32vw, 100vw" /></div><div><Image src={`/fotos/${t.id}-2.jpg`} alt={`${t.nome} visto de lado`} fill sizes="(min-width: 900px) 32vw, 100vw" /></div></div>
      <div className="produto-lado">
        <p>{c.esporte} · {t.cor}</p><h1>{t.nome}</h1><p className="produto-resumo">{t.resumo}</p><p className="produto-preco">{reais(t.preco)}</p>
        <fieldset className={erro ? "erro" : ""}><legend>{erro ? "Escolha um tamanho para continuar" : "Tamanho"}</legend><div className="tamanhos">{TAMANHOS.map((n) => <label key={n}><input type="radio" name="tam" checked={tam === n} disabled={esgotado(t, n)} onChange={() => { setTam(n); setErro(false); }} /><span>{n}</span></label>)}</div></fieldset>
        <button type="button" className="botao laranja cheio" onClick={() => (tam ? por(t.id, tam) : setErro(true))}>Colocar na sacola</button>
        <section className="piso" aria-label="Como ele se sai em cada chão"><h2>E no meu chão?</h2><div className="piso-op" role="group" aria-label="Chão">{CHAOS.map((x) => <button key={x.id} type="button" aria-pressed={piso === x.id} onClick={() => setPiso(x.id)}><Image src={`/fotos/chao-${x.id}.jpg`} alt="" fill sizes="160px" /><span>{x.nome}</span></button>)}</div>
          <p className="piso-res" aria-live="polite"><b>{NIVEL[t.notas[piso]]}</b><span className="regua" aria-hidden><i style={{ transform: `scaleX(${t.notas[piso] / 5})` }} /></span></p></section>
        <dl><div><dt>Peso</dt><dd>{t.peso} g <small>no 41</small></dd></div><div><dt>Queda</dt><dd>{t.queda} mm</dd></div></dl>
        <ul>{t.detalhes.map((d) => <li key={d}>{d}</li>)}</ul>
      </div>
    </div>
  );
}
