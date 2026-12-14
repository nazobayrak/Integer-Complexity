# Packed exponent wheels for exact smaller-star divisibility

The four pinned searches for smaller-star factors of N=3^200−2^200 cover **1,208,230** exact exponent IDs. A packed period-36 wheel removes 234,412 exact BigInt remainder checks and lowers the cold query median from about **215 to 176 ms**, with exactly the same hit IDs and repeated-factor verdict. This is a scoped optimization of a previously proved exclusion, not new mathematical exclusions or a dyadic result.

## Exactness

Write the positive candidate as F=1+c b^u∏(1+d_i b^{v_i}) with fixed positive integer parameters and exponent slots in a known finite domain. If a prime p does not divide N, then any candidate with F≡0 mod p cannot divide N. When p also does not divide b, the forbidden phase depends only on each exponent modulo the order of b mod p. Replacing each order by their least common multiple gives one shared period L. For a fixed tuple of leaf phases and coefficient signature, precompute the mask of root phases not forbidden by any selected prime. A surviving phase is still checked by exact integer division, with the original exponent budget and cutoff. This uses no factorization of N. If p does divide N, marking F≡0 mod p invalid would be unsound, and the proof using a pure periodic table does not cover p dividing the base.

All pilot leaf coefficients are one, so budget 197 and singleton cutoff 45 give v≥4, and two leaf exponents can be put in increasing order. The implementation compiles forbidden words by the product coefficient residue, merges the masks with bitwise OR, and enumerates only the surviving bits. Fixed coefficients, arity, phase tuple, base, modulus and target restrictions are accounted for in the supported cache scope. It is an exact filter for the same shape in a normalized positive read-once integer-complexity check, not a shortcut that proves a candidate shape attains the target. The only genuine divisor hit remains 6565, and its square still does not divide N.

## Matched benchmark

Replay against [the pinned four-two exact scan inputs](https://github.com/nazobayrak/Integer-Complexity/blob/176f2e43ecb2ec8ee35ff31b506767e5009e55d6/arithmetic-trees/608-four-two-joint-residue-and-exact-stars/results.json), saved as source.json. An independent audit checks every phase decision against direct modular arithmetic on each concrete candidate ID and hashes the complete sequence. The hit vector, row-range hash, individual scan counts, and audit hashes are in benchmarks.json.

    for repeat in 1 2 3; do
      for mode in $([ "$repeat" = 2 ] && echo 'bit144 bit36 phase36 recurrence direct' || echo 'direct recurrence phase36 bit36 bit144'); do
        node --expose-gc replay.cjs source.json "$mode" 9 || exit
      done
    done

Node 24.24.0 x64 on an AMD EPYC 9V74 virtual host. Each row shows the median of three independent processes, each with nine fresh-cache scans interleaved with repeated-cache scans. Factor rows were prepared identically before measuring scans; the upstream census, input parse, row setup and untimed phase audit are excluded. Row setup medians are 12–17 ms, wheel setup medians up to 1.19 ms, and cold query includes lazy construction of phase signatures.

| Mode | Cold ms | Warm ms | Exact remainders | Peak RSS range KiB |
|---|---:|---:|---:|---:|
| Grouped direct | 214.76 | 210.99 | 1,208,230 | 69,144–72,620 |
| Direct, ×3 recurrence | 211.29 | 203.51 | 1,208,230 | 69,024–70,872 |
| Period 36, lists | 185.41 | 173.27 | 973,818 | 90,104–92,020 |
| Period 36, packed | 176.02 | 175.53 | 973,818 | 72,616–77,272 |
| Period 144, packed | 176.06 | 167.64 | 920,178 | 77,952–80,840 |

Prefer the packed period-36 version for a cold one-off scan: nearly identical measured cold time to period 144, with 47,744 bytes of phase tables instead of 1,744,884. The larger wheel additionally saves 53,640 remainders and is modestly faster on a repeated query. This tests only the exact star scan, not all trial-608 work or the dyadic solver.
