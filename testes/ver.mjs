// Fotos de conferência: node testes/ver.mjs pasta largura   (URL_BASE padrão http://localhost:3500)
import { chromium } from "playwright-core";
const [pasta, larg = "1440", ...so] = process.argv.slice(2), W = +larg, movel = W < 700, U = process.env.URL_BASE ?? "http://localhost:3500";
const b = await chromium.launch({ channel: "chrome" }); const p = await b.newPage({ viewport: { width: W, height: movel ? 844 : 900 }, isMobile: movel, hasTouch: movel });
p.on("console", (m) => { if (m.type() === "error") console.log("console:", m.text().slice(0, 200)); }); p.on("pageerror", (e) => console.log("erro:", e.message));
const quer = (n) => !so.length || so.some((s) => n.startsWith(s)); const f = async (n) => { if (quer(n)) await p.screenshot({ path: `${pasta}/${W}-${n}.jpg`, type: "jpeg", quality: 80 }); };
const ver = async (n, sel, k = 0) => { if (!quer(n)) return; await p.evaluate(([s, k]) => { const r = document.querySelector(s).getBoundingClientRect(); window.scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * k, behavior: "instant" }); }, [sel, k]); await p.waitForTimeout(1100); await f(n); };
await p.goto(U); await p.waitForTimeout(2600); await f("01-inicio"); await ver("02-chao", ".faixas", .5);
if (quer("02")) { await p.locator(".faixa-nome").nth(2).click(); await p.waitForTimeout(1100); await f("02-chao2"); }
await ver("03-novos", ".novos", .3); await ver("04-ruas0", ".ruas", 0); await ver("04-ruas1", ".ruas", .5); await ver("04-ruas2", ".ruas", 1); await ver("05-encontros", ".encontros", movel ? 1 : .5); await ver("06-noite", ".noite"); await ver("07-rodape", ".rodape", 1);
console.log("lateral", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
if (quer("08")) { await p.goto(U + "/loja?chao=quadra"); await p.waitForTimeout(1500); await f("08-loja"); }
if (quer("09")) { await p.goto(U + "/tenis/ladeira"); await p.waitForTimeout(1200); await f("09-produto"); await p.locator(".tamanhos input:enabled").nth(3).check({ force: true }); await p.getByRole("button", { name: "Colocar na sacola" }).click(); await p.waitForTimeout(900); await f("09-sacola"); }
if (quer("10")) { await p.goto(U + "/encontros"); await p.waitForTimeout(1200); await f("10-encontros"); } if (quer("11")) { await p.goto(U + "/conceito"); await p.waitForTimeout(900); await f("11-conceito"); }
await b.close();
