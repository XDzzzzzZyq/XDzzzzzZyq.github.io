Design page scope
- /design/ showcases art works and the plugins/scripts you developed.
- Broad redesigns are allowed and encouraged.
- Chinese-first: /design/ is CN, /design/en/ is EN. Dictionaries live in
  src/content/design/{cn,en}.json, helpers in src/lib/design.ts.
- Nothing here links to / or /research/. The last nav entry is the About panel.

Visual direction
- Feel free to explore a new visual language, but keep a coherent identity.
- Keep typography intentional; avoid default system stacks.
- Use a clear layout rhythm (grid, column, or modular blocks).

Grid alignment
- Layout and alignment are computed from --grid-size, never from loose pixels.
  Use the --space-* scale on body.design-page (1/2/3 grid, plus /2, /4, /8).
- Fractional multiples are fine; 1px rules and hairlines are fine. What is not
  fine is an arbitrary pixel value standing in for a grid step.
- Control heights come from the grid as well, e.g. .link-button uses
  min-height: calc(var(--grid-size) * 1.25), so they stay in step on resize.

Content structure
- The hub lists three sections — Motion, Graphic and Tools (sectionIds in
  src/data/works.ts) — plus the About panel. Each section has its own page and
  each work its own detail page.
- Prefer cards or panels for works and tools with thumbnails, tags, and links.
- Work metadata lives in src/content/design/works/<slug>/meta.json, including an optional video
  ({ bvid, cid }) that renders a Bilibili player iframe.
- Work images live in each work folder's images/ directory, not hotlinked.
- Image paths may include numbered subfolders for series. Keep `images` in
  metadata in the intended display order; caption keys in `image-names.json`
  use the relative image path without its extension.
- Pages show the originals. The one exception is the hub's section strip, whose
  covers are drawn a few dozen pixels wide: use `work.thumbnail`, a 640px copy
  that scripts/thumbs.mjs (run by predev and prebuild) writes into the
  gitignored public/design/derived/sm/. The work cards, detail stack, and
  lightbox use full size originals.
- Displayed images opt into the zoom overlay through data-lightbox; the overlay
  is shared with research via src/components/Lightbox.astro and src/scripts/lightbox.ts.
  Figure and overlay styles live in src/styles/figures.css and lightbox.css.
- Work body copy is rendered as Markdown by `src/lib/design-body.ts`, retaining
  existing bold text and @mentions and producing semantic paragraphs/lists.
  It shares `.prose` typography with research; keep body-copy rules in prose.css.

Known traps
- Animated webp is the heaviest thing in the portfolio and resizing barely dents
  it — the frame count is the cost, not the frame size. thumbs.mjs freezes it to
  frame one, which is fine for a strip thumbnail but must not replace the
  original where the motion is meant to play.
- Do not build the work wall with CSS multi-column. Safari stops repainting
  column fragments while a composited animation runs inside the container, so
  cards vanish during hover. The wall is a real grid with hand-dealt columns
  (.work-wall__col, flattened with display: contents on narrow screens).
- The home page mark (src/components/HeroTitle.astro, src/scripts/title.ts,
  src/styles/home.css) is shared with the design cover. Reuse it as is; do not
  refactor it for design's sake.

Refactor guidance
- Split large styles into section-level files when growth demands it.
- Keep shared tokens in src/styles/variables.css; area-only tokens belong on
  body.design-page in src/styles/design.css.
