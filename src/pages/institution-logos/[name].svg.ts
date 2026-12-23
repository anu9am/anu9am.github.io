import { readFile } from "node:fs/promises";
import type { APIRoute, GetStaticPaths } from "astro";

export const prerender = true;

// These homepage badges have a single square backdrop behind the original vector artwork.
export const getStaticPaths = (() =>
  ["IIT_Madras", "IIT_Bombay", "eYantra", "HMEL", "Technoxian", "BETIC"].map((name) => ({
    params: { name },
    props: { name },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ name: string }> = async ({ props: { name } }) => {
  const svg = await readFile("public/Logos/" + name + ".svg", "utf8");
  const artwork = svg.replace(/<rect class="cls-\d+" width="512" height="512"\/>/, "");
  if (artwork === svg) throw new Error("Check the background layer in " + name + ".svg");
  // Only the HMEL lettering inherits the SVG's default black fill.
  const logo =
    name === "HMEL"
      ? artwork.replace("</style>", "@media (prefers-color-scheme: dark){svg{fill:white}}</style>")
      : artwork;
  return new Response(logo, { headers: { "Content-Type": "image/svg+xml" } });
};
