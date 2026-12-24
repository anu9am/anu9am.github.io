import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { test } from "node:test";
import { parse } from "parse5";

// Use the actual filenames so a Windows checkout catches case mismatches on GitHub Pages.
const files = new Set(
  readdirSync("dist", { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative("dist", join(entry.parentPath, entry.name)).split(sep).join("/")),
);

function* elements(node) {
  if (node.tagName) {
    const attrs = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]));
    yield { tag: node.tagName, attrs, node };
  }
  for (const child of node.childNodes ?? []) yield* elements(child);
}

const pages = new Map();
for (const file of files) {
  if (!file.endsWith(".html")) continue;
  const document = parse(readFileSync("dist/" + file, "utf8"));
  pages.set(file, [...elements(document)]);
}

test("the homepage and custom error page are built", () => {
  assert.ok(pages.has("index.html"));
  assert.ok(pages.has("404.html"));
});

test("the homepage opens the CV PDF in a new tab", () => {
  const cv = pages.get("index.html").filter(({ attrs }) => attrs.href?.endsWith(".pdf"));
  assert.equal(cv.length, 1);
  assert.equal(cv[0].attrs.target, "_blank");
  assert.ok(!("download" in cv[0].attrs));
});

test("the homepage and both hand pages show the demo and link to the project", () => {
  for (const file of [
    "index.html",
    "CREATEInternship/index.html",
    "OpenParametricHand/index.html",
  ]) {
    const demo = pages.get(file).filter(({ attrs }) => "data-hand-demo" in attrs);
    assert.equal(demo.length, 1, file);
    const nodes = [...elements(demo[0].node)];
    assert.ok(nodes.some(({ attrs }) => attrs.src === "/Photos/CREATE_Lab/Demonstration.gif"));
    if (file === "index.html") {
      assert.ok(
        nodes.some(({ attrs }) => attrs.src === "/Logos/EPFL-wordmark.svg" && attrs.alt === "EPFL"),
      );
    }
    const target =
      file === "index.html"
        ? "/OpenParametricHand/"
        : "https://sites.google.com/view/open-parametric-hand/projects/voice-and-gesture-control";
    assert.ok(
      nodes.some(({ attrs }) => attrs.href === target),
      file,
    );
  }
});

test("the homepage leads with ORCID in the academic profile links", () => {
  const profiles = pages
    .get("index.html")
    .find(({ attrs }) => attrs["aria-label"] === "Academic profiles");
  const hosts = [...elements(profiles.node)]
    .filter(({ tag }) => tag === "a")
    .map(({ attrs }) => new URL(attrs.href).hostname);
  assert.deepEqual(hosts, ["orcid.org", "scholar.google.com"]);
});

test("the expandable navigation includes every project, internship and achievement on the homepage", () => {
  const home = pages.get("index.html");
  const menus = home.filter(({ tag, attrs }) => tag === "details" && attrs.name === "navigation");
  const destinations = new Set();
  const overviews = menus.map(({ node }) => {
    const items = [...elements(node)];
    assert.equal(items.filter(({ tag }) => tag === "summary").length, 1);
    const links = items.filter(({ tag }) => tag === "a");
    assert.ok(links.length >= 2);
    for (const { attrs } of links) {
      if (attrs.href.startsWith("/achievements/"))
        assert.equal(links[0].attrs.href, "/#hackathons");
      destinations.add(attrs.href);
    }
    return links[0].attrs.href;
  });
  assert.deepEqual(overviews, [
    "/#work",
    "/#publications",
    "/#projects",
    "/#hackathons",
    "/#education",
    "#contact",
  ]);
  for (const id of ["work", "projects", "hackathons"]) {
    const section = home.find(({ attrs }) => attrs.id === id);
    for (const { tag, attrs } of elements(section.node)) {
      if (tag === "a" && attrs.href.startsWith("/")) {
        assert.ok(destinations.has(attrs.href), "Missing navigation link for " + attrs.href);
      }
    }
  }
});

test("detail pages identify the current destination and link back through breadcrumbs", () => {
  for (const [file, nodes] of pages) {
    if (file === "index.html" || !file.endsWith("/index.html") || file.startsWith("blog/"))
      continue;
    const path = "/" + file.replace(/index\.html$/, "");
    const nav = nodes.find(({ attrs }) => attrs["aria-label"] === "Main");
    const active = [...elements(nav.node)].filter(({ attrs }) => attrs["aria-current"] === "page");
    assert.deepEqual(
      active.map(({ attrs }) => attrs.href),
      [path],
      file,
    );
    const trail = nodes.find(({ attrs }) => attrs["aria-label"] === "Breadcrumb");
    assert.ok(trail, file);
    const crumbs = [...elements(trail.node)];
    assert.ok(
      crumbs.some(({ attrs }) => attrs["aria-current"] === "page"),
      file,
    );
    const parents = crumbs.filter(({ tag }) => tag === "a").map(({ attrs }) => attrs.href);
    assert.equal(parents[0], "/", file);
    if (/^\/achievements\/e-yantra\/.+/.test(path))
      assert.equal(parents.at(-1), "/achievements/e-yantra/");
  }
});

test("case studies link directly to their sections and certificates", () => {
  for (const [file, nodes] of pages) {
    if (!nodes.some(({ attrs }) => attrs.id === "certificate")) continue;
    const nav = nodes.find(({ attrs }) => attrs["aria-label"] === "On this page");
    assert.ok(nav, file);
    const targets = [...elements(nav.node)]
      .filter(({ tag }) => tag === "a")
      .map(({ attrs }) => attrs.href);
    assert.ok(targets.length >= 3 && targets.includes("#certificate"), file);
    assert.ok(
      targets.every((href) => href.startsWith("#")),
      file,
    );
    assert.equal(new Set(targets).size, targets.length, file);
  }
});

test("the project list keeps every project accessible with native disclosure", () => {
  const nodes = pages.get("index.html");
  const projectList = nodes.find(({ attrs }) => attrs.id === "projects");
  const items = [...elements(projectList.node)];
  const disclosure = items.find(({ tag }) => tag === "details");
  assert.ok(disclosure && !("open" in disclosure.attrs));
  const all = items.filter(({ tag }) => tag === "article");
  const more = [...elements(disclosure.node)].filter(({ tag }) => tag === "article");
  assert.equal(all.length - more.length, 3);
  const menu = nodes.find(({ attrs }) => attrs["data-branch"] === "projects");
  const urls = [...elements(menu.node)]
    .filter(({ tag, attrs }) => tag === "a" && !attrs.href.includes("#"))
    .map(({ attrs }) => attrs.href);
  assert.deepEqual(
    all.map(({ node }) => [...elements(node)].find(({ tag }) => tag === "a").attrs.href).sort(),
    urls.sort(),
  );
});

test("the error page offers direct routes to the portfolio", () => {
  const nav = pages.get("404.html").find(({ attrs }) => attrs["aria-label"] === "Find a page");
  const urls = [...elements(nav.node)].map(({ attrs }) => attrs.href);
  for (const target of ["/", "/#work", "/#publications", "/#projects", "/#education"])
    assert.ok(urls.includes(target));
});

test("each achievement links to its own gallery or season selection", () => {
  const section = pages.get("index.html").find(({ attrs }) => attrs.id === "hackathons");
  const rows = [...elements(section.node)].filter(({ tag }) => tag === "li");
  assert.ok(rows.length >= 4);
  const destinations = new Set();
  for (const row of rows) {
    const links = [...elements(row.node)].filter(({ tag }) => tag === "a");
    assert.equal(links.length, 1);
    const href = links[0].attrs.href;
    assert.match(href, /^\/achievements\/[a-z0-9-]+\/$/);
    destinations.add(href);
    const detail = pages.get(href.slice(1) + "index.html");
    if (href === "/achievements/e-yantra/") {
      assert.ok(detail.some(({ attrs }) => "data-seasons" in attrs));
      continue;
    }
    const gallery = detail.find(({ attrs }) => "data-gallery" in attrs);
    assert.ok(gallery, href);
    assert.ok(
      [...elements(gallery.node)].some(({ tag, attrs }) => tag === "img" && attrs.alt.trim()),
    );
  }
  assert.equal(destinations.size, rows.length);
});

test("the two e-Yantra cards lead to the correct seasons and project certificates", () => {
  const base = "achievements/e-yantra/";
  const cards = pages.get(base + "index.html").find(({ attrs }) => "data-seasons" in attrs);
  const links = [...elements(cards.node)]
    .filter(({ tag }) => tag === "a")
    .map(({ attrs }) => attrs.href);
  assert.deepEqual(links, ["/achievements/e-yantra/2024-25/", "/achievements/e-yantra/2025-26/"]);
  for (const [i, project] of ["BalancingBuilderBot", "MazeSolverBot"].entries()) {
    const season = pages.get(links[i].slice(1) + "index.html");
    assert.ok(season.some(({ attrs }) => attrs.href === "#certificate"));
    assert.ok(season.some(({ attrs }) => "data-gallery" in attrs));
    assert.ok(pages.get(project + "/index.html").some(({ attrs }) => attrs.href === links[i]));
  }
});

test("the Maze Solver card and gallery use their own photos", () => {
  const base = "achievements/e-yantra/";
  const cards = pages.get(base + "index.html").find(({ attrs }) => "data-seasons" in attrs);
  const card = [...elements(cards.node)].find(
    ({ attrs }) => attrs.href === "/achievements/e-yantra/2025-26/",
  );
  assert.ok(
    [...elements(card.node)].some(
      ({ attrs }) => attrs.src === "/Photos/Competitions/Maze-Anupam.png",
    ),
  );
  const season = pages.get(base + "2025-26/index.html");
  for (const [src, alt] of [
    ["/Photos/Projects/MazeSolver/DE0NanoFPGA.png", "The DE0-Nano kit for the hardware round"],
    ["/Photos/Competitions/Maze-Workbench.jpg", "Assembling the Maze Solver Bot at the workbench"],
  ]) {
    assert.ok(season.some(({ attrs }) => attrs.src === src && attrs.alt === alt));
  }
});

test("every certificate reserves space and links to a full-size image", () => {
  for (const [file, nodes] of pages) {
    const section = nodes.find(({ attrs }) => attrs.id === "certificate");
    if (!section) continue;
    assert.ok("data-gallery" in section.attrs, file);
    const images = [...elements(section.node)].filter(({ tag }) => tag === "img");
    assert.ok(images.length, file);
    for (const { node, attrs } of images) {
      assert.ok(Number(attrs.width) > 0 && Number(attrs.height) > 0, file);
      assert.equal(node.parentNode.tagName, "a", file);
      assert.equal(
        node.parentNode.attrs.find(({ name }) => name === "href")?.value,
        attrs.src,
        file,
      );
    }
  }
});

test("competition pages show the same certificates and team members as their projects", () => {
  for (const [slug, project] of [
    ["e-yantra/2024-25", "BalancingBuilderBot"],
    ["e-yantra/2025-26", "MazeSolverBot"],
    ["technoxian", "FastLFR"],
    ["medha-2024", "DermaScan"],
  ]) {
    const event = pages.get("achievements/" + slug + "/index.html");
    const build = pages.get(project + "/index.html");
    const sections = slug.startsWith("e-yantra/") ? ["certificate", "team"] : ["certificate"];
    for (const id of sections) {
      const images = (page) => {
        const section = page.find(({ attrs }) => attrs.id === id);
        assert.ok(section, slug + " #" + id);
        return [...elements(section.node)]
          .filter(({ tag }) => tag === "img")
          .map(({ attrs }) => attrs.src);
      };
      assert.deepEqual(images(event), images(build));
    }
  }
});

test("detail heroes use unframed SVG marks and preserve the homepage badges", () => {
  for (const [path, page] of pages) {
    if (!path.startsWith("achievements/") && !path.endsWith("Internship/index.html")) continue;
    const logo = page.find(({ attrs }) => attrs.class === "hero-institution");
    assert.ok(logo, path);
    assert.match(logo.attrs.src, /^\/(institution-logos\/\w+|Logos\/EPFL-wordmark)\.svg$/);
    const svg = readFileSync("dist" + logo.attrs.src, "utf8");
    assert.doesNotMatch(svg, /<rect[^>]*width="512"[^>]*height="512"/);
  }
  const home = pages.get("index.html");
  assert.ok(home.some(({ attrs }) => attrs.src === "/Logos/EPFL.svg"));
  assert.ok(!home.some(({ attrs }) => attrs.src?.startsWith("/institution-logos/")));
});

test("e-Yantra seasons show the arena, official source and matching project run", () => {
  for (const [year, project] of [
    ["2024-25", "BalancingBuilderBot"],
    ["2025-26", "MazeSolverBot"],
  ]) {
    const season = pages.get("achievements/e-yantra/" + year + "/index.html");
    const build = pages.get(project + "/index.html");
    assert.ok(season.some(({ attrs }) => attrs.src?.endsWith("-Arena.png")));
    assert.ok(
      season.some(({ attrs }) =>
        attrs.href?.startsWith("https://eyrc" + year.slice(2, 4) + ".e-yantra.org/"),
      ),
    );
    const film = season.find(({ tag }) => tag === "video");
    assert.ok(build.some(({ tag, attrs }) => tag === "video" && attrs.src === film.attrs.src));
    assert.ok(!season.some(({ attrs }) => attrs.id === "hardware-stack"));
    assert.ok(build.some(({ attrs }) => attrs.id === "hardware-stack"));
    const certificate = build.find(({ attrs }) => attrs.id === "certificate");
    assert.ok("data-gallery" in certificate.attrs);
    assert.equal([...elements(certificate.node)].filter(({ tag }) => tag === "a").length, 2);
    for (const { node } of [...season, ...build].filter(({ attrs }) => "data-robot-run" in attrs)) {
      const items = [...elements(node)];
      const video = items.find(({ tag }) => tag === "video").attrs;
      assert.ok("controls" in video && "playsinline" in video && !("autoplay" in video));
      assert.equal(video.preload, "none");
      assert.ok(video.poster && video["aria-label"]);
      let last = -1;
      const chapters = items.filter(({ attrs }) => "data-seek" in attrs);
      assert.ok(chapters.length >= 3);
      for (const { attrs } of chapters) {
        assert.ok(Number(attrs["data-seek"]) > last);
        last = Number(attrs["data-seek"]);
        assert.equal(attrs.href, video.src + "#t=" + last);
      }
    }
  }
});

test("technology labels have a vector icon or the original OpenSCAD image", () => {
  for (const [file, nodes] of pages) {
    const stack = nodes.find(({ attrs }) => attrs.id === "tech-stack");
    if (!stack) continue;
    const icons = [...elements(stack.node)].filter(({ tag }) => tag === "img" || tag === "svg");
    assert.ok(icons.length > 0, file);
    for (const { tag, attrs } of icons) {
      if (tag === "img")
        assert.ok(attrs.src.endsWith(".svg") || attrs.src === "/Icons/openscad.png", attrs.src);
    }
    assert.ok(![...elements(stack.node)].some(({ attrs }) => attrs.title === "Icon coming soon"));
  }
});

test("the site serves both rectangular flags locally", () => {
  const images = [...pages.values()].flat().filter(({ tag }) => tag === "img");
  for (const src of ["/flags/in.svg", "/flags/ch.svg"]) {
    const flag = images.find(({ attrs }) => attrs.src === src);
    assert.ok(flag, "Missing " + src);
    assert.equal(Number(flag.attrs.width) / Number(flag.attrs.height), 4 / 3);
  }
});

for (const [file, nodes] of pages) {
  const canonical = nodes.find(({ attrs }) => attrs.rel === "canonical")?.attrs.href;
  const path = "/" + file.replace(/index\.html$/, "");

  test(file + " shares the navigation and contact footer", () => {
    assert.equal(nodes.filter(({ attrs }) => "data-theme-toggle" in attrs).length, 1);
    const contact = nodes.find(({ attrs }) => attrs.id === "contact");
    assert.equal(contact.tag, "footer");
    const footer = [...elements(contact.node)];
    const profiles = footer
      .filter(({ tag, attrs }) => tag === "a" && attrs.href.startsWith("https://"))
      .map(({ attrs }) => new URL(attrs.href).hostname);
    assert.deepEqual(profiles, ["orcid.org", "scholar.google.com", "linkedin.com", "github.com"]);
    const email = footer.find(({ attrs }) => attrs.href?.startsWith("mailto:"));
    const copy = footer.find(({ attrs }) => "data-copy-text" in attrs);
    assert.equal(email.attrs.href, "mailto:" + copy.attrs["data-copy-text"]);
    assert.ok(!footer.some(({ attrs }) => /^(tel:|https:\/\/wa\.me\/)/.test(attrs.href)));
  });

  test(file + " has page metadata and accessible markup", () => {
    assert.ok(canonical, "Missing canonical URL");
    assert.equal(new URL(canonical).pathname, path);
    assert.ok(nodes.some(({ attrs }) => attrs.name === "description" && attrs.content?.trim()));
    assert.equal(nodes.filter(({ tag }) => tag === "h1").length, 1, "Expected one h1");
    const ids = new Set();
    for (const { tag, attrs } of nodes) {
      if (tag === "img") assert.ok("alt" in attrs, "Missing alt on " + attrs.src);
      if (!attrs.id) continue;
      assert.ok(!ids.has(attrs.id), "Duplicate ID " + attrs.id);
      ids.add(attrs.id);
    }
    if (nodes.some(({ attrs }) => "data-gallery" in attrs)) {
      assert.ok(ids.has("gallery-viewer"), "Missing gallery dialog");
    }
  });

  test(file + " links to existing local pages and assets", () => {
    const base = new URL(path, canonical);
    for (const { attrs } of nodes) {
      for (const value of [attrs.href, attrs.src, attrs.poster]) {
        if (value === undefined) continue;
        assert.ok(value.trim(), "Empty URL");
        const url = new URL(value, base);
        if (url.origin !== base.origin) continue;
        const target = decodeURIComponent(url.pathname.slice(1));
        const index = target.replace(/\/?$/, "/") + "index.html";
        const destination = target === "" ? "index.html" : pages.has(index) ? index : target;
        if (pages.has(index))
          assert.ok(url.pathname.endsWith("/"), "Missing trailing slash on " + value);
        assert.ok(files.has(destination), "Missing target " + value);
        if (url.hash && pages.has(destination)) {
          const id = decodeURIComponent(url.hash.slice(1));
          assert.ok(
            pages.get(destination).some(({ attrs }) => attrs.id === id),
            "Missing anchor " + value,
          );
        }
      }
    }
  });
}

test("BibTeX copy buttons match the citation files and research metadata", () => {
  const home = pages.get("index.html");
  const metadata = home.find(({ attrs }) => attrs.type === "application/ld+json");
  const profile = JSON.parse(metadata.node.childNodes[0].value);
  assert.equal(profile["@type"], "ProfilePage");
  const buttons = home.filter(
    ({ tag, attrs }) => tag === "button" && attrs["aria-label"]?.startsWith("Copy BibTeX"),
  );
  assert.equal(buttons.length, profile.mentions.length);
  assert.ok(buttons.length > 0);
  assert.ok(!home.some(({ attrs }) => attrs.href?.endsWith(".bib")));
  const citations = buttons.map(({ attrs, node }) => {
    let article = node.parentNode;
    while (article && article.tagName !== "article") article = article.parentNode;
    const id = article.attrs.find(({ name }) => name === "id").value;
    const text = readFileSync("dist/citations/" + id + ".bib", "utf8");
    assert.equal(attrs["data-copy-text"], text);
    return text;
  });
  for (const paper of profile.mentions) {
    const citation = citations.find((text) => text.includes("doi = {" + paper.identifier + "}"));
    assert.ok(citation, "Missing BibTeX for " + paper.name);
    assert.ok(citation.includes(paper.name));
    assert.ok(citation.includes(paper.author.map(({ name }) => name).join(" and ")));
    const preprint = home.find(({ attrs }) => attrs.href === paper.url);
    assert.ok(preprint);
    assert.ok([...elements(preprint.node)].some(({ attrs }) => attrs.alt === "arXiv"));
  }
});

test("publication status, preprint actions and project evidence agree", () => {
  const home = pages.get("index.html");
  const papers = home.filter(({ attrs }) => "data-publication-status" in attrs);
  assert.equal(papers.length, 3);
  for (const { node, attrs } of papers) {
    const parts = [...elements(node)];
    const underReview = attrs["data-publication-status"] === "Under review";
    const hasPreprint = parts.some(({ attrs }) =>
      attrs.href?.startsWith("https://doi.org/10.48550/arXiv."),
    );
    const hasCitation = parts.some(({ attrs }) => attrs["data-clipboard"] === "BibTeX");
    assert.equal(hasPreprint, !underReview, attrs.id);
    assert.equal(hasCitation, !underReview, attrs.id);
    const evidence = parts.find(
      ({ attrs }) => attrs.href?.startsWith("/") && attrs.href.includes("#"),
    );
    assert.ok(evidence, attrs.id);
    const [route, id] = evidence.attrs.href.split("#");
    const section = pages.get(route.slice(1) + "index.html").find(({ attrs }) => attrs.id === id);
    assert.ok(section, attrs.id);
    if (hasPreprint) {
      const result = [...elements(section.node)];
      assert.ok(result.some(({ tag }) => tag === "table"));
      assert.ok(result.some(({ attrs }) => attrs.href?.startsWith("https://arxiv.org/pdf/")));
    }
  }
});

test("each featured or expanded project has a diagram, results and project documentation", () => {
  const home = pages.get("index.html");
  const list = home.find(({ attrs }) => attrs.id === "projects");
  const links = [...elements(list.node)].filter(
    ({ tag, attrs }) => tag === "a" && attrs.href.startsWith("/"),
  );
  assert.equal(links.length, 6);
  const repositories = new Set();
  for (const {
    attrs: { href },
  } of links) {
    const detail = pages.get(href.slice(1) + "index.html");
    const results = detail.find(({ attrs }) => attrs.id === "experiments");
    assert.ok(results, href);
    assert.ok(
      [...elements(results.node)].some(({ attrs }) => attrs.class === "system-diagram"),
      href,
    );
    const repository = detail.find(({ attrs }) =>
      attrs.href?.startsWith("https://github.com/anu9am/"),
    );
    assert.ok(repository, href);
    repositories.add(repository.attrs.href);
  }
  assert.equal(repositories.size, links.length);
});

test("the patent number can be copied and checked against the published journal", () => {
  const section = pages.get("index.html").find(({ attrs }) => attrs.id === "patent");
  const items = [...elements(section.node)];
  const control = items.find(({ attrs }) => attrs["data-clipboard"] === "Application number");
  assert.ok(
    [...elements(control.node)].some(({ attrs }) => attrs["data-copy-text"] === "202511061177"),
  );
  assert.ok(
    items.some(({ attrs }) => attrs.href?.startsWith("https://search.ipindia.gov.in/IPOJournal/")),
  );
});
