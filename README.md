# Terra Classic Four Years After

This repository contains the website for **Terra Classic Four Years After: State of the Chain Report (2022–2026)**, an independent, evidence-led assessment of Terra Classic’s protocol health, governance, economics, ecosystem traction, reputation, and risk.

The site presents the complete report as a responsive, searchable long-form publication for investors, builders, validators, and external observers. It is built with React, TypeScript, and Vite and is designed for deployment to GitHub Pages at [report.terra-classic.money](https://report.terra-classic.money).

The live [Featurebase report](https://terraclassic.featurebase.app/en/help) is the sole content source of truth. A deterministic importer converts its 48 articles and media into local Markdown and assets so the published site remains complete, verifiable, and independent of expiring attachment URLs.

## Development

```bash
npm ci
npm run dev
npm run check
```

Development takes place on `dev`; `main` is reserved for reviewed production releases.
