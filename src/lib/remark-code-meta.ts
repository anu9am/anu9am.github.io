import type { Root } from "mdast";
import { visit } from "unist-util-visit";

export function remarkCodeMeta() {
  return (tree: Root) => {
    visit(tree, "code", (node) => {
      const meta = node.meta;
      if (!meta) return;

      const title = meta.match(/title="([^"]+)"/)?.[1];
      const data = (node.data ??= {});
      const properties = (data.hProperties ??= {});
      properties["data-meta"] = meta;
      if (title) properties["data-title"] = title;
    });
  };
}
