# Contributing to Terra Classic Report

The report is maintained as Markdown in `content/docs`, with local media in `public/assets/report`. These files are the content source of truth.

## Content corrections

For a factual, editorial, structural, image, or citation correction:

1. Document the issue and the evidence supporting the change.
2. Edit the relevant Markdown or local asset, preserving the report's meaning and citations unless the correction requires a change.
3. Update the affected content hash and local integrity record in `content/report-integrity.json`, along with any relevant image alt-text record. Review any changed placement or count contracts in the validation scripts and tests.
4. Run `npm run check` and review the rendered result.

The integrity record protects the reviewed publication against unintended changes; intentional content updates must update the corresponding checks as part of the same change.

## Code contributions

Pull requests may improve accessibility, Markdown rendering, navigation, search, media validation, SEO, tests, and GitHub Pages deployment. Preserve the existing visual system, layout, spacing, typography, and responsive behavior.

## Required validation

```bash
npm ci
npm run check
```

Describe what changed, why, and which validation commands ran.

## Branch and release rules

- Use `dev` for development.
- `main` is the production GitHub Pages branch.
- Do not merge or push to `main` without an explicit release decision.
- Never commit owner-only source material from `- KNOWLEDGE` or local process records from `docs`.
