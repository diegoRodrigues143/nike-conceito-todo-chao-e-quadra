import type { Metadata, Viewport } from "next"; import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google"; import type { ReactNode } from "react";
import "./globals.css"; import { Partida, Rodape, Sacola, Topo } from "@/components/moldura";
const larga = Sofia_Sans_Extra_Condensed({ subsets: ["latin"], weight: "900", variable: "--f-titulo", display: "swap" });
const texto = Sofia_Sans({ subsets: ["latin"], variable: "--f-texto", display: "swap" });
export const metadata: Metadata = { metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3500"), title: { default: "Nike: todo chão é quadra | conceito não oficial", template: "%s | Nike, conceito não oficial" }, description: "Conceito independente de site esportivo para a Nike, criado para portfólio. Não é o site oficial.", robots: { index: false, follow: false } };
export const viewport: Viewport = { themeColor: "#3d3a37" };
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR" className={`${larga.variable} ${texto.variable}`}><body><a href="#conteudo" className="pular">Pular para o conteúdo</a><p className="aviso">Conceito de portfólio, sem vínculo com a Nike</p><Partida><Topo /><main id="conteudo">{children}</main><Rodape /><Sacola /></Partida></body></html>;
}
