import type { APIRoute, GetStaticPaths } from "astro";
import { formatBibTeX, preprints, type Preprint } from "@/data/publications";

export const getStaticPaths = (() =>
  preprints.map((paper) => ({
    params: { id: paper.id },
    props: { paper },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ paper: Preprint }> = ({ props: { paper } }) => {
  return new Response(formatBibTeX(paper), {
    headers: { "Content-Type": "application/x-bibtex; charset=utf-8" },
  });
};
