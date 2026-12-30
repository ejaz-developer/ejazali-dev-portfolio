import { getCollection } from "astro:content";
import { site, services } from "../data/site";
import { isPublished, byDateDesc, absoluteUrl } from "../lib/blog";

/**
 * llms.txt — a links-only index so AI answer engines can discover and cite
 * posts. Intentionally NOT a full-text dump: the full HTML is already crawlable
 * at each canonical URL, and an inlined copy would drift out of sync.
 */
export async function GET() {
  const posts = (await getCollection("blog"))
    .filter(isPublished)
    .sort(byDateDesc);

  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Email: ${site.email}`,
    "",
    `Site: ${absoluteUrl("/")}`,
    `Contact: ${absoluteUrl("/#contact")}`,
    `Work: ${absoluteUrl("/work/")}`,
    "",
    ...services.map(
      (s) => `- [${s.title}](${absoluteUrl(`/services/${s.id}/`)})`,
    ),
    ...(await getCollection("work")).map(
      (w) => `- [${w.data.title}](${absoluteUrl(`/work/${w.id}/`)})`,
    ),
    `Epoxy flooring website design: ${absoluteUrl("/epoxy-flooring-website-design/")}`,
    `Freelance development for agencies: ${absoluteUrl("/freelance-web-developer-for-agencies/")}`,
    "",
    "## Blog",
    "",
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${absoluteUrl(`/blog/${post.id}/`)}): ${post.data.description}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
