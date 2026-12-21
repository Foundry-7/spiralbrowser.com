// Client search: Pagefind (static pages/docs) + the D1 FTS blog API.
// Runs only on /search; without JS the form still submits but results
// need this script (noted on the page).

type BlogResult = { title: string; url: string; excerpt: string; date: string };
type PageResult = { url: string; meta: { title?: string }; excerpt: string };

function el(tag: string, className: string, text: string): HTMLElement {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function stripTags(html: string): string {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return (tmp.textContent ?? "").replace(/\s+/g, " ").trim();
}

function renderList(container: HTMLElement, items: { href: string; title: string; sub: string }[]): void {
  container.replaceChildren();
  if (items.length === 0) {
    container.appendChild(el("p", "text-graphite", "No matches."));
    return;
  }
  const ol = document.createElement("ol");
  ol.className = "search-list";
  for (const item of items) {
    const li = document.createElement("li");
    li.className = "search-row";
    const a = el("a", "ink-link text-ink font-[700] text-[17px]", item.title) as HTMLAnchorElement;
    a.href = item.href;
    li.append(a, el("span", "block text-[14px] text-graphite mt-1 max-w-[62ch]", item.sub));
    ol.appendChild(li);
  }
  container.appendChild(ol);
}

async function init(): Promise<void> {
  const form = document.querySelector<HTMLFormElement>("[data-search-form]");
  const input = form?.querySelector<HTMLInputElement>("input[name=q]");
  const blogBox = document.querySelector<HTMLElement>("[data-search-blog]");
  const siteBox = document.querySelector<HTMLElement>("[data-search-site]");
  const status = document.querySelector<HTMLElement>("[data-search-status]");
  const q = new URLSearchParams(window.location.search).get("q")?.trim() ?? "";
  if (!form || !input || !blogBox || !siteBox || !status) return;
  input.value = q;
  if (q.length < 2) {
    status.textContent = "Type at least two characters. Docs, changelog and the homepage are indexed locally; blog posts are searched in the database.";
    return;
  }
  status.textContent = `Searching for “${q}”…`;

  // Blog (D1 FTS5)
  try {
    const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
    const data = (await res.json()) as { results: BlogResult[] };
    renderList(blogBox, data.results.map((r) => ({ href: r.url, title: r.title, sub: r.excerpt })));
  } catch {
    blogBox.textContent = "";
    blogBox.appendChild(el("p", "text-graphite", "Blog search unavailable right now."));
  }

  // Static pages (Pagefind, built into /pagefind at build time)
  try {
    // Generated into dist/pagefind at build time; absent in dev.
    const pagefindUrl = "/pagefind/pagefind.js";
    const pagefind = await import(/* @vite-ignore */ pagefindUrl);
    await pagefind.options({ language: "en" });
    const search = await pagefind.search(q);
    const top = (await Promise.all(
      (search.results as { data: () => Promise<PageResult> }[]).slice(0, 15).map((r) => r.data()),
    )) as PageResult[];
    renderList(siteBox, top.map((r) => ({ href: r.url, title: r.meta.title ?? r.url, sub: stripTags(r.excerpt) })));
  } catch {
    siteBox.textContent = "";
    siteBox.appendChild(el("p", "text-graphite", "Static search index unavailable in this environment (dev mode). Run a production build to generate it."));
  }

  status.textContent = `Results for “${q}”.`;
}

init();
