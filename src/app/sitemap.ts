import type { MetadataRoute } from "next";
import { flattenTree } from "@/lib/sitemap";
import { SITE_URL } from "@/lib/site";
import { productPath, products } from "@/lib/catalog";
import { projects, projectDetailPath } from "@/lib/projects";
import { episodePath, episodes } from "@/lib/lsdyna";
import { fullLessonPath, lessonIds, lessonPath } from "@/lib/engineering-thinking";
import { PLAY_IDS } from "@/lib/play/lessons";
import { PRACTICE_ROOT, challengeIds, challengePath, warmupPath, warmupUnits } from "@/lib/practice/data";
import { locales, defaultLocale } from "@/lib/i18n/config";

/**
 * sitemap.xml — one entry per active route PER LOCALE, with hreflang
 * alternates so search engines serve the right language. Generated from
 * the same source of truth as the navigation (src/lib/sitemap.ts).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>();
  for (const node of flattenTree()) {
    if (node.status !== "active" || node.hidden) continue;
    if (node.href.includes("#")) continue;
    paths.add(node.href === "/" ? "" : node.href);
  }
  // Each project, each product, each LS-DYNA episode and each lesson of the guided path is
  // a page of its own, outside the navigation tree.
  for (const p of projects) paths.add(projectDetailPath(p.slug));
  for (const slug of Object.keys(products)) paths.add(productPath(slug));
  for (const e of episodes) paths.add(episodePath(e.slug));
  for (const id of lessonIds) paths.add(lessonPath(id));
  for (const id of PLAY_IDS) paths.add(fullLessonPath(id));
  paths.add(PRACTICE_ROOT);
  for (const id of challengeIds) paths.add(challengePath(id));
  for (const unit of warmupUnits(defaultLocale)) paths.add(warmupPath(unit.id));

  const url = (locale: string, path: string) => `${SITE_URL}/${locale}${path}`;

  return [...paths].flatMap((path) =>
    locales.map((locale) => ({
      url: url(locale, path),
      lastModified: new Date(),
      changeFrequency: (path === "" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((l) => [l, url(l, path)]),
          ["x-default", url(defaultLocale, path)],
        ]),
      },
    })),
  );
}
