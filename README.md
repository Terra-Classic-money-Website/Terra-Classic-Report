# Terra Classic Four Years After

This repository builds the Terra Classic Four Years After: State of the Chain Report (2022–2026).

Production URL: [report.terra-classic.money](https://report.terra-classic.money)

The report is an independent, evidence-led assessment of Terra Classic's protocol health, governance, economics, ecosystem traction, reputation, and risk. It is written primarily for investors and secondarily for builders and validators.

## Source authority

The live [Featurebase report](https://terraclassic.featurebase.app/en/help) is the sole content source of truth.

The importer pins:

- 13 report sections
- 48 live English articles
- source IDs, timestamps, and content hashes
- 40 image placements backed by 34 deduplicated local images
- 14 original locally hosted videos

Report articles are generated as markdown under content/docs. Do not manually replace imported claims with material from another document or repository.

## Technical architecture

- React 19
- TypeScript
- Vite
- react-markdown with GitHub-flavored markdown support
- deterministic Featurebase-to-markdown importer
- GitHub Pages hosting
- custom domain with base path /

The site retains the original Terra Classic website design system and responsive long-form reading shell. Only the product identity and content have been converted to the report.

## Local development

Install and start:

```bash
npm ci
npm run dev
```

Run the complete local gate:

```bash
npm run check
```

Check whether live Featurebase content has changed:

```bash
npm run report:import:check
```

The full operator runbook is maintained locally in - START.md.

## Publishing

GitHub Pages is the only deployment target. The main branch is the production branch. Development work belongs on dev and must not be merged or pushed to main without an explicit publishing decision.

The custom production domain is report.terra-classic.money.

## Corrections

Content corrections must be made at the Featurebase source and re-imported so source attribution and parity remain verifiable. Code, accessibility, rendering, and validation improvements can be proposed through GitHub issues or pull requests.

This report is informational and does not constitute legal, financial, or investment advice.
