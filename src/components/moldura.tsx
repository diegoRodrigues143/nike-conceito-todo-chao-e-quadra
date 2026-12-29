"use client";
import Link from "next/link"; import Image from "next/image"; import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react"; import Lenis from "lenis";
import { useSacola } from "@/store/sacola"; import { reais, tenisDe } from "@/dados/loja";

export function Partida({ children }: { children: ReactNode }) {
  useEffect(() => {
    void useSacola.persist.rehydrate();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.13, anchors: true, autoRaf: true }); return () => l.destroy();
  }, []);
  return children;
}
const LINKS = [["/loja", "Tênis"], ["/encontros", "Encontros"], ["/conceito", "Sobre"]];
export function Topo() {
  const rota = usePathname(), n = useSacola((s) => s.itens.reduce((t, i) => t + i.q, 0)), abrir = useSacola((s) => s.abrir);
  const [topo, setTopo] = useState(true);
  useEffect(() => { const f = () => setTopo(scrollY < innerHeight * 0.8); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, [rota]);
  return (
    <header className={`topo ${rota === "/" ? `inicio ${topo ? "sobre" : ""}` : ""}`}>
      <Link href="/" className="marca" aria-label="Nike, início">Nike</Link>
      <nav aria-label="Principal">{LINKS.map(([h, t]) => <Link key={h} href={h} aria-current={rota.startsWith(h) ? "page" : undefined}>{t}</Link>)}</nav>
      <button type="button" onClick={() => abrir(true)} className="bt-sacola">Sacola <b key={n}>{n}</b></button>
    </header>
  );
}
export function Rodape() {
  return (
    <footer className="rodape">
      <p className="rodape-frase">Todo chão<br />é quadra</p>
      <nav aria-label="Rodapé">{LINKS.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</nav>
      <p><strong>Conceito independente de portfólio.</strong> Não é o site da Nike nem tem vínculo com ela. O nome pertence aos seus donos. Modelos, preços e encontros são inventados, e as fotos foram geradas por computador. Nada é vendido aqui.</p>
      <p>Concepção e desenvolvimento: DR Digital Studio</p>
    </footer>
  );
}
export function Sacola() {
  const { itens, aberta, feito, abrir, mudar, concluir } = useSacola(); const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current!; if (aberta && !d.open) d.showModal(); else if (!aberta && d.open) d.close(); }, [aberta]);
  const total = itens.reduce((t, i) => t + (tenisDe(i.id)?.preco ?? 0) * i.q, 0);
  return (
    <dialog ref={ref} className="sacola" aria-label="Sacola" onClose={() => abrir(false)} onClick={(e) => { if (e.target === e.currentTarget) abrir(false); }} data-lenis-prevent>
      <div className="sacola-dentro">
        <div className="sacola-topo"><h2>Sacola</h2><button type="button" onClick={() => abrir(false)}>Fechar</button></div>
        {feito ? <div className="sacola-vazia"><h3>Pedido de mentira, tênis de mentira</h3><p>Se a loja fosse real, {feito} já estaria a caminho. Nada foi cobrado nem enviado.</p><button type="button" className="botao" onClick={() => abrir(false)}>Voltar para a rua</button></div>
          : !itens.length ? <div className="sacola-vazia"><h3>Vazia por enquanto</h3><p>Escolha o chão primeiro. O tênis vem depois.</p><Link className="botao" href="/loja" onClick={() => abrir(false)}>Ver os tênis</Link></div>
          : <>
            <ul>{itens.map((i) => { const t = tenisDe(i.id)!; return (
              <li key={i.id + i.tam}><Image src={`/fotos/${t.id}-1.jpg`} alt="" width={96} height={120} /><div><Link href={`/tenis/${t.id}`} onClick={() => abrir(false)}>{t.nome}</Link><p>Tamanho {i.tam}</p>
                <div className="qtd"><button type="button" aria-label={`Tirar um ${t.nome}`} onClick={() => mudar(i.id, i.tam, -1)}>−</button><span>{i.q}</span><button type="button" aria-label={`Mais um ${t.nome}`} disabled={i.q >= 5} onClick={() => mudar(i.id, i.tam, 1)}>+</button></div></div><b>{reais(t.preco * i.q)}</b></li>); })}</ul>
            <div className="sacola-pe"><p><span>Total</span><b>{reais(total)}</b></p><button type="button" className="botao" onClick={concluir}>Finalizar demonstração</button></div>
          </>}
      </div>
    </dialog>
  );
}
