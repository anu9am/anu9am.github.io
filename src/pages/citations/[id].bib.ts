import type { APIRoute, GetStaticPaths } from "astro";
import { preprintDoi, preprints, type Preprint } from "@/data/publications";

export const getStaticPaths = (() =>
  preprints.map((paper) => ({
    params: { id: paper.id },
    props: { paper },
  }))) satisfies GetStaticPaths;

// These identifiers refer to the arXiv versions, not conference proceedings.
export const GET: APIRoute<{ paper: Preprint }> = ({ props: { paper } }) => {
  const citation = `@misc{${paper.id}${paper.year},
  title = {{${paper.title}}},
  author = {${paper.authors.join(" and ")}},
  year = {${paper.year}},
  archivePrefix = {arXiv},
  eprint = {${paper.arxiv}},
  doi = {${preprintDoi(paper)}}
}
`;
  return new Response(citation, {
    headers: { "Content-Type": "application/x-bibtex; charset=utf-8" },
  });
};
