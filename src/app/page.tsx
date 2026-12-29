import Image from "next/image"; import Link from "next/link"; import { Hero } from "@/components/hero"; import { Chaos } from "@/components/chaos"; import { Ruas } from "@/components/ruas"; import { Cartao } from "@/components/cartao"; import { Encontros } from "@/components/encontros"; import { TENIS } from "@/dados/loja";
export default function Inicio() {
  return <><Hero /><Chaos />
    <section className="novos"><div className="novos-topo"><h2>Recém-chegados<br />da rua</h2><Link href="/loja" className="botao">Ver os oito modelos</Link></div><div className="grade">{TENIS.slice(4).map((t) => <Cartao key={t.id} t={t} />)}</div></section>
    <Ruas /><Encontros />
    <section className="noite"><Image src="/fotos/noite.jpg" alt="Corredores atravessando uma avenida vazia à noite" fill sizes="100vw" /><h2>Depois das dez<br />a avenida é sua</h2><Link href="/tenis/meia-noite" className="botao claro">Conhecer o Meia-Noite</Link></section></>;
}
