# S58 Dec 15: negative exact-reuse audit

Inputs: factor-1733 closure 3139e6cb98551378c399cf2e11c3b1a731dcaf62 (README, certificate.json); factor-21 head census be9b53b23c71c80de5c9d8d6455e1ca958094bab (results.json); historic S58 17-ID frontier 43b2d1adfa7e572f3ffcbd9632a61487ec206d8d.

The former X=Z-1 trial 232 is already closed by the first packet, conditional on its verified imports. Do not redo it. Let T=263378037586576709438016325026553778178 and X=1595769991147752711540202777137227160. Compare each of the historic 17 X/d obligations with every live T/e-a child in the pinned results. Exact integer comparison gives zero target identities in 340 comparisons (17 x 20). Independently compare all 23 ordered proof rows of the closure certificate with all 20 open children: zero target identities in 460 comparisons, including repeated proof rows. Thus no direct lower-bound transfer even before checking the budget inequality. The factor-21 README says eighteen tests, but the actual results list 20 across eight nonempty heads; use the machine-readable list, not the prose count.

Concrete equal-budget failure: d=2, C(2)=2, X/2=797884995573876355770101388568613580 at 230. Factor-21 e=326,a=2 requires 807908090756370274349743328302312201 at 230. Targets differ. The same divisor d=e=2 gives T/2-1=131689018793288354719008162513276889088 at 246, failing both identity and budget. No new exclusions.

Replay pseudocode (Python exact integers; fetch the two pinned JSON files as closure.json and heads.json):
    import json
    X=1595769991147752711540202777137227160
    T=263378037586576709438016325026553778178
    ds=[2,3,4,5,6,8,10,12,13,15,20,24,26,30,145,290,2197]
    h=json.load(open('heads.json'))
    assert int(h['target'])==T and h['trial']==249
    heads=[]
    for e,v in h['survivingAdditiveHeads'].items():
        e=int(e)
        assert T%e==0 and T//e==int(v['atom'])
        heads.extend((T//e-a,b) for a,b in v['additive'])
    assert len(heads)==20
    assert all(X%d==0 for d in ds)
    assert not any(X//d==n for d in ds for n,b in heads)
    rows=json.load(open('closure.json'))['proof']
    assert len(rows)==23
    assert not any(int(x)==n for x,k in rows for n,b in heads)

The comparisons were executed using exact JavaScript BigInt and decimal strings extracted from the closure JSON (no floating-point parsing of large proof targets). The Python pseudocode was not independently executed. No residue table regeneration, no fresh complexity proof, no outer endpoint claim. Scope: S58 only.
