# DESIGN_REFERENCES.md — WorshipSync

## Direction
Mobile and iPad first. A quiet, compact, dark songbook rather than a dashboard. Desktop is secondary. Use text wireframes and the design system as primary references; screenshots are optional, not required inputs for every screen.

Conceptual references (not pixel-perfect targets): Apple Music for compact lists and navigation, Linear for restrained dark surfaces and typography, OnSong for continuous performance charts. Do not copy branding or introduce features from these products.

## Wireframe interpretation
Wireframes describe hierarchy, placement and content, not literal borders or exact dimensions. Sample text is mock data. DESIGN_SYSTEM.md defines styling. Do not add decorative components to fill space. Ask before changing approved hierarchy. Inspect the rendered frontend before reporting completion.

## Setlists example
```text
┌────────────────────────────────────────┐
│ WorshipSync                          ⋮ │
│ Setlists                [+ New setlist]│
│ [ Search setlists...                 ] │
│ JAN  Sunday Morning Worship          › │
│ 03   5 songs                           │
│ ────────────────────────────────────── │
│ DEC  New Year's Eve Service          › │
│ 31   6 songs                           │
│ ────────────────────────────────────── │
│ DEC  Sunday Morning Worship          › │
│ 27   4 songs                           │
│                                        │
│ Songs     Setlists     Live   Settings │
└────────────────────────────────────────┘
```
Date block, title and count form a compact row. Search filters the list. Primary action is off-white; active navigation is off-white. No separate card around each row. Dates are illustrative, not a sorting specification.

## Live chart example (leader)
```text
┌────────────────────────────────────────┐
│ ‹ Sunday Morning Worship         LIVE │
│ Amazing Grace              [Key: G ▾] ⋮│
│ 2 of 5 songs                           │
│ ────────────────────────────────────── │
│ VERSE 1                                │
│ G              C               G       │
│ Amazing grace! How sweet the sound     │
│ G                   D                  │
│ That saved a wretch like me!            │
│                                        │
│ VERSE 2                                │
│ ...                                    │
│                                        │
│ ‹ Previous                    Next ›  │
└────────────────────────────────────────┘
```
Same chart viewer for leader and musicians. Leader key control opens a compact selector only when needed. Shared key changes update following musicians; personal capo and display settings remain local. Vertical scrolling and horizontal song swipes. No main navigation in performance. Footer is compact; exact labels and dimensions are provisional. No separate leader dashboard, large key display or navy chart background.

## Avoid
Gradients, glass effects, excessive rounding, decorative shadows, oversized headings, unnecessary cards, badges, animations, welcome banners, or dashboard widgets. Use functional icons and clear typography. Preserve useful whitespace without wasting chart space.
