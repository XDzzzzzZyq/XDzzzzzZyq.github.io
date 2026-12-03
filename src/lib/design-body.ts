import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { renderDesignInline } from "./design";
import type { Lang } from "./i18n";

// Share one build-time renderer; existing escaped copy and @mentions are kept.
const processor = createMarkdownProcessor({ syntaxHighlight: false, smartypants: false });

export const renderDesignBody = async (lang: Lang, paragraphs: string[]): Promise<string> => {
  const markdown = paragraphs.map((paragraph) => renderDesignInline(lang, paragraph)).join("\n\n");
  return (await (await processor).render(markdown)).code;
};
