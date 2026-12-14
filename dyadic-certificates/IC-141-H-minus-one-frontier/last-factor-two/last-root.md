# Exact census of the last F/2 child

For U=1382734697329527724549585706389407335438 at trial budget 252, the complete prime factorization is 2·7·577·2819·7753584957737741·7831363565206999. All additive roots are excluded (cap 6). Of 31 proper unordered products, only the pairs with smaller operands **2, 7, 14, 577, 1154** remain after all checked existing tables and cutoff bounds. The exact complements and costs are in frontier-one.json, checkedRoot's last record. The only unresolved condition for the F=H−1 certificate is now to exclude these five pairs. This does not settle exponent 141 or any other outer branch.

Stage the full parent setup, then use replay-last-root.js and delta-one.json. Run `node replay-last-root.js 125 169` to reproduce frontier-one.json. The wrapper recertifies the complete predecessor and all 35 descendant rows, and adds only the last child's root census. No new residue table is needed.
