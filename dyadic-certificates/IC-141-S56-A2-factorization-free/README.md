# S56: the A:2 descendant is excluded

At trial 244, the target 158026822551946025662809795015932266905 has no expression. This removes A:2 from the trial-246 factor-5 complement inside X−2. The [earlier A:3 exclusion](https://github.com/nazobayrak/Integer-Complexity/tree/85264b990731b3bb34803ac3e82a479e4f8a96c6/dyadic-certificates/IC-141-S54-S56-atom-regrouping-closures) is independently reproduced on the way. A:1 and remaining product branches are not closed here. The outer frontier remains eight, and the certified dyadic endpoint remains 140.

Apply the [exact shell product census plus the cubic-head criterion](https://github.com/nazobayrak/Integer-Complexity/tree/fadc15e6041932ee01320755afaf3f564e645ced/dyadic-certificates/IC-141-factor21-minus3-factorization-free-closure) to this disjoint S56 obligation. Four ordered rows suffice without factoring these targets or importing any numerical lower bounds. One smaller obligation is the same value and budget 237 previously used in the factor-21 +4 proof; this verifier reconstructs that bound locally rather than assuming it.

    sha256sum -c tables.sha256
    node verify.js | cmp - results.json

Reuse the [ten exact tables through 258](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier).
