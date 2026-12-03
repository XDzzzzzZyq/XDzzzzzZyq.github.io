Adding or updating sections
- Use section ids for anchor navigation (e.g., id="work").
- Keep anchor links consistent with section ids.
- Keep nav updates in sync with new sections.

Content patterns
- Prefer short, scannable labels for nav.
- Use cards or list blocks for repeated items (works, publications, tools).
- Research and design reading text share `src/styles/prose.css`: use `.prose`
  for body copy and `.prose-lead` for introductions. Keep typography tokens in
  `variables.css`; area styles own layout, not duplicate paragraph/list rules.
- Figure controls and their separate sans-serif captions keep their own styles.

Accessibility
- Ensure images have alt text.
- Keep link text descriptive.
