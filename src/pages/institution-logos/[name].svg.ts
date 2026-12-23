import { readFile } from "node:fs/promises";
import type { APIRoute, GetStaticPaths } from "astro";

export const prerender = true;

// These homepage badges have a single square backdrop behind the original vector artwork.
// Bounds of the artwork inside the original 512px badges, in SVG units.
const bounds = {
  AKTU: [71, 71, 370, 370],
  IIT_Madras: [71, 71, 370, 370],
  IIT_Bombay: [71, 75, 370, 362],
  eYantra: [86, 71, 340, 370],
  HMEL: [71, 71, 370, 370],
  Technoxian: [73, 71, 366, 370],
  BETIC: [109, 71, 294, 370],
} as const;

export const getStaticPaths = (() =>
  Object.entries(bounds).map(([name, box]) => ({
    params: { name },
    props: { name, box },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ name: string; box: readonly number[] }> = async ({
  props: { name, box },
}) => {
  const svg = await readFile("public/Logos/" + name + ".svg", "utf8");
  const artwork = svg.replace(/<rect class="cls-\d+" width="512" height="512"\/>/, "");
  if (artwork === svg) throw new Error("Check the background layer in " + name + ".svg");
  // Only the HMEL lettering inherits the SVG's default black fill.
  const logo =
    name === "HMEL"
      ? artwork.replace("</style>", "@media (prefers-color-scheme: dark){svg{fill:white}}</style>")
      : artwork;
  const cropped = logo
    .replace('width="512" height="512"', 'width="' + box[2] + '" height="' + box[3] + '"')
    .replace('viewBox="0 0 512 512"', 'viewBox="' + box.join(" ") + '"');
  return new Response(cropped, { headers: { "Content-Type": "image/svg+xml" } });
};
