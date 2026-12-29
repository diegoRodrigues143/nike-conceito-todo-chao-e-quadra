import Image from "next/image"; import Link from "next/link"; import { chaoDe, reais, type Tenis } from "@/dados/loja";
export function Cartao({ t, prioridade = false }: { t: Tenis; prioridade?: boolean }) {
  return (
    <Link href={`/tenis/${t.id}`} className="cartao">
      <div className="cartao-foto"><Image src={`/fotos/${t.id}-1.jpg`} alt={`${t.nome}, ${t.cor.toLowerCase()}, visto de cima`} fill sizes="(min-width: 600px) 45vw, 50vw" preload={prioridade} /><Image src={`/fotos/${t.id}-2.jpg`} alt="" fill sizes="50vw" className="cartao-lado" /></div>
      <h3>{t.nome}</h3><p>{chaoDe(t.chao)!.esporte} · {t.cor}</p><b>{reais(t.preco)}</b>
    </Link>
  );
}
