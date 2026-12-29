import { Suspense } from "react"; import { Vitrine } from "@/components/vitrine";
export const metadata = { title: "Tênis" };
export default function Loja() { return <Suspense fallback={<div className="loja-topo"><h1>Todos os chãos</h1></div>}><Vitrine /></Suspense>; }
