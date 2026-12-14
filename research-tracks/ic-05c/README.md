# IC 05C — Third residual leaf layer

Dependencies: arithmetic-trees/IC-CORE-003 and IC-CORE-004, main README blobs a5bce16927fbf783271851503c2ba4296e956d4b and f93f8412e3e531ae6dd32461133e9fdcc7af111a.

## Theorem (proved)
Under IC-CORE-004 hypotheses (unit-product-free positive binary formula, nonempty witness of size s, link J>0 triangles, 3-free value), set R=2s+3. The exact attainable values are generated as follows. Choose t=1,2,3 internal vertices forming a rooted forest. Parent arrays (-1 denotes root) are (-1); (-1,-1),(-1,0); (-1,-1,-1),(-1,-1,0),(-1,0,0),(-1,0,1). Attach s terminal vertices as children or separate roots, ensuring each internal vertex has a child. Assign nonnegative d_v to all vertices summing to 3-t and nonnegative e_v to internal vertices summing to J. Terminal factors are 2+d_v; internal factors are 1+d_v+3^e_v times the product of child factors (the addition applies after multiplication). Multiply root factors and retain exactly values not divisible by 3.

Proof: IC-CORE-003 gives s+1<=q<=R-s, so t=q-s is 1,2,3. IC-CORE-004 gives the active-addition forest with s terminals. Removing terminals yields exactly the listed forests. Inactive leaf counts l_v sum to R-s; d_v=l_v-1 therefore sum to 3-t. Each inactive child has at most three leaves, so its unit-free value is exactly l_v. The forest evaluation follows from IC-CORE-004, with exterior exponent zero by coprimality. Conversely realize each inactive child by a sum of l_v ones, each terminal by adding its witness leaf, and each internal vertex by adding its inactive child to the product of child factors and e_v triangles. All product factors are nonunits. The inverse construction in IC-CORE-003 ensures the link. Total leaves s+(s+t)+(3-t)+3J=2s+3+3J. This proves exactness for displays, not optimality.

## Finite check
Independent scalar binary-root recurrence versus explicit parent-array catalogue, L<=17,J<=3: 11 profiles, 307 distinct profile-value pairs, 135 odd. Counts (s,J,total,odd): (1,1,2,2),(2,1,8,3),(3,1,17,7),(4,1,34,15),(5,1,60,25),(1,2,5,5),(2,2,19,7),(3,2,40,15),(4,2,77,34),(1,3,9,9),(2,3,36,13). No claim about optimality or endpoint closure.

Next: derive parity restrictions on the seven shapes to reduce odd-target search.
