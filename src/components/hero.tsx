"use client";
import Link from "next/link"; import { useRef } from "react"; import { motion, useScroll, useTransform } from "motion/react";
/** A foto, a tinta e o corredor no mesmo SVG: o título é pintado na perspectiva das faixas e passa por baixo da sombra. */
const CHAO = (x: number, y: number) => `matrix(.948 .319 -.66 .56 ${x} ${y})`;
function Linha({ x, y, t, corpo, i }: { x: number; y: number; t: string; corpo: number; i: number }) {
  return <g transform={CHAO(x, y)}><text className="tinta" style={{ fontSize: corpo, ["--i" as string]: i }}>{t}</text></g>;
}
export function Hero() {
  const ref = useRef<HTMLElement>(null); const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const zoom = useTransform(scrollYProgress, [0, 1], [1, 1.22]), y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  return (
    <section ref={ref} className="hero">
      <h1 className="so-leitor">Nike: todo chão é quadra</h1>
      <motion.svg style={{ scale: zoom, y }} viewBox="0 0 1536 1024" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs><pattern id="grao" width="512" height="512" patternUnits="userSpaceOnUse"><image href="/fotos/tinta.png" width="512" height="512" /></pattern><mask id="gasto" style={{ maskType: "alpha" }}><rect width="1536" height="1024" fill="url(#grao)" /></mask></defs>
        <image href="/fotos/hero.jpg" width="1536" height="1024" />
        <g mask="url(#gasto)">
          <g className="so-largo"><Linha x={318} y={250} t="TODO CHÃO" corpo={300} i={0} /><Linha x={112} y={428} t="É QUADRA" corpo={300} i={1} /></g>
          <g className="so-estreito"><Linha x={612} y={222} t="TODO" corpo={184} i={0} /><Linha x={622} y={655} t="CHÃO É" corpo={140} i={1} /><Linha x={552} y={724} t="QUADRA" corpo={146} i={2} /></g>
        </g>
        <image href="/fotos/hero-corredor.webp" width="1536" height="1024" />
      </motion.svg>
      <div className="hero-pe"><p>Asfalto, quadra, society ou concreto. Diga onde você pisa e a gente mostra o tênis.</p><div><Link href="#chao" className="botao laranja">Escolher meu chão</Link><Link href="/loja" className="botao claro">Ver todos</Link></div></div>
    </section>
  );
}
