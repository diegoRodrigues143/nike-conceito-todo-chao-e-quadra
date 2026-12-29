// Modelos, nomes e preços inventados para este conceito: nenhum deles existe no catálogo da Nike.
export type ChaoId = "asfalto" | "quadra" | "society" | "concreto";
export const CHAOS: { id: ChaoId; nome: string; esporte: string; cor: string; tinta: string; frase: string; texto: string; foto: string }[] = [
  { id: "asfalto", nome: "Asfalto", esporte: "Corrida", cor: "#3d3a37", tinta: "#fff", frase: "Ladeira também é treino", texto: "Espuma alta para a descida, borracha dura para o chão quente do meio-dia.", foto: "/fotos/rua-asfalto.jpg" },
  { id: "quadra", nome: "Quadra", esporte: "Basquete", cor: "#b04a2b", tinta: "#fff", frase: "A cesta sem rede conta igual", texto: "Cano firme e sola que gruda na tinta gasta da quadra do bairro.", foto: "/fotos/rua-quadra.jpg" },
  { id: "society", nome: "Society", esporte: "Futebol", cor: "#2c6b34", tinta: "#fff", frase: "Quem perde fica de fora", texto: "Travas baixas para girar na grama sintética sem prender o pé.", foto: "/fotos/rua-society.jpg" },
  { id: "concreto", nome: "Concreto", esporte: "Skate", cor: "#a9a6a0", tinta: "#151413", frase: "A marquise é de todo mundo", texto: "Camurça que aguenta lixa e sola fina para sentir a borda.", foto: "/fotos/rua-concreto.jpg" },
];
export const chaoDe = (id: string) => CHAOS.find((c) => c.id === id);

export type Tenis = { id: string; nome: string; chao: ChaoId; preco: number; cor: string; peso: number; queda: number; resumo: string; notas: Record<ChaoId, number>; detalhes: string[] };
export const TENIS: Tenis[] = [
  { id: "ladeira", nome: "Ladeira", chao: "asfalto", preco: 899.9, cor: "Branco e laranja", peso: 262, queda: 10, resumo: "Amortecido para subir forte e descer sem medo.", notas: { asfalto: 5, quadra: 2, society: 1, concreto: 3 }, detalhes: ["Espuma mais alta no calcanhar", "Malha que respira na frente do pé", "Borracha dura na zona que mais gasta"] },
  { id: "garrafao", nome: "Garrafão", chao: "quadra", preco: 1099.9, cor: "Creme e vinho", peso: 398, queda: 7, resumo: "Cano alto para brigar pelo rebote.", notas: { asfalto: 2, quadra: 5, society: 1, concreto: 4 }, detalhes: ["Cano alto acolchoado", "Couro que amacia com o uso", "Sola larga para cair com os dois pés"] },
  { id: "varzea", nome: "Várzea", chao: "society", preco: 649.9, cor: "Branco", peso: 241, queda: 5, resumo: "Couro macio e trava baixa, do jeito antigo.", notas: { asfalto: 1, quadra: 2, society: 5, concreto: 1 }, detalhes: ["Couro com costura na área do toque", "Travas curtas de borracha", "Língua acolchoada"] },
  { id: "marquise", nome: "Marquise", chao: "concreto", preco: 549.9, cor: "Preto e branco", peso: 335, queda: 3, resumo: "Camurça grossa e sola vulcanizada.", notas: { asfalto: 2, quadra: 3, society: 1, concreto: 5 }, detalhes: ["Reforço de camurça no lado do ollie", "Sola fina com boa sensação da prancha", "Palmilha que segura o impacto"] },
  { id: "meia-noite", nome: "Meia-Noite", chao: "asfalto", preco: 1199.9, cor: "Preto", peso: 228, queda: 8, resumo: "Leve e rápido, para a avenida vazia.", notas: { asfalto: 5, quadra: 2, society: 1, concreto: 2 }, detalhes: ["Espuma responsiva de perfil alto", "Cabedal fino de uma peça", "Detalhes que refletem o farol"] },
  { id: "aro", nome: "Aro 3,05", chao: "quadra", preco: 899.9, cor: "Azul", peso: 341, queda: 6, resumo: "Cano baixo para quem joga no drible.", notas: { asfalto: 2, quadra: 5, society: 1, concreto: 3 }, detalhes: ["Cano baixo que solta o tornozelo", "Malha com reforço lateral", "Sola em espinha de peixe"] },
  { id: "camisa-dez", nome: "Camisa Dez", chao: "society", preco: 799.9, cor: "Amarelo", peso: 214, queda: 4, resumo: "Malha justa para quem pede a bola.", notas: { asfalto: 1, quadra: 2, society: 5, concreto: 1 }, detalhes: ["Malha que abraça o peito do pé", "Travas pequenas em círculo", "Cadarço deslocado do chute"] },
  { id: "corrimao", nome: "Corrimão", chao: "concreto", preco: 599.9, cor: "Verde", peso: 328, queda: 3, resumo: "Sola caramelo e pegada de lixa.", notas: { asfalto: 2, quadra: 3, society: 1, concreto: 5 }, detalhes: ["Camurça de ponta a ponta", "Sola caramelo com relevo em losango", "Forro acolchoado no calcanhar"] },
];
export const tenisDe = (id: string) => TENIS.find((t) => t.id === id);
export const TAMANHOS = [36, 37, 38, 39, 40, 41, 42, 43, 44];
/** Numeração sem estoque na demonstração (varia por modelo, sempre igual). */
export const esgotado = (t: Tenis, n: number) => (n * 7 + t.id.length * 3) % 5 === 0;
export const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const NIVEL = ["", "Evite", "Quebra um galho", "Vai bem", "Muito bom", "Feito para isso"];

export type Encontro = { id: string; dia: string; hora: string; nome: string; chao: ChaoId; lugar: string; dado: string; rota: string };
export const ENCONTROS: Encontro[] = [
  { id: "ter", dia: "Terça", hora: "19h30", nome: "Subida da Penha", chao: "asfalto", lugar: "Largo da Penha, São Paulo", dado: "6 km com três ladeiras", rota: "M40 250 C90 240 90 180 140 190 S190 120 230 130 S260 50 330 60 S400 120 380 180 S300 260 230 250 S90 290 40 250" },
  { id: "qua", dia: "Quarta", hora: "20h", nome: "Rachão da firma", chao: "society", lugar: "Campo da Mooca, São Paulo", dado: "7 contra 7, dois tempos de 25 min", rota: "M40 60 H390 V260 H40 Z M215 60 V260 M175 160 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0 M40 115 H85 V205 H40 M390 115 H345 V205 H390" },
  { id: "sex", dia: "Sexta", hora: "21h", nome: "Meia quadra", chao: "quadra", lugar: "Praça Roosevelt, São Paulo", dado: "3 contra 3, quem ganha fica", rota: "M40 40 H390 V280 H40 Z M150 40 V170 H280 V40 M150 170 a65 65 0 0 0 130 0 M75 40 V90 C75 250 355 250 355 90 V40 M205 66 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0" },
  { id: "sab", dia: "Sábado", hora: "9h", nome: "Primeira base", chao: "concreto", lugar: "Parque da Independência, São Paulo", dado: "Aula aberta para quem nunca subiu", rota: "M30 90 H90 C100 230 180 250 215 250 S330 230 340 90 H400 M90 90 V60 M340 90 V60 M130 285 H300 M30 285 H60 M370 285 H400" },
];
