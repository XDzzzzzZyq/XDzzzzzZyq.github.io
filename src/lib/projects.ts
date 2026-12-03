import { getCollection, render, type CollectionEntry } from "astro:content";
import { otherLang, type Lang } from "./i18n";

export type ProjectCategory = "research" | "personal";

export type ProjectLinks = {
  github?: string;
  website?: string;
  arxiv?: string;
  publication?: string;
};

export type ProjectRecord = {
  slug: string;
  order: number;
  enable?: boolean;
  category: ProjectCategory;
  title: string;
  titleCn?: string;
  short_title: string;
  short_titleCn?: string;
  year: string;
  status: string;
  statusCn?: string;
  affiliation?: string;
  affiliationCn?: string;
  piWebsite?: string;
  summary: string;
  summaryCn?: string;
  abstract?: string;
  abstractCn?: string;
  coverImage: string;
  thumbnail: string;
  coverAlt?: string;
  coverAltCn?: string;
  coverTitle?: string;
  coverTitleCn?: string;
  tags: string[];
  tagsCn?: string[];
  links?: ProjectLinks;
  details?: string[];
  detailsCn?: string[];
};

export type LocalizedProjectRecord = Omit<
  ProjectRecord,
  | "titleCn"
  | "short_titleCn"
  | "statusCn"
  | "affiliationCn"
  | "summaryCn"
  | "abstractCn"
  | "coverAltCn"
  | "coverTitleCn"
  | "tagsCn"
  | "detailsCn"
> & {
  title: string;
  status: string;
  affiliation?: string;
  summary: string;
  abstract?: string;
  coverAlt?: string;
  tags: string[];
  details?: string[];
};

export type SearchProject = Pick<
  LocalizedProjectRecord,
  | "slug"
  | "title"
  | "summary"
  | "abstract"
  | "tags"
  | "status"
  | "affiliation"
  | "category"
  | "year"
>;
export type SearchProjectText = Pick<
  LocalizedProjectRecord,
  "title" | "summary" | "abstract" | "tags" | "status" | "affiliation"
>;

export type SearchProjectRecord = SearchProject & {
  alt: SearchProjectText;
};

const projectFiles = import.meta.glob("../content/projects/*/meta.json", {
  eager: true,
  import: "default",
}) as Record<string, Omit<ProjectRecord, "thumbnail">>;
const assetUrls = import.meta.glob("../content/projects/*/assets/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const projects = Object.values(projectFiles)
  .sort((a, b) => a.order - b.order)
  .map((project) => {
    const path = `../content/projects/${project.slug}/${project.coverImage}`;
    const coverImage = assetUrls[path];
    if (!coverImage) throw new Error(`Missing research cover: ${path}`);
    return {
      ...project,
      coverImage,
      thumbnail: `/research/derived/sm/${project.slug}/cover.webp`,
    };
  });

const pickLocalized = (lang: Lang, en: string, cn?: string): string =>
  lang === "cn" && cn ? cn : en;

const pickLocalizedArray = (lang: Lang, en: string[], cn?: string[]): string[] =>
  lang === "cn" && cn && cn.length > 0 ? cn : en;

export const localizeProject = (project: ProjectRecord, lang: Lang): LocalizedProjectRecord => ({
  ...project,
  title: pickLocalized(lang, project.title, project.titleCn),
  short_title: pickLocalized(lang, project.short_title, project.short_titleCn),
  status: pickLocalized(lang, project.status, project.statusCn),
  affiliation: project.affiliation
    ? pickLocalized(lang, project.affiliation, project.affiliationCn)
    : undefined,
  summary: pickLocalized(lang, project.summary, project.summaryCn),
  abstract: project.abstract ? pickLocalized(lang, project.abstract, project.abstractCn) : undefined,
  coverAlt: project.coverAlt ? pickLocalized(lang, project.coverAlt, project.coverAltCn) : undefined,
  coverTitle: project.coverTitle ? pickLocalized(lang, project.coverTitle, project.coverTitleCn) : undefined,
  tags: pickLocalizedArray(lang, project.tags || [], project.tagsCn),
  details: project.details ? pickLocalizedArray(lang, project.details, project.detailsCn) : undefined,
});

export const getProjects = (): ProjectRecord[] =>
  projects.filter((project) => project.enable !== false);

export const getProject = (slug: string): ProjectRecord | undefined =>
  getProjects().find((project) => project.slug === slug);

export const getProjectsByCategory = (category: ProjectCategory): ProjectRecord[] =>
  getProjects().filter((project) => (project.category || "research") === category);

export const getSearchIndex = (lang: Lang): SearchProjectRecord[] =>
  getProjects().map((project) => {
    const text = localizeProject(project, lang);
    const altText = localizeProject(project, otherLang(lang));
    return {
      slug: project.slug,
      title: text.title,
      summary: text.summary,
      abstract: text.abstract,
      tags: text.tags,
      status: text.status,
      affiliation: text.affiliation,
      category: project.category,
      year: project.year,
      alt: {
        title: altText.title,
        summary: altText.summary,
        abstract: altText.abstract,
        tags: altText.tags,
        status: altText.status,
        affiliation: altText.affiliation,
      },
    };
  });

export const getProjectBody = async (
  slug: string,
  lang: Lang
): Promise<CollectionEntry<"projects"> | null> => {
  const entries = await getCollection("projects");
  const forSlug = entries.filter((entry) => entry.data.slug === slug);
  const fallbackLang: Lang = lang === "cn" ? "en" : "cn";
  return (
    forSlug.find((entry) => entry.data.lang === lang) ??
    forSlug.find((entry) => entry.data.lang === fallbackLang) ??
    null
  );
};

export const renderProjectBody = async (slug: string, lang: Lang) => {
  const entry = await getProjectBody(slug, lang);
  if (!entry) return null;
  return render(entry);
};
