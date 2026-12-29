"use client";
import Image from "next/image"; import Link from "next/link"; import { useRef } from "react"; import { motion, useScroll, useSpring, useTransform } from "motion/react"; import { CHAOS, type ChaoId } from "@/dados/loja";
function Foto({ c, i }: { c: (typeof CHAOS)[number]; i: number }) {
  const ref = useRef<HTMLElement>(null); const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <article ref={ref} className={`rua rua-${i}`}>
      <Link href={`/loja?chao=${c.id as ChaoId}`} className="rua-foto"><motion.div style={{ y }}><Image src={c.foto} alt={`${c.esporte} de rua`} fill sizes="(min-width: 800px) 46vw, 92vw" /></motion.div></Link>
      <h3>{c.frase}</h3><p>{c.esporte} no {c.nome.toLowerCase() === "quadra" ? "cimento pintado" : c.nome.toLowerCase()}</p>
    </article>
  );
}
/** Uma única faixa de tinta atravessa a seção e é pintada pela rolagem. */
export function Ruas() {
  const ref = useRef<HTMLElement>(null); const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 85%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <section ref={ref} className="ruas">
      <svg viewBox="0 0 1000 2000" preserveAspectRatio="none" aria-hidden><motion.path d="M-20 60 H700 Q800 60 800 190 V520 Q800 620 690 620 H300 Q200 620 200 760 V1080 Q200 1190 320 1190 H720 Q830 1190 830 1320 V1640 Q830 1760 700 1760 H-20" style={{ pathLength: p }} vectorEffect="non-scaling-stroke" /></svg>
      <h2>A rua não tem<br />arquibancada</h2>
      {CHAOS.map((c, i) => <Foto key={c.id} c={c} i={i} />)}
    </section>
  );
}
