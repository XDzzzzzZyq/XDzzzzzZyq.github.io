# XDzzzzzZyq.github.io

Personal website of Yuqian Zhang (XDzZyq).

The site is an Astro 5 static app. Pages are authored as components and compiled to HTML for GitHub Pages.

- `/` landing selector
- `/design/` art works, plugins, and scripts
- `/research/` research homepage
- `/research/<slug>/` English project detail
- `/research/cn/` Chinese research homepage
- `/research/cn/<slug>/` Chinese project detail

## Local development

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:5500/](http://127.0.0.1:5500/).
`npm run dev` already pins the host and port, so do not append extra `--host` or `--port` flags.

```bash
npm run build
npm run preview
```

## Content

- Research projects: `src/content/projects/<slug>/` (`meta.json`, `en.md`, `cn.md`, `assets/`)
- Design works: `src/content/design/works/<slug>/` (`meta.json`, `en.json`, `cn.json`, `image-names.json`, `images/`)
- UI strings: `src/content/i18n/en.json` and `src/content/i18n/cn.json`
- Publications: `src/data/publications.json`
- Shared assets: `public/res/`
- Design hub thumbnails: generated in `public/design/derived/sm/` by `npm run thumbs`
- Research list thumbnails: generated in `public/research/derived/sm/<slug>/cover.webp`
  from each project's `coverImage` by `npm run thumbs` (or `npm run thumbs:research`)
