import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// Docs are authored in this repo (src/content/docs) and versioned with the
// site. Engine receipts (STATE.md, ADRs, research) stay in the spiral-browser
// repo and are linked, never copied, so numbers cannot drift here.
const docs = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    group: z.string().default("Guides"),
    order: z.number().default(99),
    // Date the page was last checked against the engine. Shown on the page;
    // bump it whenever the content is re-verified.
    verified: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { docs };
