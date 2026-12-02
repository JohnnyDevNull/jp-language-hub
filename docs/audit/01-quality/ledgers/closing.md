# Closing — coverage and systemic findings

Audited against: e043f98

| ID | Sev | Dim | Scope | Finding | Status |
| --- | --- | --- | --- | --- | --- |
| CL-01 | S3 | C3 | all ledgers | Match every authored page to a ledger row; record the Swedish glossary coverage already carried out in F0. Reconcile P0 carry-overs and two rubric verdict mismatches. | fixed |
| CL-02 | S3 | C3 | German lessons, Swedish canonical and shared comparison examples | Apply the adopted Swedish spellings for today, yesterday, tomorrow and tonight consistently to original Swedish examples, including Swedish slots in German lessons. SYS-01. | fixed |
| CL-03 | S3 | C3 | RelatedTopics | Apply sentence case to remaining English labels in the German and Swedish instruction overviews. SYS-03. | fixed |
| CL-04 | S2 | C1/C4 | three glossaries and all nine authored locale pages | Shorten explanations to single sentences as required and check headwords, anchors, first-use links and teaching routes. SYS-04. | fixed |
| CL-05 | S3 | C5 | canonical and localized instruction | Mark foreign examples where italic styling had stood in for language metadata. SYS-05. | fixed |
| CL-06 | S3 | C5 | length exceptions | Remove the Swedish particle-verb exception once all three editions are below the limit and update the surviving learning-path counts. | fixed |

The pilot follow-up also rechecked the original P0 examples. The Swedish
verb-form sheet now explains the three column terms and no longer declares an unsupported
comparison. The perfect lessons and polite-request examples use
plain explanations in the applicable locale. The matched negated particle
example has a particle in both languages.


## Verification

- All 436 pages at the pre-English/German baseline still exist and are
  named in page-ledger rows. The only six added files are the three locale
  versions of each English and German glossary. All 442 authored pages
  are represented in the audit ledgers.
- The nine built glossary pages expose 23 Swedish, 32 English and 48
  German terms per locale with stable anchors. The canonical teaching
  pages link to all 103 headwords.
- All 42 Swedish, 51 English and 66 German teaching pages in the grammar
  sections have German, English and Swedish comparison slots. Overview
  pages link to the relevant lessons.
- `npm run quality` passed, including links, language layers, language
  glosses and 95 sentence schemas. The production build generated 745
  pages. `git diff --check` passed.
- The three Swedish learning paths remain the only documented length
  exceptions. The Swedish particle-verb lesson is below the limit in
  every locale (1210 in English, 1155 in German and 1132 in Swedish).

Native-reader checks remain pending in the batch ledgers. The closure
here covers the content audit and automated verification.


## Independent review follow-up

The independent desk review checked one comparison on each canonical
grammar lesson, additional detailed samples from every audit packet, and
all 12 German sentence schemas. The findings and automated
verification of their fixes are in [the follow-up ledger](post-review.md).
The reviewer approved the updated content at `6cd831f`. External reader
checks, including U1’s Swedish labels, remain open.
