const Image = require("@11ty/eleventy-img");
const { createHash } = require("node:crypto");

module.exports = function (eleventyConfig) {
  eleventyConfig.addShortcode("currentYear", () => `${new Date().getFullYear()}`);
  // Nunjucks has no built-in `dump`/`tojson` filter (that's a Jinja2-ism) --
  // used for embedding array/object data (e.g. site.knowsAbout, site.sameAs)
  // directly into inline JSON-LD in seo-head.njk.
  eleventyConfig.addFilter("json", (value) => JSON.stringify(value));

  // Nunjucks' built-in selectattr only reads a single-level property name,
  // not a dotted path -- `selectattr("data.lang", "equalto", "fr")` silently
  // filters everything out instead of erroring, since it looks for a
  // literal "data.lang" key. Used to pre-filter collections.projects by
  // language before looping, so the card's own loop.index counts only the
  // rendered items instead of every item in the mixed-language collection.
  eleventyConfig.addFilter("byLang", (projects, lang) => projects.filter((p) => p.data.lang === lang));

  eleventyConfig.addNunjucksAsyncShortcode("image", async function (src, alt) {
    if (alt === undefined) throw new Error(`Missing alt text for image: ${src}`);
    const metadata = await Image(src, {
      widths: [400, 800, 1200],
      formats: ["webp", "jpeg"],
      outputDir: "dist/assets/img/optimized/",
      urlPath: "/assets/img/optimized/",
    });
    return Image.generateHTML(metadata, { alt, loading: "lazy", decoding: "async", sizes: "(min-width: 40rem) 50vw, 100vw" });
  });
  eleventyConfig.addPassthroughCopy("assets");
  // Honeypot files, all fake: see pieges/README.md.
  eleventyConfig.addPassthroughCopy({
    "pieges/env.txt": ".env",
    "pieges/config.json": "config.json",
    "pieges/backup.sql": "backup.sql",
    "pieges/admin.html": "admin-old/index.html",
  });

  // The standalone pages (eco, dreamscape-classement, corentin, lilou) do not use base.njk, so they get their
  // Content-Security-Policy here: only their own inline scripts run (by hash), and only their own Worker is reachable.
  eleventyConfig.addTransform("standalone-csp", function (html) {
    if (!String(this.page.outputPath).endsWith(".html") || !html.includes('<meta charset="utf-8">') || html.includes("Content-Security-Policy")) return html;
    html = html.replace(/\r\n/g, "\n"); // browsers hash the script after normalising line endings
    const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${createHash("sha256").update(m[1]).digest("base64")}'`);
    const workers = [...new Set(html.match(/https:\/\/[\w.-]+\.workers\.dev/g) || [])];
    const csp = `default-src 'none'; script-src ${hashes.join(" ") || "'none'"}; style-src 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src ${workers.join(" ") || "'none'"}; base-uri 'none'; form-action 'none'`;
    return html.replace('<meta charset="utf-8">', (m) => `${m}\n<meta http-equiv="Content-Security-Policy" content="${csp}">\n<meta name="referrer" content="strict-origin-when-cross-origin">`);
  });

  // url drives the canonical tag, hreflang alternates, Open Graph/Twitter
  // image URLs, JSON-LD, sitemap.xml, and llms.txt on every page. Custom
  // domain since 2026-09-25 (DNS at OVH, served by GitHub Pages, which
  // 301-redirects the old rubengariazzo-creator.github.io URLs here).
  // jobTitle/bio/knowsAbout/sameAs feed the sitewide JSON-LD Person node
  // (seo-head.njk) and llms.txt: one source of truth for facts about Ruben.
  // Only verified, already-published facts. The ORCID iD is the one attached
  // to every one of his Zenodo records (checked via the Zenodo API): listing
  // it in sameAs is what lets search engines and AI assistants tie the
  // research DOIs to this person rather than to a homonym.
  // New value on every build so browsers refetch the stylesheet right after a
  // deploy instead of serving a stale copy for up to 10 minutes.
  eleventyConfig.addGlobalData("buildId", Date.now().toString(36));
  eleventyConfig.addGlobalData("site", {
    url: "https://ruben-gariazzo.fr",
    name: "Ruben Gariazzo",
    jobTitle: "Engineering Student",
    school: { name: "EPF - École d'ingénieurs", url: "https://www.epf.fr" },
    orcid: "https://orcid.org/0009-0005-9359-215X",
    // Same portrait and wording as his LinkedIn profile, so every profile
    // describes one recognisable person.
    image: "/assets/img/ruben-gariazzo.jpg",
    // Studio portrait, listed first in the Person JSON-LD so Google Images has it.
    studioImage: "/assets/img/ruben-gariazzo-studio.jpg",
    headline: "Engineering Student at EPF | Computer Science, Space Engineering & Research Projects",
    bio: "an engineering student at EPF Engineering School (Paris, France) focused on computer science, space engineering and research projects, with independent physics and cryptanalysis studies published on Zenodo",
    bioZh: "法国巴黎 EPF 工程师学院在读工程师学生，专注于计算机科学、航天工程和研究项目，并在 Zenodo 上发表物理学与密码分析方面的独立研究",
    bioFr: "élève ingénieur à l'EPF (Paris, France), tourné vers l'informatique, l'ingénierie spatiale et les projets de recherche, auteur d'études indépendantes en physique et en cryptanalyse publiées sur Zenodo",
    knowsAbout: [
      "Aerospace Engineering",
      "Space Engineering",
      "Mechanical Design",
      "CATIA",
      "Simulation",
      "Computer Science",
      "Python Programming",
      "Physics Research",
      "Cryptanalysis",
      "Metrology",
    ],
    sameAs: [
      "https://www.linkedin.com/in/ruben-gariazzo",
      "https://github.com/rubengariazzo-creator",
      "https://orcid.org/0009-0005-9359-215X",
    ],
  });

  // One JSON-LD @graph per page. Every node (site, profile page, breadcrumb,
  // each research DOI) points back at the same Person @id, so search engines
  // and AI assistants merge them into one entity instead of several loose
  // "Ruben Gariazzo"s -- the homonym problem is exactly what this solves.
  eleventyConfig.addFilter("structuredData", (page, site) => {
    const personId = `${site.url}/#person`;
    const websiteId = `${site.url}/#website`;
    const L = page.lang;
    const pick = (fr, en, zh) => (L === "fr" ? fr : L === "zh" ? zh : en);
    const pageUrl = site.url + page.url;
    const graph = [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        givenName: "Ruben",
        familyName: "Gariazzo",
        alternateName: ["Ruben Gariazzo EPF", "Ruben Gariazzo ingénieur"],
        disambiguatingDescription: pick(
          "Ruben Gariazzo, élève ingénieur à l'EPF (Paris), auteur du projet de mini-fusée Icarus et d'études publiées sur Zenodo.",
          "Ruben Gariazzo, EPF engineering student (Paris), behind the Icarus mini-rocket project and studies published on Zenodo.",
          "Ruben Gariazzo，巴黎 EPF 工程师学院在读工程师学生，伊卡洛斯（Icarus）迷你火箭项目参与者，并在 Zenodo 上发表独立研究。"
        ),
        url: `${site.url}/`,
        image: [site.url + site.studioImage, site.url + site.image],
        jobTitle: site.jobTitle,
        description: pick(site.bioFr, site.bio, site.bioZh),
        homeLocation: { "@type": "Place", name: "Paris, France" },
        affiliation: { "@type": "CollegeOrUniversity", name: site.school.name, url: site.school.url },
        memberOf: { "@type": "Organization", name: "EPF Astronomie" },
        award: "Grand Prix Poésie RATP 2025 (finalist)",
        knowsAbout: site.knowsAbout,
        sameAs: site.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${site.url}/`,
        name: site.name,
        inLanguage: ["fr", "en", "zh-Hans"],
        author: { "@id": personId },
      },
    ];
    if (page.profile || page.contact) {
      graph.push({
        "@type": page.profile ? "ProfilePage" : "ContactPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.title,
        inLanguage: L === "zh" ? "zh-Hans" : L,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        // Tells Google which portrait belongs to which page (studio on the
        // homepage, the earlier photo on contact) so both get indexed.
        primaryImageOfPage: { "@type": "ImageObject", contentUrl: site.url + (page.profile ? site.studioImage : site.image) },
      });
    }
    const home = pick("/", "/en/", "/zh/");
    const projects = pick("/projets/", "/en/projects/", "/zh/projects/");
    if (page.url.startsWith(projects) && page.url !== projects) {
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: pick("Accueil", "Home", "首页"), item: site.url + home },
          { "@type": "ListItem", position: 2, name: pick("Projets", "Projects", "项目"), item: site.url + projects },
          { "@type": "ListItem", position: 3, name: page.title, item: pageUrl },
        ],
      });
    }
    // Videos: the project's own hero clip and any YouTube films embedded on the page, so Google
    // can list them in video results (the click-to-load YouTube frames hide them from its crawler).
    const videoBase = { inLanguage: L === "zh" ? "zh-Hans" : L, author: { "@id": personId }, isPartOf: { "@id": `${pageUrl}#webpage` } };
    if (page.hero && /\.mp4$/.test(page.hero.src || "")) {
      graph.push({
        "@type": "VideoObject",
        ...videoBase,
        name: page.title,
        description: page.hero.alt || page.description,
        thumbnailUrl: site.url + (page.hero.poster || site.image),
        contentUrl: site.url + page.hero.src,
        uploadDate: new Date(page.date).toISOString(),
      });
    }
    for (const v of page.youtubeVideos || []) {
      graph.push({
        "@type": "VideoObject",
        ...videoBase,
        name: v.title,
        description: v.description || v.title,
        thumbnailUrl: site.url + v.thumbnail,
        embedUrl: `https://www.youtube.com/embed/${v.id}`,
        url: `https://www.youtube.com/watch?v=${v.id}`,
        uploadDate: v.date,
        duration: v.duration,
      });
    }
    for (const pub of page.publications || []) {
      graph.push({
        "@type": pub.type,
        "@id": `https://doi.org/${pub.doi}`,
        name: pub.title,
        author: { "@id": personId },
        datePublished: pub.date,
        inLanguage: pub.lang,
        url: `https://doi.org/${pub.doi}`,
        sameAs: `https://zenodo.org/records/${pub.doi.split("zenodo.")[1]}`,
        identifier: { "@type": "PropertyValue", propertyID: "DOI", value: pub.doi },
        publisher: { "@type": "Organization", name: "Zenodo", url: "https://zenodo.org" },
        subjectOf: { "@id": `${pageUrl}#webpage`, "@type": "WebPage", url: pageUrl },
      });
    }
    // "<" escaped so no string value can ever close the <script> early.
    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  });

  function escapeAttr(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  eleventyConfig.addNunjucksAsyncShortcode("docPreview", async function (href, lang, label) {
    const title = label || href;
    // Desktop keeps the browser's own PDF viewer in an iframe; touch screens get
    // the pdf.js reader (app/src/pdf-viewer.js), because phone browsers cannot
    // scroll or zoom an embedded PDF. CSS shows exactly one of the two.
    return `<iframe src="${escapeAttr(href)}" class="doc-preview-pdf" title="${escapeAttr(title)}" loading="lazy"></iframe>` +
      `<div class="doc-pdf-viewer" data-pdf-src="${escapeAttr(href)}" data-title="${escapeAttr(title)}"></div>`;
  });

  eleventyConfig.addCollection("byTranslationKey", (api) => {
    const map = {};
    for (const p of api.getAll().filter((p) => p.data.translationKey)) {
      const key = p.data.translationKey;
      if (!map[key]) map[key] = {};
      map[key][p.data.lang] = p.url;
    }
    return map;
  });

  // Prev/next + "N/total" position within a language's project list. A plain
  // JS filter instead of computing this in the Nunjucks template: Nunjucks'
  // `{% set %}` doesn't support a dotted assignment target (e.g. `nav.index = x`),
  // a plain `{% set %}` inside a `{% for %}` doesn't escape the loop's scope
  // either, and this project's `selectattr` doesn't resolve a dotted attribute
  // path ("data.lang") -- so the language filtering happens here too, in plain
  // JS, rather than fighting three separate Nunjucks limitations in the template.
  eleventyConfig.addFilter("projectNav", (allProjects, lang, currentUrl) => {
    const projects = allProjects.filter((p) => p.data.lang === lang);
    const index = projects.findIndex((p) => p.url === currentUrl);
    if (index === -1) return { index: 0, total: 0, prev: null, next: null };
    return {
      index: index + 1,
      total: projects.length,
      prev: index > 0 ? projects[index - 1] : null,
      next: index < projects.length - 1 ? projects[index + 1] : null,
    };
  });

  // Explicit order: (set once per project, same number for both language
  // versions) instead of the previous heuristic -- sorting by "has a
  // logos: array" happened to work while only a few projects had one, but
  // broke the moment more projects legitimately gained a logo (RATP,
  // Zenodo, Harvard): they all jumped to the front as a side effect of
  // something unrelated to the intended display order.
  eleventyConfig.addCollection("projects", (api) =>
    api
      .getFilteredByGlob("content/**/proj*/*.md")
      .filter((p) => !p.inputPath.endsWith("index.md"))
      .sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999) || a.data.title.localeCompare(b.data.title))
  );

  return {
    dir: {
      input: "content",
      includes: "../_includes",
      output: "dist",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
