# Backlog

Observations deferred from their original audit batch. Closures are recorded below.

| ID | Observation | Source |
| --- | --- | --- |
| B-01 | English and German teaching pages remain root-only. R-04 is fulfilled by authored glossary versions in `en`, `de` and `sv` for both trees. Broad lesson mirroring remains outside this audit. | inventory |
| B-02 | Closed by X1-02: the false-friends page is shared and now also covers direct German–English contrasts. X1 retains the shared route. | P0 |
| B-03 | Closed by D-02: the rude-English traps stay. | P0-24 |
| B-05 | Prev/next pagination shows English labels on `/de/` and `/sv/` ("Nächste Seite: Learning path"). The sidebar itself is localized via `localizeUiLabel` in `src/lib/ui-labels.ts`; pagination is computed before that middleware and keeps the English label. Code change, own task. | reader feedback |
| B-04 | New "good to know" page for Swedish: spelling and form variants (`idag`/`i dag`, `igår`, `imorgon`, `ikväll`) and why both exist. Candidates beyond spelling: spoken forms such as `dom`/`de`, `mej`/`mig`, `sen`/`sedan`, `nån`/`någon`. Placement in the tree is an IA decision. | D-03 |
| B-06 | `VocabularyCard.astro` form labels were incorrectly marked Swedish. Closed by S8-10: the forms carry `lang="sv"` and the labels inherit the document language. Verified in the three locale builds. | U1 |
