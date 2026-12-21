import { getCollection, type CollectionEntry } from "astro:content";

export type DocEntry = CollectionEntry<"docs">;

export async function getDocs(): Promise<DocEntry[]> {
  const entries = await getCollection("docs", ({ data }) => import.meta.env.PROD ? !data.draft : true);
  return entries.sort((a, b) => {
    const group = a.data.group.localeCompare(b.data.group);
    if (group !== 0) return group;
    return a.data.order - b.data.order || a.data.title.localeCompare(b.data.title);
  });
}

export function docGroups(entries: DocEntry[]): { group: string; docs: DocEntry[] }[] {
  const groups = new Map<string, DocEntry[]>();
  for (const entry of entries) {
    const list = groups.get(entry.data.group) ?? [];
    list.push(entry);
    groups.set(entry.data.group, list);
  }
  return [...groups.entries()].map(([group, docs]) => ({ group, docs }));
}

export function docHref(entry: DocEntry): string {
  return `/docs/${entry.id}`;
}

export function docEditUrl(entry: DocEntry): string {
  const filePath = (entry as { filePath?: string }).filePath;
  const path = filePath ?? `src/content/docs/${entry.id}.mdx`;
  return `https://github.com/Foundry-7/spiralbrowser.com/blob/main/${path.replace(/^\//, "")}`;
}
