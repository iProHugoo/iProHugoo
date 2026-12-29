// Cobrinha dos commits (github.com/Platane/snk), só com as últimas semanas.
import { mkdirSync, writeFileSync } from "node:fs";
import { generateSnakeAnimation } from "generate-snake-animation";

const SEMANAS = 12;
const consulta = globalThis.fetch;
globalThis.fetch = async (...pedido) => {
  const resposta = await consulta(...pedido);
  if (!resposta.ok) return resposta;
  const dados = await resposta.json();
  const calendario = dados.data?.user?.contributionsCollection?.contributionCalendar;
  if (calendario) calendario.weeks = calendario.weeks.slice(-SEMANAS);
  return new Response(JSON.stringify(dados));
};

const base = { sizeCell: 16, sizeDot: 12, sizeDotBorderRadius: 2, colorDotBorder: "#1b1f230a" };
const temas = {
  claro: { ...base, colorSnake: "#0094ab", colorEmpty: "#ebedf0", colorDots: { 1: "#9be9a8", 2: "#40c463", 3: "#30a14e", 4: "#216e39" } },
  escuro: { ...base, colorSnake: "#00e2f8", colorEmpty: "#161b22", colorDots: { 1: "#01311f", 2: "#034525", 3: "#0f6d31", 4: "#00c647" } },
};
const desenhos = await generateSnakeAnimation(
  { platform: "github", username: process.env.USUARIO, githubToken: process.env.GITHUB_TOKEN },
  Object.values(temas).map((drawOptions) => ({ format: "svg", drawOptions, animationOptions: { stepDurationMs: 100, frameByStep: 1 } })),
);
mkdirSync("saida", { recursive: true });
Object.keys(temas).forEach((tema, i) => writeFileSync(`saida/cobrinha-${tema}.svg`, desenhos[i]));
