# Module 11-15 Mastery Hub

This deliverable turns sections 11-15 of The Web Developer Bootcamp into a browsable mastery system plus a companion practice project.

## What is inside

- `index.html` -> the mastery hub covering Phases 0-10
- `assets/` -> shared styles and JavaScript that render the hub experience
- `projects/marathon-mastery-site/` -> the companion static project that applies the module concepts in a portfolio-style build

## Local preview

Because the hub uses JavaScript modules, open it through a local server instead of double-clicking the file.

1. In this folder, run:

```bash
python3 -m http.server 4173
```

2. Open:

- `http://localhost:4173/` for the mastery hub
- `http://localhost:4173/projects/marathon-mastery-site/` for the companion project

## How to navigate

### Mastery hub

- Use the left sidebar to jump between Phases 0-10.
- Use the search field to filter topics, drills, and assessment content.
- Mark phases complete with the check button in each phase header to track progress locally in the browser.
- Use the quiz cards in Phase 2 to test recall immediately.

### Companion project

- Scroll through the site to inspect the Bootstrap shell, the custom Flexbox pricing panel, and the branded visual treatment.
- Open the interactive lab and submit different values to test:
  - trimmed team names
  - numeric conversion
  - random promo code generation
  - invalid seat count handling

## Concept map

```text
Pricing Panel + Flexbox
        ↓
Responsive Media Queries
        ↓
Bootstrap Layout + Utilities
        ↓
Custom Branding Overrides
        ↓
JavaScript Basics + Strings
        ↓
Interactive Summary UI
```

## Suggested study flow

1. Read Phase 0 to understand the extracted curriculum and dependency order.
2. Work through Phase 1 topic by topic.
3. Use Phase 2 right after each topic cluster for active recall.
4. Revisit Phase 3 whenever a foundation feels shaky.
5. Study the companion project while reading Phases 4-7.
6. Finish with the cheat sheets, assessment, and expert next steps in Phases 8-10.

## Quick verification checklist

- Hub loads without console errors.
- Sidebar links scroll to the expected phase.
- Search filters visible content.
- Quiz buttons reveal feedback.
- Companion navbar collapses on small screens.
- Companion form shows validation feedback and updates the summary panel.

