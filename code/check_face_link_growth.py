#!/usr/bin/env python3
"""Check the face-link growth formula against arithmetic-tree root splits."""

from functools import cache


def balanced_product(leaves, blocks):
    size, larger = divmod(leaves, blocks)
    return size ** (blocks - larger) * (size + 1) ** larger


def piece_product(leaves, blocks, marks):
    """Maximum of the witness pieces in a nontrivial unit-product-free tree."""
    if not 1 <= marks <= blocks:
        return 0
    inner_leaves = leaves - marks
    large_group = blocks - marks + 1
    minimum = blocks if blocks == marks else blocks + large_group
    if inner_leaves < minimum:
        return 0
    size, larger = divmod(inner_leaves, blocks)
    inside = min(larger, large_group)
    outside = larger - inside
    large_product = size ** (large_group - inside) * (size + 1) ** inside
    singleton_product = (size + 1) ** (marks - 1 - outside) * (size + 2) ** outside
    return (1 + large_product) * singleton_product


@cache
def allocate_pieces(leaves, blocks, marks):
    """Independent check that tries every allocation to balanced pieces."""
    if marks == 0:
        return int(leaves == blocks == 0)
    best = 0
    for inside in range(1, blocks + 1):
        minimum = 1 if inside == 1 else 2 * inside
        for width in range(minimum, leaves):
            rest = allocate_pieces(leaves - width - 1, blocks - inside, marks - 1)
            best = max(best, (1 + balanced_product(width, inside)) * rest)
    return best


def keep(row, key, value):
    row[key] = max(row.get(key, 0), value)


def tree_rows(stop):
    # State: p, marked leaves, link value, projected leaves, projected p.
    rows = [{}, {(1, 0, 1, 1, 1): 1, (1, 1, 1, 0, 0): 1}]
    additive_checks = strict_improvements = 0
    for leaves in range(2, stop + 1):
        row = {}
        for left_leaves in range(1, leaves // 2 + 1):
            for (p, s, h, l, k), a in rows[left_leaves].items():
                for (q, t, j, m, d), b in rows[leaves - left_leaves].items():
                    if a > 1 and b > 1:
                        keep(row, (p + q, s + t, h * j, l + m, k + d), a * b)
                    if s and t:
                        continue
                    gates = p + q - 1
                    value = a + b
                    if s == t == 0:
                        keep(row, (gates, 0, value, leaves, gates), value)
                        continue
                    marks, link, core_leaves, core_blocks, other = (
                        (s, h, l, k, b) if s else (t, j, m, d, a)
                    )
                    state = gates, marks, link, core_leaves, core_blocks
                    keep(row, state, value)
                    envelope = link * piece_product(
                        leaves - core_leaves, gates - core_blocks, marks
                    )
                    factor = link * 2 ** (marks - 1) - 1
                    assert value + other * factor <= envelope, (leaves, state, value, other)
                    additive_checks += 1
                    strict_improvements += factor > 0
        rows.append(row)
    return rows, additive_checks, strict_improvements


def check():
    allocations = 0
    for leaves in range(1, 25):
        for blocks in range(1, leaves + 1):
            for marks in range(1, blocks + 1):
                expected = allocate_pieces(leaves, blocks, marks)
                assert piece_product(leaves, blocks, marks) == expected, (leaves, blocks, marks)
                allocations += 1

    rows, additive_checks, strict_improvements = tree_rows(15)
    assert rows[11][(4, 2, 3, 3, 1)] == 45
    for leaves, row in enumerate(rows[2:], 2):
        expected = {}
        for core_leaves in range(leaves):
            cores = rows[core_leaves] if core_leaves else {(0, 0, 1, 0, 0): 1}
            for core_blocks, marks, link, _, _ in cores:
                if marks or (core_leaves and link == 1):
                    continue
                for blocks in range(1, leaves - core_leaves + 1):
                    for size in range(1, blocks + 1):
                        bound = piece_product(leaves - core_leaves, blocks, size)
                        if bound:
                            state = core_blocks + blocks, size, link, core_leaves, core_blocks
                            expected[state] = link * bound
        actual = {state: value for state, value in row.items() if state[1]}
        assert expected.keys() == actual.keys(), (leaves, expected.keys() ^ actual.keys())
        for state, value in actual.items():
            assert value == expected[state], (leaves, state, value, expected[state])
    profiles = sum(bool(state[1]) for row in rows[2:] for state in row)
    print(f"{allocations:,} piece allocations checked through 24 residual leaves")
    print(f"{profiles:,} marked tree profiles checked through 15 formula leaves")
    print(f"{additive_checks:,} additive transitions checked, {strict_improvements:,} with a positive gap")


if __name__ == "__main__":
    check()
