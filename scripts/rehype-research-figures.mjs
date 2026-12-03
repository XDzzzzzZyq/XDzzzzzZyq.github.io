import en from "../src/content/i18n/en.json" with { type: "json" };
import cn from "../src/content/i18n/cn.json" with { type: "json" };

const dictionaries = { en, cn };
const element = (tagName, properties, children) => ({ type: "element", tagName, properties, children });
const text = (value) => ({ type: "text", value });
const plainText = (node) => node.value ?? (node.children ?? []).map(plainText).join("");
const meaningful = (node) => (node.children ?? []).filter((child) => child.type !== "text" || child.value.trim());

/** Preserve Markdown image processing while adding the design gallery markup. */
export default function rehypeResearchFigures() {
  return (tree, file) => {
    if (!String(file.path).replaceAll("\\", "/").includes("/content/projects/")) return;
    const lang = file.data.astro?.frontmatter?.lang === "cn" ? "cn" : "en";
    const figures = [];
    const walk = (parent) => {
      for (const node of parent.children ?? []) {
        const children = meaningful(node);
        if (node.tagName === "p" && children.length === 1 && children[0].tagName === "img") {
          figures.push({ parent, node, image: children[0] });
        } else {
          walk(node);
        }
      }
    };
    walk(tree);
    figures.forEach(({ parent, node, image }, index) => {
      const position = parent.children.indexOf(node);
      let next = position + 1;
      while (parent.children[next]?.type === "text" && !parent.children[next].value.trim()) next++;
      const candidate = parent.children[next];
      const children = meaningful(candidate ?? {});
      const hasCaption = candidate?.tagName === "p" && children.length === 1 && children[0].tagName === "em";
      const caption = hasCaption ? children[0].children : [text(image.properties.alt ?? "")];
      const title = image.properties.title || `${dictionaries[lang].detail.figure} ${index + 1}`;
      const number = `${String(index + 1).padStart(2, "0")} / ${String(figures.length).padStart(2, "0")}`;
      image.properties.loading = "lazy";
      image.properties.decoding = "async";
      // Astro resolves the image URL later; the lightbox reads the rendered img.
      parent.children[position] = element("figure", { className: ["image-figure"] }, [
        element("button", {
          className: ["image-figure__zoom"], type: "button", "data-lightbox": "",
          "data-lightbox-title": title,
          "data-lightbox-caption": caption.map(plainText).join(""),
          "aria-label": dictionaries[lang].detail.zoomImage,
        }, [image]),
        element("figcaption", {}, [
          element("span", {}, [text(number)]),
          element("span", { className: ["image-figure__name"] }, [text(title)]),
          element("span", { className: ["image-figure__caption"] }, caption),
        ]),
      ]);
      if (hasCaption) parent.children.splice(position + 1, next - position);
    });
  };
}
