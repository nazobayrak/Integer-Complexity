# Integer complexity and arithmetic trees

**Start with the [Theory index](THEORY.md).** It routes least-counterexample bounds, general integer-complexity bounds, arithmetic-tree theory, and shared circuits to their canonical proofs and replay evidence.

$C(n)$ is the least number of literal ones in a positive formula for $n$ using addition and multiplication. Each occurrence has its own cost. Thus $C(1)=1$. For $a+b>0$, the product of $a$ twos and $b$ threes gives $C(2^a3^b)\le2a+3b$.

[Run the native C++ dyadic screen, proof search and certificate replay locally](NATIVE.md) · [Dyadic performance baseline and comparison commands](native/benchmarks/README.md).

## Find a proof without loading the whole repository

Choose a model in [THEORY.md](THEORY.md), then read the linked statement, hypotheses and dependencies. Check [verification](verification.md) for replay scope. The [research queue](research-ops/README.md) distinguishes proposed claims from independent review. A branch closure alone does not certify a new exponent.

From the checkout, Python 3 and Git can search the current Markdown directly. The default returns ten file and line references. Terms match paths, titles and headings together. Ties favor proofs linked from the theory index. Use quotes for a phrase.

    python3 research-ops/find.py grounded K4
    python3 research-ops/find.py "prime depth" --body --limit 5
    python3 research-ops/find.py --folder dyadic-theory/spectral Smith --json
    python3 research-ops/find.py --folder research-tracks --limit 0 --json

Use **--body** to include prose outside fenced code, **--archives** to include source and package notes, and **--limit 0** for all matches. With no terms the tool lists documents. Search includes new unignored notes. Results indicate relevance only.

## Update a result

1. Search the [topic guides](THEORY.md) and the checkout for the strongest existing statement. Compare cost, quantifiers, exact versus bounded resources, and hypotheses.
2. Edit the proof in one place. Show how prior cases follow, keep counterexamples and independent evidence, and link the result from its topic guide. Use Git history for superseded versions.
3. Run the relevant [checks](verification.md) and **python3 research-ops/find.py --check --archives**. This checks local inline file links. External URLs and section anchors need separate review.
