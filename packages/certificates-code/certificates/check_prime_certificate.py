"""Verify the bounded-ratio integer-complexity certificate with Python 3."""
from math import gcd

BOUND = 2048
SCALE = 128
# In ascending prime order. Prices are integers in units of 1/128 of a leaf.
PRIME_PRICES = (
    256, 384, 566, 683, 860, 897, 1002, 1033, 1133, 1177, 1220, 1267, 1299, 1315, 1346, 1388,
    1439, 1437, 1489, 1494, 1525, 1528, 1545, 1587, 1600, 1614, 1620, 1634, 1640, 1653, 1696,
    1705, 1720, 1725, 1750, 1754, 1768, 1781, 1789, 1802, 1814, 1818, 1836, 1840, 1847, 1867,
    1871, 1890, 1897, 1900, 1906, 1915, 1918, 1932, 1940, 1948, 1956, 1959, 1966, 1971, 1974,
    1986, 2026, 2007, 2009, 2013, 2029, 2035, 2045, 2047, 2051, 2057, 2065, 2070, 2076, 2080,
    2085, 2092, 2096, 2102, 2111, 2113, 2121, 2122, 2127, 2130, 2135, 2141, 2144, 2146, 2149,
    2158, 2163, 2166, 2172, 2175, 2179, 2187, 2188, 2200, 2204, 2210, 2214, 2218, 2219, 2223,
    2229, 2232, 2236, 2237, 2240, 2244, 2246, 2247, 2254, 2260, 2261, 2263, 2266, 2269, 2276,
    2277, 2279, 2282, 2286, 2291, 2295, 2300, 2304, 2306, 2309, 2311, 2315, 2318, 2320, 2323,
    2325, 2331, 2336, 2341, 2342, 2346, 2347, 2349, 2349, 2354, 2359, 2361, 2362, 2363, 2369,
    2371, 2371, 2373, 2381, 2382, 2385, 2389, 2527, 2394, 2396, 2398, 2403, 2405, 2407, 2409,
    2412, 2414, 2554, 2419, 2422, 2422, 2426, 2426, 2428, 2432, 2432, 2436, 2436, 2438, 2444,
    2445, 2446, 2447, 2449, 2451, 2454, 2456, 2457, 2464, 2603, 2468, 2470, 2473, 2475, 2477,
    2618, 2482, 2623, 2485, 2487, 2488, 2489, 2633, 2495, 2500, 2518, 2502, 2504, 2504, 2647,
    2507, 2507, 2509, 2512, 2512, 2514, 2665, 2524, 2526, 2528, 2532, 2677, 2538, 2539, 2540,
    2541, 2542, 2544, 2545, 2546, 2656, 2573, 2552, 2553, 2554, 2698, 2555, 2556, 2559, 2562,
    2564, 2567, 2568, 2713, 2570, 2572, 2573, 2575, 2576, 2579, 2725, 2581, 2581, 2582, 2583,
    2584, 2585, 2587, 2591, 2593, 2594, 2594, 2599, 2746, 2600, 2602, 2605, 2605, 2607, 2609,
    2610, 2611, 2612, 2763, 2617, 2618, 2618, 2621, 2623, 2625, 2626, 2629, 2632, 2633, 2634,
    2783, 2635, 2635, 2637, 2640, 2641, 2642, 2645, 2645, 2648, 2649, 2653, 2654, 2655, 2656,
    2657, 2657, 2658, 2659, 2810, 2662, 2662, 2664
)


def main():
    # A smallest-prime-factor sieve, also used to extend prices to products.
    factor = list(range(BOUND + 1))
    for p in range(2, BOUND + 1):
        if factor[p] == p:
            for n in range(p * p, BOUND + 1, p):
                if factor[n] == n:
                    factor[n] = p
    primes = [p for p in range(2, BOUND + 1) if factor[p] == p]
    assert len(primes) == len(PRIME_PRICES)
    prices = dict(zip(primes, PRIME_PRICES))
    assert prices[2] == 2 * SCALE and prices[3] == 3 * SCALE
    for p, price in prices.items():
        assert 3 ** price >= p ** (3 * SCALE)
        assert 2 ** price <= p ** (2 * SCALE)
    print("Verified the logarithmic price envelope on every tabulated prime.")
    value = [0] * (BOUND + 1)
    for n in range(2, BOUND + 1):
        p = factor[n]
        value[n] = value[n // p] + prices[p]

    # Every expression for a positive multiple of a costs at least this much.
    # For a > 1, find ceil(3 log_3 a) using exact integer comparisons.
    lower = [0, 1]
    k = 1
    for a in range(2, BOUND // 2 + 1):
        while 3 ** k < a ** 3:
            k += 1
        lower.append(k)

    tested = 0
    worst = None
    for numerator in range(5, BOUND + 1):
        for increment in range(1, numerator // 2 + 1):
            if gcd(numerator, increment) != 1:
                continue
            denominator = numerator - increment
            excess = value[numerator] - value[denominator] - SCALE * lower[increment]
            case = (excess, numerator, increment)
            if worst is None or case > worst:
                worst = case
            tested += 1
    if tested != 637790 or worst != (-31, 736, 1):
        raise ValueError(f"Certificate failed: {tested} cases, worst {worst}")
    print(f"Verified {tested:,} reduced additions with numerator 5 through {BOUND}.")
    print("Largest excess is -31/128 of a leaf at 735 + 1 = 736.")
    # For reduced numerators 2, 3, 4, the only coprime pairs (a,b), a<=b,
    # are (1,1), (1,2), (1,3). Actual output >=5 forces a dilation by
    # at least 3, 2, 2 respectively, so the discarded cost is >=3, 2, 2.
    for numerator, min_cost in [(2, 3), (3, 2), (4, 2)]:
        assert value[numerator] - value[numerator - 1] - SCALE * min_cost <= -31
    print("Verified the three small reduced numerators at actual output >= 5.")


if __name__ == "__main__":
    main()
