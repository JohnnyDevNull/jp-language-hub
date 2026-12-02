# Audit 01 — Content Quality

Audit of every content page for comprehensibility, correctness and
consistency, and of `docs/rules/` for rules that hold quality back. It runs
over many sessions; this folder is the only memory between them. The
project-root `AGENTS.md` still applies in full.

`CLAUDE.md` in this folder is a symlink to this file. Edit `AGENTS.md` only.

## Start of a session

1. Read `state.md`. It says the phase, the next step, and every batch's
   status.
2. Read `plan.md` for the current phase only, and `rubric.md` once it exists.
3. Read the `docs/rules/` files the root `AGENTS.md` names for the work.
4. A batch marked `wip`: open its ledger and continue at the first page row
   whose verdict is `open`.

## End of a session (mandatory)

1. Update the batch cells and the **Next** line in `state.md`.
2. Add one entry at the top of **History** below: date and 1–5 sentences.

Do this even when the session stops mid-batch. A session that ends without
it forces the next one to re-audit.

## Decisions

| Date | Decision |
| --- | --- |
| 2026-10-11 | Target readers are 12 and older, with basic school knowledge. |
| 2026-10-11 | One glossary page per learning language, `learn/<language>/glossary/`, one anchor per term, mirrored to `de`/`sv`. |
| 2026-10-11 | Audit and fix are separate passes. An audit pass changes no content. |
| 2026-10-11 | Translations are audited only after their canonical batch is fixed. |
| 2026-10-11 | R-01 – R-11 accepted and applied to `docs/rules/content-didactics.md`; rules frozen. |
| 2026-10-11 | D-01: every grammar page in every tree compares with the other two languages (now R-11). |
| 2026-10-11 | D-02: `false-friends` keeps the rude-English traps; no softening for readers 12+. |
| 2026-10-11 | D-03: Swedish uses the everyday joined forms `idag`, `igår`, `imorgon`, `ikväll`. |
| 2026-10-11 | Goal sharpened after native-reader feedback: a page must be understandable on its own. Shorter is not a goal. R-12 – R-15 applied. |
| 2026-10-11 | D-04: the "Swedish quick start" list leaves the start page. |
| 2026-10-11 | D-05: a native Swedish reader (the author's SFI teacher) may check `sv` later. Until then `sv` work proceeds on best knowledge; uncertain Swedish idiom is marked, not guessed, and `sv` batches stay "N unconfirmed". |
| 2026-10-11 | Batch U1 covers reader-visible text outside the pages: component labels and data files. |
| 2026-10-11 | Front-door batch F0 runs first; every mirror batch follows its canonical batch directly; each `de` batch ends with a native-reader check. |

## Files

| File | Holds | Created |
| --- | --- | --- |
| `state.md` | phase, next step, open decisions, batch board | setup |
| `plan.md` | goal, phases | setup |
| `rubric.md` | reader level, criteria, severity, recording rules | Phase 0 |
| `ledgers/<batch>.md` | per-page verdicts and findings | at batch start |
| `systemic.md` | patterns across many pages, fixed in one pass | Phase 0 |
| `rule-proposals.md` | proposed `docs/rules/` changes, with status | Phase 0 |
| `terms.md` | grammar-term register, source for the glossaries | Phase 0 |
| `backlog.md` | out-of-scope observations | Phase 0 |

## Ledger format

Create the ledger at batch start, with one `open` row per file in the
batch's scope from `state.md`. Batch IDs: `P0` pilot; `S`, `X`, `E`, `G`
canonical; `D<n>`, `V<n>` for the `de` and `sv` mirrors of `S<n>`.

```md
# S3 — sentence-structure, questions-negation

Audited against: <sha>

| Page | Verdict | Findings |
| --- | --- | --- |
| `grammar/sentence-structure/v2-word-order.mdx` | fix | S3-01, S3-02 |

## Findings

| ID | Sev | Dim | Page | Finding | Status |
| --- | --- | --- | --- | --- | --- |
| S3-01 | S2 | C1 | v2-word-order | `finit verb` used before it is explained | open |
```

- Verdict: `open` · `pass` · `fix` · `rewrite`.
- Severity: `S1` wrong or misleading · `S2` hinders understanding ·
  `S3` polish. Dimensions are defined in `rubric.md`.
- Finding status: `open` · `fixed` · `wontfix` (reason in the row).

## Checks

Stale audit — pages changed after a batch was audited:

```bash
git log --oneline <audit-sha>..HEAD -- src/content/docs/<scope>
```

New files in an audited scope are added as `open` rows. A new directory that
no scope covers gets a new batch row in `state.md`.

Per fixed batch: `npm run quality`, then
`npm run build && npm run report:length`.

## History

- 2026-12-02 — The independent GPT-6.2 Sol reviewer approved the content at
  `6cd831f` after checking the final fixes in the production build. The
  state board now lists the remaining external German and Swedish reviews.

- 2026-12-02 — Incorporated independent-review findings in the follow-up
  ledger. Verified 382 rendered summaries, clarified exercises across
  the reviewed lessons and mirrors, aligned three comparison captions,
  scoped Swedish verb second, and included the open U1 label check in
  the human review queue. Independent re-review follows.

- 2026-12-02 — Completed Phase 5. All 436 baseline pages and the six new
  glossary pages are recorded in the ledgers. Production and quality checks
  passed, including nine glossaries and 159 instructional grammar pages
  with three-language comparisons. The three Swedish learning paths are
  the only length exceptions. Independent final review follows. Human
  German and Swedish reader checks remain pending.

- 2026-12-02 — G8: audited eleven German adjective, adverb and word-formation pages, corrected subordinate field models, and added five glossary headwords.
  Quality, build and length checks passed. Next: closing.

- 2026-12-02 — G7: audited twelve German pronoun, noun and article pages, distinguished possessive roles and added six glossary headwords.
  Quality, build and length checks passed. Next: G8.

- 2026-12-02 — G6: audited eight German preposition pages, distinguished fixed and dependent case patterns and added three glossary headwords.
  Quality, build and length checks passed. Next: G7.

- 2026-12-02 — G5: audited twelve German mood, reporting and negation pages, corrected register distinctions, and added four glossary headwords.
  Quality, build and length checks passed. Next: G6.

- 2026-12-02 — G4: audited eight German verb-pattern pages, corrected voice, imperatives and modal contrast, and added nine glossary headwords.
  Quality, build and length checks passed. Next: G5.

- 2026-12-02 — G3: audited 11 German time-form pages, rebuilt ten comparisons and synchronized seven glossary terms.
  Quality, build and length checks passed. Next: G4.

- 2026-12-02 — G2 rewrote key German sentence patterns, corrected the fields and added comparisons and glossary terms.
  Quality, build and length checks passed. Next: G3.

- 2026-12-02 — G1 rewrote the five German case lessons, added direct comparisons and opened the German glossary in en, de and sv.
  Quality, build and length checks passed. Next: G2.

- 2026-12-02 — E6 improved English prepositions, connectors and word formation. Verification across E1–E6 closes the English comparison gap (SYS-06).
  Quality, build and length checks passed. Next: G1.

- 2026-12-02 — E5 improved the English noun, article, adjective and adverb explanations, added trilingual examples and expanded the glossary.
  Quality, build and length checks passed. Next: E6.

- 2026-12-02 — E4 aligned English pronoun, question and negative examples with their actual sentence roles, added Swedish comparisons and expanded the glossary.
  Quality, build and length checks passed. Next: E5.

- 2026-12-02 — E3 corrected English verb patterns, conditionals and reports and added comparisons and glossary entries.
  Quality, build and length checks passed. Next: E4.

- 2026-12-02 — E2 aligned the English time-form lessons with their stated contexts, added trilingual examples and expanded the glossary.
  Quality, build and length checks passed. Next: E3.

- 2026-12-02 — E1 corrected English sentence-order lessons, added three-language comparisons and opened the English glossary in en, de and sv. This follows the glossary exception to the root-only lesson scope.
  Quality, build and length checks passed. Next: E2.

- 2026-12-02 — X1 clarified cross-language examples and gave learners a short practice routine.
  Quality, build and length checks passed. Next: E1.

- 2026-12-02 — V9 revised the Swedish quick references and verified the Markdown table fields across all three locales.
  Quality, build and length checks passed. Next: X1.

- 2026-12-02 — D9 updated the German quick references and verified the Swedish sentence table in Markdown.
  Quality, build and length checks passed. Next: V9.

- 2026-12-02 — S9 aligned the short Swedish references with the full lessons, especially pronoun subjects, particles, adjective forms and dates.
  Quality, build and length checks passed. Next: D9.

- 2026-12-02 — V8 revised the Swedish vocabulary wording and checked examples and exercises.
  Quality, build and length checks passed. Next: S9.

- 2026-12-02 — D8 aligned German vocabulary explanations and exercises with S8.
  Quality, build and length checks passed. Next: V8.

- 2026-12-02 — S8 corrected vocabulary explanations for family words, date
  ordinals and clock readings, added usable ordering and shopping examples,
  and fixed card language markup in all three locale builds (B-06).
  Quality, build and length checks passed. Next: D8.

- 2026-12-02 — V7 revised the Swedish explanations for Swedish sentence
  patterns and checked that examples, dialogues and answers match the revised
  source. Quality, build and length checks passed. Next: S8.

- 2026-12-02 — D7 revised the German explanations for Swedish sentence
  patterns and checked that examples, dialogues and answers match the revised
  source. Quality, build and length checks passed. Next: V7.

- 2026-12-02 — S7 revised model phrases, dialogues and self-checks
  for 14 Swedish sentence-pattern pages, including negative questions,
  expressing opinions and numbered train tracks. Quality, build and
  length checks passed. Next: D7.

- 2026-12-02 — V6 aligned Swedish noun and adjective terminology with
  the revised examples, matched the adverb position tables, and explained
  the three new terms in the Swedish glossary. Quality, build and length
  checks passed. Native Swedish verification remains unconfirmed. Next: S7.

- 2026-12-02 — D6 brought the German explanations of nouns, adjectives
  and adverbs in line with S6. Quality, build and length checks passed.
  The examples, self-check answers and adverb tables match the source.
  Three sample tasks await native German review. Next: V6.

- 2026-12-02 — S6 audited and fixed eight Swedish noun, adjective and
  adverb pages. It qualified the four-form noun rule, added the
  plural of `sko` and explained the two adjective spellings and adverb
  positions. Quality, build and length checks passed. Next: D6.

- 2026-12-02 — V5 aligned the Swedish explanations of verb patterns,
  passive forms and prepositions with S5. It replaced German prompts
  on the Swedish connectors page with Swedish production tasks. Quality,
  build and length checks passed, and the gloss check skipped no tables.
  Native Swedish review is unconfirmed. Next: S6.

- 2026-12-02 — D5 brought the German explanations of verb patterns,
  passive forms and prepositions in line with S5. Quality, build and
  length checks passed, and the examples, sentence tables and answers
  match the English source. Native German review is pending. Next: V5.

- 2026-12-02 — S5 audited and fixed eleven Swedish verb, preposition and
  connector pages. It corrected particle word order and stress,
  explained the difference between a future time and a duration, and
  supplied a direct comparison for verb groups. The comparison metadata
  and examples were synchronized in both mirrors. Quality, build and
  length checks passed. Next: D5.

- 2026-12-02 — V4 brought the Swedish explanations of verb forms,
  conditions and reported speech in line with S4 and added five
  glossary entries. Quality, build and length checks passed. Three
  sample tasks await native Swedish review. Next: S5.

- 2026-12-02 — D4 brought the German explanations of verb forms,
  conditions and reported speech in line with S4 and added five
  glossary entries. Quality, build and length checks passed. Three
  sample tasks await native German review. Next: V4.

- 2026-12-02 — S4 audited and fixed ten Swedish verb and reported-speech
  pages. It clarified future forms with optional `att`, added a
  connected past-tense example and fixed the conditional table. The
  table alone was synchronized in both mirrors to satisfy the shared
  schema check. Quality, build and length checks passed. Next: D4.

- 2026-12-02 — V3 brought the Swedish explanations of sentence structure,
  questions and negation in line with S3. Quality, build and length
  checks passed, and the examples, sentence tables and self-check
  answers match the English source. Three sample tasks await native
  Swedish review. Next: S4.

- 2026-12-02 — D3 brought the German explanations of sentence structure,
  questions and negation in line with S3. Quality, build and length
  checks passed, and the examples, sentence tables and self-check
  answers match the English source. Native German review is pending.
  Next: V3.

- 2026-12-02 — S3 audited and fixed ten Swedish sentence structure,
  question and negation pages. It corrected the `inte` sentence tables,
  clarified `som` in questions inside other sentences, added bare
  `inget`, and updated the glossary. Quality, build and length checks
  passed. Next: D3.

- 2026-12-02 — V2 brought the Swedish explanations of grammar and pronouns
  in line with S2. Quality, build and length checks passed, and the
  comparison examples and self-check answers match the English source.
  Three sample tasks await native Swedish review. Next: S3.

- 2026-12-02 — D2 brought the German explanations of Swedish grammar and
  pronouns in line with S2. Quality, build and length checks passed, and the
  comparison examples and self-check answers match the English source.
  Three sample tasks await native German review. Next: V2.

- 2026-12-02 — S2 audited and fixed the Swedish grammar index and nine
  pages on pronouns. Corrected the examples of omitted nouns, plural
  `vars`, and subject forms after the verb, and added the glossary entry
  for relative clauses. Quality, build and length checks passed. Next:
  D2.

- 2026-12-02 — Independent review of S1, D1 and V1 corrected the German
  noun examples and clarified the pronunciation and duration checks and
  the V2 rule.
  The rule indexes preserve canonical coverage and use localized text when
  available. The fallback fixture, quality, build and length checks passed.
  Next: S2. Native-reader review remains pending.
- 2026-12-02 — S1, D1 and V1 audited and fixed in sequence. The six Swedish
  starting and common-mistake pages now give plainer examples and more
  accurate pronunciation and word-order rules. Their German and Swedish
  important-rule indexes use the localized entries, and all three
  glossaries explain verb particles. Quality, build and length checks passed
  per batch. Next: S2. D1 and V1 await native-reader review.
- 2026-12-02 — U1 audited and fixed: checked all 31 Swedish data entries
  and clarified the learning-language and language-level labels. Quality,
  build and length report passed with four documented length exceptions.
  Next: S1. Native review of F0 and provisional Swedish labels is open.
- 2026-10-11 — F0 fixed: five canonical pages rewritten in plain language,
  BIFF schema error fixed, quick start removed (D-04), Swedish glossary
  created (10 terms, all locales), `de` and `sv` re-translated from briefs.
  Two content errors found and fixed on the way (F0-29, F0-30). Quality and
  build pass. Next: native `de` review; `sv` questions listed for D-05.
- 2026-10-11 — F0 audited: 15 of 15 pages `fix`, none `rewrite`. Canonical:
  28 findings (titles as abbreviations, jargon before explanation, project
  vocabulary, CEFR unexplained); grammar and forms correct. Mirrors: 18 `de`
  and 17 `sv` translation findings, 2 of them S1/meaning-changing, plus
  re-translation briefs. Next: D-04/D-05, then fix F0.
- 2026-10-11 — Native-reader feedback on the `de` start page, learning path
  and V2 page. Added R-12 – R-15 (self-contained pages, school terms in
  prose, natural language, plain titles and labels), dimension N with a
  human `de` check, and front-door batch F0 before S1. Untranslated sidebar
  labels recorded as B-05. Added batch U1 (component labels, data files).
  Next: audit F0.
- 2026-10-11 — Phase 1 closed: author accepted R-01 – R-10 and decided
  D-01 – D-03. Rules applied to `content-didactics.md` (reader level,
  grammar terms, glossary pages, intro, MistakeBox, schema field integrity,
  comparison standard, spelling, label case). Next: audit S1.
- 2026-10-11 — Pilot done: 10 pages in `ledgers/P0.md` (3 pass, 6 fix,
  1 rewrite; 3 S1 findings). Wrote `rubric.md`, `systemic.md` (SYS-01 –
  SYS-05), `rule-proposals.md` (R-01 – R-10), `terms.md`, `backlog.md`.
  Biggest signals: unexplained terms everywhere, and a much thinner German
  tree. Next: author decisions (Phase 1).
- 2026-10-11 — Audit set up: plan, state board with 24 canonical and 9×2
  translation batches, session protocol. Decisions on reader age, glossary
  placement and audit/fix separation recorded. Next: Phase 0 pilot.
