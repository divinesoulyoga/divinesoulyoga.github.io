// Business layer: the content pages (About, Team, Healing, ...) for the routes, menus and footer.
import { pageRepository } from "@/data/repositories/page.repository";

export const pageService = {
  async getPage(slug: string) {
    const pages = await pageRepository.getAll();
    return pages.find((p) => p.slug === slug) ?? null;
  },
  async getSlugs() {
    return (await pageRepository.getAll()).map((p) => p.slug);
  },
  /** label and link of every page, in the order they are written */
  async getLinks() {
    const pages = (await pageRepository.getAll()).map((p) => ({ label: p.label, href: `/${p.slug}` }));
    return [...pages, { label: "Getting here", href: "/getting-here" }]; // its own route, not a content page
  },
};
