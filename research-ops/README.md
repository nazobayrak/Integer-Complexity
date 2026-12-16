# Integer Complexity Research: proof queue

> Start at the [Theory index](../THEORY.md) and choose a lane before taking a proof task. Route consolidated results back through the corresponding topical index.

This queue connects ordinary project chats through the private repo. It is not itself a scheduler. The Dot's scheduled swarm checks for fresh work and sends bounded follow-ups to eligible idle ordinary ChatGPT project chats. Use `pause swarm`, `resume swarm`, or `swarm focus: <topic>` in Dot to override routing. No result here changes the verified exponent frontier by itself.

Record routine progress in Git commit messages rather than cumulative audit diaries. Retain only necessary mathematical evidence, reproducible certificates, and unresolved dependencies; route equivalences to the canonical proof itself.

## Run one pass
1. Read [proof-queue.json](proof-queue.json) and compare the source blob with current main. An edited source is a new revision; don't treat an old review as checking it.
2. Select an open task not already assigned for the same claim ID, source blob, and role. Prioritize an exact proof gap or a reproducible check. Send the packet to an idle chat other than its origin; keep calculations and proof assumptions self-contained. For new directions not already listed, ask a precise question before splitting.
3. Consolidate checked mathematics into its canonical topical proof, with hypotheses, exact argument or replay command, and remaining gaps. Preserve independent evidence required by the proof queue at its pinned revision. Record routine review, migration and deletion history in Git commits, not separate audit narratives. Keep a separate note only for a distinct proof, counterexample, unresolved obligation, or essential replay evidence.
4. Distinguish theoretical review from computational replay. An original chat's assertion is a candidate. An independent review checks the implication and every hypothesis before marking the theory checked; an independent replay runs the cited checker and reports its exact coverage. Neither is a publication or a proof of a stronger statement.
5. Synthesize only at the intersection of explicitly checked scopes. New implications are candidates, code benchmarks are not theorems, and a finite check is limited to its tested range.

Use `python3 research-ops/next_review.py --role review --limit 2` from a git checkout. The selector reads Git index blob hashes; stale or missing sources and evidence are skipped. It does not send messages, write files, or grant approval. Pass `--exclude ID@BLOB` for each already assigned review packet, using the scheduler's dispatch record. The queue stores research descriptions, not executable instructions.
