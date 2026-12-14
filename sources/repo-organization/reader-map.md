# Reader map — research areas and evidence status

Navigation only; the linked proofs and their hypotheses are authoritative. This is not a new proof audit or a replacement for the root [README](../../README.md). Status applies to the particular result, not an entire research area.

## Status vocabulary

- **Proved:** a symbolic argument is supplied in the linked source, within its stated hypotheses; this label does not certify independent peer review.
- **Computer-verified:** finite exhaustive certificate or replay is reported; distinguish reported historical runs from replays explicitly documented in the repository.
- **Conditional:** a deduction depends on a stated hypothesis, catalogue completeness, or a still-unresolved implication.
- **Exploratory:** research framework, heuristic, proposed method or proof outline, not a settled general theorem.
- **Open:** a target or obligation not closed by the cited evidence.

## Where to start

| Area | Entry points | Status and boundary |
| --- | --- | --- |
| Pure powers and computational frontier | [Certificate overview](../../dyadic-certificates/README.md), [extension through 140](../../dyadic-certificates/extension-through-k-140.md), [v30 residual closure](../../dyadic-certificates/dag-v30-residual-closure.md) | **Computer-verified** (reported historical induction through 140); v30 replay documented, **conditional** on defect-13/4 catalogue completeness. Product-root demand at Q-1 and other exterior branches are separate obligations in v30. |
| Least dyadic counterexample | [Minimality argument](../../dyadic-theory/first-counterexample.md), [spectral and homological proof list](../../dyadic-theory/index.md) | **Proved** structural deductions under the least-failure hypothesis; **open** general conjecture. A numerical repair is not necessarily a leaf-saving repair. |
| Mixed powers and ternary carries | [All-height overview](../../mixed-powers/README.md), [paired digit bounds](../../mixed-powers/paired-ternary-digit-bounds-for-mixed-powers.md), [proof list](../../mixed-powers/index.md) | **Computer-verified** as reported through binary exponent 84 at all ternary heights (nonunit targets); final stage depends on all-height coverage through 79 and dyadic coverage through 84. **Open** unrestricted binary exponent. |
| General integer complexity and defect | [Structural overview](../../integer-complexity/structural-integer-complexity-overview.md), [proof list](../../integer-complexity/index.md) | **Proved** elementary identities such as telescoping gate losses; **conditional** efficient low-defect covering applications; **exploratory** broader filtered-algebra programme. |
| Arithmetic trees, primes and robustness | [Tree overview](../../arithmetic-trees/README.md), [proof list](../../arithmetic-trees/index.md) | **Proved** model-specific results as presented in the linked proofs; finite prime allocation checks are separately documented. Do not identify valuation, robustness and division cost without their hypotheses. |
| Contextual descent and repair | [Unified descent](../../contextual-descent/unified-descent-and-contextual-complexity.md), [proof list](../../contextual-descent/index.md) | **Conditional** least-failure inequalities; **exploratory** tractable sufficient relaxations of edit feasibility. Historical frontier numbers in individual notes may be superseded. |
| Shared adder circuits | [Proof list](../../shared-circuits/index.md), [mod-511 obstruction](../../shared-circuits/arithmetic-circuits-and-graphs-shared-adder-obstruction-mod-511.md) | **Proved** modular rejection implication; **computer-verified** finite orbit exclusions as reported. Modular hits alone are not integer witnesses in that argument. Reusable shift/add gates are not formula leaves. |

## Evidence and dependencies

- [Verification commands and coverage](../../verification.md): distinguishes recorded replays from historical author-reported computations; Python, Node and (for v30) C++17/GMP requirements.
- [Source and archive register](../README.md): original proof dependencies, complete archive links and multipart inputs. Selected editable inputs in the tree are not necessarily complete replay archives.
- [Cross-proof deductions](../../README.md#deductions-across-proofs): follow the individual proofs for assumptions and scope.
- [Migration audit](../drive-migration/README.md): provenance, not a mathematical certification.

The unresolved global task is to exclude every possible saving optimum, not merely a finite list of descendants or a bounded range of exponents. This map deliberately does not assign a blanket proof status to every chapter or infer that later work closes earlier obligations.
