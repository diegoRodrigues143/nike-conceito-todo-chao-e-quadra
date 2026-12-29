import { notFound } from "next/navigation"; import { FichaTenis } from "@/components/ficha-tenis"; import { Cartao } from "@/components/cartao"; import { TENIS, tenisDe } from "@/dados/loja";
type P = { params: Promise<{ id: string }> };
export const generateStaticParams = () => TENIS.map((t) => ({ id: t.id })); export const dynamicParams = false;
export async function generateMetadata({ params }: P) { return { title: tenisDe((await params).id)?.nome }; }
export default async function Pagina({ params }: P) {
  const t = tenisDe((await params).id); if (!t) notFound(); const outros = [...TENIS.filter((x) => x.chao === t.chao && x.id !== t.id), ...TENIS.filter((x) => x.chao !== t.chao)].slice(0, 4);
  return <><FichaTenis key={t.id} t={t} /><section className="novos"><div className="novos-topo"><h2>Outros caminhos</h2></div><div className="grade">{outros.map((x) => <Cartao key={x.id} t={x} />)}</div></section></>;
}
