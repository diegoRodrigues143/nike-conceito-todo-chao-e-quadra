import Image from "next/image"; import { Encontros } from "@/components/encontros";
export const metadata = { title: "Encontros" };
export default function Pagina() { return <><section className="noite alta"><Image src="/fotos/encontro.jpg" alt="Grupo de corredores se alongando na rua ao nascer do sol" fill preload sizes="100vw" /><h1>Aparece aí</h1><p>Ninguém pergunta seu tempo, sua altura nem seu time.</p></section><Encontros /></>; }
