# Exact advantage of fractional prime prices

Fix the primes $(2,23,41)$ and write $(u,v,w)$ for their nonnegative homogeneous depths in a weighted arithmetic tree. Let $E$ denote its total leaf weight. The compatibility theorem characterizes the coefficients $(x,y,z)$ for which $E\ge xu+yv+zw$ for every tree. Use its polytope with inequalities
$$x\le2,\quad y\le11,\quad z\le12,\quad x+y\le12,\quad x+z\le13,\quad y+z\le22,$$
and nonnegative coordinates. The result below inherits that theorem's finite certificate.

**Corollary.** Let $I$ be the strongest bound on $E$ at $(u,v,w)$ obtained from an integral universally valid coefficient vector. The strongest bound obtained from any real universally valid coefficient vector is
$$ I+\tfrac12\max(0,\min(v+w-u,\ u+w-v,\ u+v-w)). $$
Thus fractional prices strictly improve the bound exactly when the three depths satisfy the strict triangle inequalities. For integral leaf weights both bounds may be rounded up. This identity compares bounds and does not assert that a tree attains either price.

**Proof.** Every feasible integral price is dominated coordinatewise by one of $(2,10,11),(1,11,11),(1,10,12)$. Indeed, when $x=2$ the two pair constraints with $x$ force the first bound. When $x\le1$, either $y\le10$ or $y=11$, which forces $z\le11$. All three displayed prices are feasible. Their maximum scalar product is therefore $I$. The compatibility theorem gives just one further maximal vertex, $h=(3/2,21/2,23/2)$. Subtracting each of the three integral scalar products from $h\cdot(u,v,w)$ gives the three signed triangle slacks divided by two. Taking the minimum subtracts their maximum price. Taking the positive part gives the gain. ∎

For equal depths $t$, every integral price gives at most $23t$, whereas the fractional bound gives $47t/2$. With integer cost this gives $E\ge\lceil47t/2\rceil$.

[Compatibility polytope and finite witnesses](../arithmetic-trees/prime-fractional-compatibility.md)
