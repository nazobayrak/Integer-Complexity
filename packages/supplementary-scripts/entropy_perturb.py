"""Find exact one- or two-site repairs toward 2**k. Atoms 2 and 3 cost 2 and 3 ones."""
import argparse
import ast
from dataclasses import dataclass
from fractions import Fraction
from itertools import combinations
import math


@dataclass(frozen=True)
class Tree:
    op: str
    value: int
    leaves: int
    children: tuple = ()

    def __str__(self):
        if not self.children:
            return self.op
        left, right = self.children
        return f"({left}{self.op}{right})"


def atom(n):
    return Tree(str(n), n, n)


def join(op, left, right):
    value = left.value + right.value if op == "+" else left.value * right.value
    return Tree(op, value, left.leaves + right.leaves, (left, right))


def parse(expr):
    def visit(node):
        if isinstance(node, ast.Constant) and type(node.value) is int and node.value in (1, 2, 3):
            return atom(node.value)
        if isinstance(node, ast.BinOp) and type(node.op) in (ast.Add, ast.Mult):
            return join("+" if isinstance(node.op, ast.Add) else "*",
                        visit(node.left), visit(node.right))
        raise ValueError("Use only 1, 2, 3, parentheses, + and *.")
    return visit(ast.parse(expr, mode="eval").body)


def entropy_bits(node):
    if not node.children:
        return 0.0
    left, right = node.children
    h_left, h_right = entropy_bits(left), entropy_bits(right)
    if node.op == "*":
        return h_left + h_right
    p, q = left.value / node.value, right.value / node.value
    return math.fsum(w * (h - math.log2(w)) for w, h in ((p, h_left), (q, h_right)) if w)


def locations(node, multiplier=1, path=()):
    yield path, node, multiplier
    for i, child in enumerate(node.children):
        scale = node.children[1-i].value if node.op == "*" else 1
        yield from locations(child, multiplier * scale, path + (i,))


def replace(node, path, patch):
    if not path:
        return patch
    children = list(node.children)
    children[path[0]] = replace(children[path[0]], path[1:], patch)
    return join(node.op, *children)


def patch_library(limit):
    # First occurrence has minimum leaf count. Optimal trees have optimal children.
    best = {1: atom(1)}
    layers = [[], [best[1]]]
    for size in range(2, limit + 1):
        layer = []
        for i in range(1, size // 2 + 1):
            for left in layers[i]:
                for right in layers[size-i]:
                    for op in ("+", "*"):
                        patch = join(op, left, right)
                        if patch.value not in best:
                            best[patch.value] = patch
                            layer.append(patch)
        layers.append(layer)
    return best


def repairs(tree, k, budget, limit):
    library = patch_library(limit)
    target = 1 << k
    for path, old, multiplier in locations(tree):
        available = budget - (tree.leaves - old.leaves)
        delta, remainder = divmod(target - tree.value, multiplier)
        if remainder or available < 1:
            continue
        patch = library.get(old.value + delta)
        if patch is None or patch.leaves > available:
            continue
        result = replace(tree, path, patch)
        assert result.value == target and result.leaves <= budget
        yield path, Fraction(multiplier * old.value, tree.value), result


@dataclass(frozen=True)
class PairRepair:
    paths: tuple
    values: tuple
    prior: Fraction
    divergence_bits: float
    result: Tree


def pair_contexts(tree, paths=None):
    """Yield the two sites, their linear coefficients, and the mixed coefficient."""
    sites = {path: (node, m) for path, node, m in locations(tree)}
    pairs = combinations(sites, 2) if paths is None else (paths,)
    for first, second in pairs:
        split = next((i for i, (a, b) in enumerate(zip(first, second)) if a != b), None)
        if split is None:  # One path contains the other.
            continue
        ancestor, outer = sites[first[:split]]
        left, m = sites[first]
        right, n = sites[second]
        mixed = m * n // (outer * ancestor.value) if ancestor.op == "*" else 0
        yield first, second, left, right, m, n, mixed


def divergence_bits(old_masses, new_masses):
    """KL on visitation patterns. Old and new counts have identical positive support."""
    old_total, new_total = sum(old_masses), sum(new_masses)
    terms = []
    for old, new in zip(old_masses, new_masses):
        if not old:
            continue
        # This bin contributes p*(-log(q/p)) + q-p. The q-p terms sum to zero.
        base = old * new_total
        change = new * old_total - base
        p = old / old_total
        if 2 * abs(change) <= base:
            e = change / base
            # Avoid cancellation of the leading linear term near zero.
            if abs(e) < 1e-5:
                loss = e * e * (0.5 - e / 3 + e * e / 4)
            else:
                loss = e - math.log1p(e)
            terms.append(p * loss)
        else:
            log_ratio = math.log(base) - math.log(new * old_total)
            terms.append(p * log_ratio + change / (old_total * new_total))
    return math.fsum(terms) / math.log(2)


def paired_repairs(tree, k, budget, limit, paths=None):
    """One minimum-cost witness per feasible value pair on each disjoint pair of sites.

    An editable site may keep its value, including when a cheaper formula is available.
    All operations outside the sites stay in place and carry their usual leaf costs.
    """
    library = patch_library(limit)
    target = 1 << k
    gap = target - tree.value
    for first, second, left, right, m, n, mixed in pair_contexts(tree, paths):
        available = budget - (tree.leaves - left.leaves - right.leaves)
        if available < 2 or gap % math.gcd(m, n, mixed):
            continue
        x, y = left.value, right.value
        # Coefficients of 1, x, y, xy in the frozen context polynomial.
        a, b = m - mixed * y, n - mixed * x
        fixed = tree.value - a*x - b*y - mixed*x*y
        old_masses = (fixed, a*x, b*y, mixed*x*y)
        prior = Fraction(m*x * n*y, tree.value**2)
        for new_x, patch_x in library.items():
            if patch_x.leaves >= available:
                continue
            u = new_x - x
            v, remainder = divmod(gap - m*u, n + mixed*u)
            if remainder:
                continue
            new_y = y + v
            patch_y = library.get(new_y)
            if patch_y is None or patch_x.leaves + patch_y.leaves > available:
                continue
            result = replace(replace(tree, first, patch_x), second, patch_y)
            assert result.value == target and result.leaves <= budget
            new_masses = (fixed, a*new_x, b*new_y, mixed*new_x*new_y)
            yield PairRepair((first, second), (new_x, new_y), prior,
                             divergence_bits(old_masses, new_masses), result)


def frozen_factor_neighbors(d, factor, v, target):
    """Bracket the minimum of context KL for d' + factor*v' = target, d',v' >= 1."""
    largest = (target - 1) // factor
    if largest < 1:
        return
    seed = d + factor*v
    floor, remainder = divmod(target*v, seed)
    candidates = {max(1, min(largest, w)) for w in (floor, floor + bool(remainder))}
    for w in sorted(candidates):
        new_d = target - factor*w
        kl = divergence_bits((d, factor*v), (new_d, factor*w))
        yield new_d, w, kl


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("expression")
    parser.add_argument("k", type=int)
    parser.add_argument("--budget", type=int, help="default: 2k-1")
    parser.add_argument("--patch-leaves", type=int, default=10)
    parser.add_argument("--sites", type=int, choices=(1, 2),
                        help="number of editable sites (default one, two with --freeze-factor)")
    parser.add_argument("--freeze-factor", choices=("left", "right"),
                        help="for d+(U*V), retain the chosen product factor and edit the other factor and d")
    parser.add_argument("--beta", type=float, default=1.0,
                        help="leaf-cost bias in bits per leaf among exact site repairs")
    args = parser.parse_args()
    if not math.isfinite(args.beta) or args.beta < 0:
        parser.error("beta must be finite and nonnegative")
    if args.k < 1 or args.patch_leaves < 1:
        parser.error("k and patch-leaves must be positive")
    tree = parse(args.expression)
    budget = 2 * args.k - 1 if args.budget is None else args.budget
    print(f"Seed value {tree.value}, leaves {tree.leaves}, compressed monomial entropy {entropy_bits(tree):.6f} bits")
    sites = args.sites or (2 if args.freeze_factor else 1)
    pair_paths = None
    if args.freeze_factor:
        if sites != 2 or tree.op != "+" or tree.children[1].op != "*":
            parser.error("--freeze-factor requires a seed d+(U*V) and two editable sites")
        d, product = tree.children
        retained = 0 if args.freeze_factor == "left" else 1
        factor, v = product.children[retained], product.children[1-retained]
        pair_paths = ((0,), (1, 1-retained))
        for new_d, w, kl in frozen_factor_neighbors(d.value, factor.value, v.value, 1 << args.k):
            print(f"Entropy bracket before cost filters: d'={new_d}, other factor={w}, context KL {kl:.6g} bits")
    if sites == 1:
        hits = [(path, p, 0.0, result, f"path {path}, visit probability {p}")
                for path, p, result in repairs(tree, args.k, budget, args.patch_leaves)]
    else:
        hits = [(hit.paths, hit.prior, hit.divergence_bits, hit.result,
                 f"paths {hit.paths}, values {hit.values}, independent-visit weight {hit.prior}, "
                 f"context KL {hit.divergence_bits:.6g} bits")
                for hit in paired_repairs(tree, args.k, budget, args.patch_leaves, pair_paths)]
    hits.sort(key=lambda hit: (hit[3].leaves, -hit[1], hit[0]))
    if hits:
        fewest = min(hit[3].leaves for hit in hits)
        scores = [math.log2(p.numerator) - math.log2(p.denominator)
                  - divergence - args.beta * (result.leaves - fewest)
                  for _, p, divergence, result, _ in hits]
        peak = max(scores)
        weights = [2 ** (score - peak) for score in scores]
        total = math.fsum(weights)
        for weight, (_, _, _, result, label) in sorted(zip(weights, hits), key=lambda x: -x[0]):
            print(f"{label}, conditional move probability {weight/total:.6g}, "
                  f"leaves {result.leaves}, formula {result}")
    if not hits:
        mode = "single-site" if sites == 1 else "two-site"
        print(f"No exact {mode} repair within these leaf and patch budgets.")
