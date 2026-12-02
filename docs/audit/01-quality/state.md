# Audit State

**Phase:** 5 — internal audit and independent review complete.

**Reviewed content:** `6cd831f`. A separate GPT-6.2 Sol reviewer signed off
after checking the final corrections in the generated site. All 442 authored
pages are accounted for. Quality and build passed (95 sentence schemas,
745 built routes). Only the three documented learning-path length exceptions
remain. See [coverage](ledgers/closing.md) and [review findings](ledgers/post-review.md).

**Next:** collect external reader feedback and record it as human findings.

- German: [front-door sample](ledgers/F0.md#native-review), D1–D9 samples,
  and the German glossary mirrors in [E1](ledgers/E1.md) and [G1](ledgers/G1.md).
- Swedish: [front-door questions](ledgers/F0.md#native-review), V1–V9 samples,
  the Swedish glossary mirrors in E1 and G1, and [component labels](ledgers/U1.md#swedish-native-review).

**Rules frozen:** Phase 5 checked the rule register. All fifteen proposals
were already applied. Closing removed the obsolete particle-verb length
exception and recorded the current learning-path counts.

Open decisions for the author: none.

Cell values: `open` · `wip` · `done@<sha>` (commit the work was done
against). Scopes are relative to `src/content/docs/`.

## Front door

The pages a new reader meets first, run end to end before S1: audit, fix,
translate, then a native `de` reader checks them. Their regular batches
(S1, S3, S6, X1) skip these pages once F0 is fixed.

| Batch | Scope (canonical, `de/`, `sv/`) | Pages | Audit | Fix | de review |
| --- | --- | --- | --- | --- | --- |
| F0 | `index.mdx`, `learn/swedish/{learning-path.mdx,grammar/sentence-structure/v2.mdx,grammar/sentence-structure/biff.mdx,grammar/nouns-articles/en-ett.mdx}` | 15 | done@56c8902 | done | open |

## Outside the pages

Reader-visible text that no page batch covers. Runs after F0. Scope is
relative to the repository root.

| Batch | Scope | Audit | Fix |
| --- | --- | --- | --- |
| U1 | `src/lib/ui-labels.ts` (component labels, all locales); `src/data/{verbs,adjectives,vocabulary}.json` (forms rendered into page tables) | done@469929e | done |

Prev/next pagination is outside U1 and tracked as backlog B-05.

## Canonical

| Batch | Scope | Pages | Audit | Fix |
| --- | --- | --- | --- | --- |
| S1 | `learn/swedish/{index.md,learning-path.mdx,important.mdx,pronunciation-basics.mdx,common-mistakes/}` | 7 | done@91f8ef1 | done |
| S2 | `learn/swedish/grammar/{index.md,pronouns-roles/}` | 10 | done@79244c0 | done |
| S3 | `learn/swedish/grammar/{sentence-structure,questions-negation}/` | 12 | done@33276c1 | done |
| S4 | `learn/swedish/grammar/{verbs-time-forms,mood-politeness-reports}/` | 10 | done@6798358 | done |
| S5 | `learn/swedish/grammar/{verb-patterns-voice,prepositions-function-words}/` | 11 | done@0f4b905 | done |
| S6 | `learn/swedish/grammar/{nouns-articles,adjectives-adverbs}/` | 9 | done@1608547 | done |
| S7 | `learn/swedish/sentence-patterns/` | 14 | done@c96adbd | done |
| S8 | `learn/swedish/vocabulary/` | 9 | done@5619417 | done |
| S9 | `learn/swedish/cheat-sheets/` | 11 | done@6a69838 | done |
| X1 | `{index.mdx,false-friends.mdx,direct-translation-errors.mdx,practice/}` | 4 | done@1d97a5f | done |
| E1 | `learn/english/{index.md,common-mistakes/,grammar/index.mdx,grammar/sentence-structure/}`, three English glossary locales | 10 + 3 | done@afa6026 | done |
| E2 | `learn/english/grammar/verbs-time-forms/` | 15 | done@25805a9 | done |
| E3 | `learn/english/grammar/{verb-patterns-voice,mood-politeness-reports}/` | 11 | done@413ef6c | done |
| E4 | `learn/english/grammar/{pronouns-roles,questions-negation}/` | 11 | done@9e3ff7f | done |
| E5 | `learn/english/grammar/{nouns-articles,adjectives-adverbs}/` | 11 | done@5e23468 | done |
| E6 | `learn/english/grammar/{prepositions-function-words,word-formation-particles}/` | 8 | done@a40c8f9 | done |
| G1 | `learn/german/{index.md,common-mistakes/,grammar/index.md,grammar/cases/}`, three German glossary locales | 11 + 3 | done@def5e24 | done |
| G2 | `learn/german/grammar/sentence-structure/` | 9 | done@783f1df | done |
| G3 | `learn/german/grammar/verbs-time-forms/` | 11 | done@5898c19 | done |
| G4 | `learn/german/grammar/verb-patterns-voice/` | 8 | done@65f6590 | done |
| G5 | `learn/german/grammar/{mood-politeness-reports,function-words-negation}/` | 12 | done@67ed73f | done |
| G6 | `learn/german/grammar/prepositions/` | 8 | done@c45d42b | done |
| G7 | `learn/german/grammar/{pronouns-roles,nouns-articles}/` | 12 | done@2bfca77 | done |
| G8 | `learn/german/grammar/{adjectives-adverbs,word-formation-particles}/` | 11 | done@4d3c5f9 | done |

The glossary decision applies to all learning languages. English and German
lessons remain in the root locale. Their glossaries have `en`, `de` and
`sv` explanations, with the same target-language headings and anchors.
Review of the glossary mirrors is recorded in their corresponding canonical
batch ledgers.

## Translations

Runs directly after the matching canonical batch is fixed, not after all
of them. Scope is the
canonical scope under `de/` (ledger `D<n>`) and `sv/` (ledger `V<n>`); batch
1 also includes the locale's root `index.mdx`.

| Batch | de audit | de fix | sv audit | sv fix |
| --- | --- | --- | --- | --- |
| 1 | done@91f8ef1 | done | done@91f8ef1 | done |
| 2 | done@f67eb47 | done | done@a347a27 | done |
| 3 | done@4274dd7 | done | done@bd8d6ff | done |
| 4 | done@8c28fce | done | done@49d66ae | done |
| 5 | done@92083e2 | done | done@ca1eb04 | done |
| 6 | done@76c8293 | done | done@a1a1da7 | done |
| 7 | done@9b2fb30 | done | done@191da41 | done |
| 8 | done@ed7143f | done | done@bc6219d | done |
| 9 | done@a4b7f16 | done | done@d7b30c9 | done |
