/** Build-time registry of design works. Each slug owns its text and images. */
export type WorkSection = "motion" | "graphic" | "tools";

export type WorkStat = { key: string; value: string };
export type WorkLink = { key: string; href: string };
export type WorkVideo = { bvid: string; cid: string };

export type WorkItem = {
  slug: string;
  section: WorkSection;
  date: string;
  featured: boolean;
  cover: string;
  thumbnail: string;
  images: string[];
  stats: WorkStat[];
  links: WorkLink[];
  video?: WorkVideo;
};

type WorkSource = Omit<WorkItem, "thumbnail"> & { order: number };

export const sectionIds: WorkSection[] = ["motion", "graphic", "tools"];
export const sectionIndex: Record<WorkSection, string> = {
  motion: "01",
  graphic: "02",
  tools: "03",
};

const sources = import.meta.glob("../content/design/works/*/meta.json", {
  eager: true,
  import: "default",
}) as Record<string, WorkSource>;
const imageUrls = import.meta.glob("../content/design/works/*/images/**/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const imageUrl = (slug: string, file: string): string => {
  const path = `../content/design/works/${slug}/images/${file}`;
  const url = imageUrls[path];
  if (!url) throw new Error(`Missing design image: ${path}`);
  return url;
};

export const works: WorkItem[] = Object.values(sources)
  .sort((a, b) => a.order - b.order)
  .map(({ order: _order, ...source }) => ({
    ...source,
    cover: imageUrl(source.slug, source.cover),
    thumbnail: `/design/derived/sm/${source.slug}/${source.cover.replace(/\.(png|jpe?g)$/i, ".webp")}`,
    images: source.images.map((file) => imageUrl(source.slug, file)),
  }));

export const getWorksBySection = (section: WorkSection): WorkItem[] =>
  works.filter((work) => work.section === section);

export const getWork = (slug: string): WorkItem | undefined =>
  works.find((work) => work.slug === slug);
