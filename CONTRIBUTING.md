# Contributing to Terra Classic Report

Terra Classic Report is a controlled publication generated from the live Featurebase report.

## Content corrections

Featurebase is the sole content source of truth. Do not directly rewrite imported report claims in content/docs.

For a factual, editorial, structural, image, or citation correction:

1. Document the issue and its source.
2. Correct the live Featurebase article.
3. Run npm run report:import.
4. Review the generated markdown and import manifest.
5. Run npm run check.

This keeps the public report, source IDs, timestamps, hashes, media placements, and local website content aligned.

## Code contributions

Pull requests may improve:

- accessibility
- markdown rendering
- navigation and search behavior
- import reliability and diagnostics
- media validation
- SEO and static-route generation
- tests and GitHub Pages deployment

Do not redesign the website. The existing visual system, layout, spacing, typography, and responsive behavior are intentional constraints.

## Required validation

Run:

```bash
npm ci
npm run check
npm run report:import:check
```

The pull request should state what changed, why it changed, which validation commands ran, and whether the change affects imported content or only the application.

## Branch and release rules

- Use dev for development.
- main is the production GitHub Pages branch.
- Do not merge or push to main without an explicit release decision.
- Never commit owner-only source material from - KNOWLEDGE or local process records from docs.
