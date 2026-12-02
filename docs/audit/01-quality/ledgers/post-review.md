# Independent review follow-up

Audited against: f311564

The independent desk review checked one comparison on each canonical
grammar lesson, additional detailed samples from every audit packet, and
all 12 German sentence schemas. The findings below track its requested
follow-up. Human native-reader checks remain pending.

| ID | Sev | Dim | Scope | Finding | Status |
| --- | --- | --- | --- | --- | --- |
| R1-01 | S2 | C4/C5 | 382 authored KeyTakeaways | The built pages contain 61 summaries without a list and one with four items. Render one to three complete statements in every summary. | fixed |
| R1-02 | S2 | C1 | all authored KeyTakeaways | A number of technical terms appear before their explanations, including first auxiliary, adjective degree, progressive forms and Konjunktiv II. Use ordinary wording, an example or a glossary link. | fixed |
| R1-03 | S2 | C4 | specified German, English and Swedish QuickChecks | Answers are underdetermined or request an explanation rather than a form or sentence. Elicit the taught construction and state context where necessary. | fixed |
| R1-04 | S2 | C2/C5 | Swedish particle comparison, English pronoun case lesson and grammar overview | Align comparison caption with what the rows show, add the missing heading and use reader language. | fixed |
| R1-05 | S1 | C2 | Swedish V2 in three locales and matching glossary entries | Bound verb second to ordinary declarative main clauses, where the model applies. | fixed |
| R1-06 | S3 | C3 | audit state | Include U1’s pending native review of Swedish labels alongside the existing native-reader queues. | fixed |


## Follow-up verification

- Inspected all 382 summary slots in the built HTML. Each contains one flat
  list with one to three nonempty items and no prose outside the list. The
  previously nested "time" bullet now belongs to the complete sentence.
  Rechecked summary terminology across the three locale layers, including
  other summaries with preterite, auxiliary, case, and progressive terms.
- Checked source and built markup for the changed exercise answers and
  comparison headings. Verified matching Swedish answers and comparison
  examples across English, German and Swedish meta locales. The modified
  exercises use forms already taught in their lesson, including passive
  with no subject, the counterfactual past, and fronted reasons with
  <span lang="sv">eftersom</span>.
- Checked the [Swedish Language Council's explanation of word order](https://www.isof.se/svenska-spraket/pa-gang/sprakradsbloggen/inlagg/2021-11-02-svensk-ordfoljd-som-symbol)
  and the [Swedish Academy grammar's treatment of declarative main clauses](https://svenska.se/SAG.pdf#page=2469).
  All three V2 pages and both affected glossary definitions in each locale
  refer to the ordinary main-clause statement.
- Quality, production build and rendered length checks passed. The baseline
  remains 442 authored pages and 745 built routes, with only the three
  documented learning-path length exceptions.

Native-reader checks remain pending.

## Independent re-review corrections

The re-review of 1fc7683 found residual issues in the two fill-in prompts,
several summary terms, the link language, and the wording of the review scope.
The prompts now ask for the direction word or article without supplying it,
and the revised summaries either explain the relevant sentence role or link
its name and show the form. Both Konjunktiv II lesson links identify the
headword as German. The quality, build, rendered-list and exercise checks
were repeated after the corrections.

## Final independent decision

The reviewer signed off on `6cd831f` after inspecting the final six pages
in the production build. The first explanatory use of *case* on the five
affected pages links to the German glossary; the relative-clause summary
shows the verb position in a complete example. A fresh quality check, build
and length report passed. No finding from the independent review remains
open. External native-reader checks are listed in [state](../state.md).
