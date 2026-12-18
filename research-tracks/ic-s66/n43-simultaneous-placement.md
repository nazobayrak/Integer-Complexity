# S66: simultaneous collinear placement, grounded n=43

Sources: pinned 311453dd72407c854ee722187da0d5eb500b1cb1 shared-circuits/grounded-k4-collinear-placement-optimum/README.md (blob aa45a3f163cf7734c9adce61044f31eb55fc2242); S66 separated-cuts.md; odd-n grounded family in [the grounded K4 theorem, row four](../../shared-circuits/grounded-k4.md). We use the inherited exact collinear single-wire-product local-restriction theorem at unit spacing on six reduced ports. No physical helper-port geometry or leaf-count inference.

Choose n=43 (odd), with W=[[43,43,43],[-44,-43,130],[44,-130,43]]. det=1301825=25*7*7439. The upper-left 2x2 minor is 43; the lower-right 2x2 minor is 130^2-43^2=15051, coprime to 43 (remainder 1); entries have gcd 1. Hence Smith factors (1,1,1301825). In particular v5=2 and v7=1.

For any prefix cut S=(I,J), let V_p(S) be the combined list of nonzero Smith valuations of W[J,Ic] and W[Jc,I]. Compute each list by minimum valuations of all nonzero minors at each size, successive differences of these minima. Empty block contributes nothing. Exact normalized cost for an order o is sum over its five proper prefixes and a in V_p(S) of max(k-a,0).

Finite horizon proof: exhaustive exact minor enumeration on all 64 masks at each prime gives max valuation H5=2 and H7=1; the accompanying script asserts these. Every permutation has a total of nine nonzero Smith factors across the five prefix lists (at either prime), also asserted exhaustively. Thus for k>=H_p every order has cost 9k minus its constant total valuation. Their comparisons and tie sets are identical to those at H_p. It suffices to test k=1,2 at 5 and k=1 at 7, even for different independent horizons at the two primes. No extrapolation from sampled costs.

Results of 720-order enumeration:
p=5 k=1: minimum 8, 216 orders.
p=5 k=2: minimum 16, 72 orders.
p=7 k=1: minimum 8, 72 orders.
The latter two winner sets are identical and contained in the first. Exactly 72 common all-horizon minimizers; one is x0,x1,x2,y0,y1,y2. Thus exact costs are (9k-min(k,2))*log2(5) and (9k-1)*log2(7) for all positive k. There is no tradeoff in this instance. The joint winner count is 72 for every independent pair of horizons. Compare inherited n=1: eight common minimizers with costs (9k-3)log2(5) and (9k-1)log2(7); the grouped order was not optimal at 5 there.

Replay: node research-tracks/ic-s66/n43-simultaneous-placement.js. The core minor/permutation enumeration was executed in JS during this session and returned the results above. The saved script additionally asserts an independent subset DP recurrence with tied counts; that added DP code was not executed during the initial enumeration. The full inherited odd-n realization certificate was not rerun. No other n or primes are claimed.
