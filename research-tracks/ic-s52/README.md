# IC S52 — five exact placement eliminations

Source: e9b855c093be4bdb504c55b90bac2c8558a88abe, arithmetic-trees/608-three-two-residue-cost/results.json and replay.js. N=3^200-2^200, B=608. All five modSurvivors, E=1, spent=0. IDs below use row atom vector (nonzero entries), P, tw, pos; all blocks are stars with A-1 singleton children, except the two-add blocks which have one singleton child. Offsets are cumulative P, as in source.

| row | P | tw | pos | room | result |
|---|---|---|---|---|---|
| v[0]=3,a=8 | 4,2,2 | 3,0,0,0,0,0,0,0 | [] | 198 | repeated 6565 impossible |
| v[0]=3,v[6]=1,a=7 | 3,2,2 | 3,0,0,0,0,0,0 | [0] | 195 | repeated 6565 impossible |
| same | 4,3 | 0,0,0,0,3,0,0 | [4] | 195 | no three-add divisor, coefficient 152 |
| same | 4,3 | 1,0,0,0,2,0,0 | [4] | 195 | no three-add divisor, coefficient 76 |
| same | 4,3 | 2,0,0,0,1,0,0 | [0] | 195 | no three-add divisor, coefficient 2 |

All other v entries zero, h=0. Exact small complexity DP gives C(2)=2, C(19)=9; source atom ordering T[6]=19. Rooms floor((608-8-6)/3)=198 and floor((608-7-6-9)/3)=195. Each exponent is nonnegative; singleton 1+3^v>45 requires v>=4.

Repeated two-add blocks both have coefficient 1 at both slots. Exhaustive scans of 1+3^u(1+3^v), u+v<=room, yield 19110 and 18528 candidates respectively, sole hit (1,7)=6565 in both. N is not divisible by 6565 squared. Sequential cofactor consumption is mandatory, so both placements fail.

For [4,3], the smaller block is G=1+b*3^u*(1+3^v)*(1+3^w), with b=152,76,2 respectively; the other block root coefficients are 1,2,76. All singleton coefficients are 1. Enumerate 4<=v<=w, u>=0, u+v+w<=195. Sorting v,w loses no solutions since coefficients coincide. Exact top divisibility scan gives 567055 triples for each b and zero hits for each. Thus cofactor recovery is never reached. In general if G divides N, H=N/G must satisfy H-1=a*3^x*product(1+3^y_i) with remaining budget 195-u-v-w and y_i>=4; divisibility alone is not membership. Giving G the whole room is a safe relaxation. No modular pass is treated as a witness.

Exact loops executed independently in JavaScript; replay.js records the same loops and assertions. Five matched IDs before, zero after. No global 609 or dyadic conclusion. No S51 cases scanned.
