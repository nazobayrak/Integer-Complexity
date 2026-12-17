// Exact cumulative residue tables for positive literal-one formulas.
// See README.md for the reassociation argument and reference checks.
#include <algorithm>
#include <chrono>
#include <cstdint>
#include <gmpxx.h>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

namespace {
using Integer = mpz_class;
using Values = std::vector<Integer>;
using Clock = std::chrono::steady_clock;
enum class Table { Maximum, TopTwo, Product, Roots };
enum class Op { Old, One, Sum, Product };
struct Source {
    Op op = Op::Old;
    int cost = 0; // cost of the smaller child of this witness
};

struct Entry {
    int residue;
    const Integer* value;
    Source source;
};

struct Row {
    Values best, second, sum, product;
    std::vector<Entry> fresh;  // descending numeric order, across both ranks
    std::vector<Entry> factors; // additive witnesses, eligible on the left
    std::vector<std::vector<Entry>> partners; // right operands by minimum factor cost
};

struct Counts {
    std::uint64_t adds = 0, products = 0;
};

template<Table kind>
void generate(int m, int budget) {
    constexpr bool ranked = kind == Table::TopTwo;
    constexpr bool products = kind == Table::Product || kind == Table::Roots;
    constexpr bool sums = kind == Table::Roots;
    const auto start = Clock::now();
    Counts counts;
    std::vector<Row> rows(budget + 1);
    rows[0].best.resize(m);
    if constexpr (ranked) rows[0].second.resize(m);
    if constexpr (products) rows[0].product.resize(m);
    if constexpr (sums) rows[0].sum.resize(m);
    rows[1] = rows[0];
    rows[1].best[1] = 1;
    rows[1].fresh.push_back({1, &rows[1].best[1], {Op::One}});

    Integer candidate;
    for (int t = 2; t <= budget; ++t) {
        Row& out = rows[t];
        const Row& prev = rows[t - 1];
        out.best = prev.best;
        if constexpr (ranked) out.second = prev.second;
        if constexpr (products) out.product = prev.product;
        if constexpr (sums) out.sum = prev.sum;
        std::vector<Source> first(m), second(ranked ? m : 0);

        // Each cutoff is a lower bound on all destination thresholds.
        const auto minimum = [](const Values& v) -> const Integer& {
            return *std::min_element(v.begin(), v.end());
        };
        const auto& floor = minimum(ranked ? prev.second : prev.best);
        const auto& sum_floor = sums ? minimum(prev.sum) : floor;
        const auto& product_floor = products ? minimum(prev.product) : floor;

        auto record = [&](int r, Op op, int cost) {
            if constexpr (products) {
                if (op == Op::Product && candidate > out.product[r])
                    out.product[r] = candidate;
            }
            if constexpr (sums) {
                if (op == Op::Sum && candidate > out.sum[r])
                    out.sum[r] = candidate;
            }
            if (candidate > out.best[r]) {
                if constexpr (ranked) {
                    out.second[r] = out.best[r];
                    second[r] = first[r]; // an inherited maximum stays old
                }
                out.best[r] = candidate;
                first[r] = {op, cost};
            } else if (candidate == out.best[r]) {
                if (op == Op::Product && first[r].op == Op::Sum)
                    first[r] = {op, cost};
            } else if constexpr (ranked) {
                if (candidate < out.best[r] && candidate > out.second[r]) {
                    out.second[r] = candidate;
                    second[r] = {op, cost};
                } else if (candidate == out.second[r] && op == Op::Product && second[r].op == Op::Sum) {
                    second[r] = {op, cost};
                }
            }
        };

        for (int i = 1; i <= t / 2; ++i) {
            const auto& left = rows[i].fresh;
            const auto& right = rows[t - i].fresh;
            if (left.empty() || right.empty()) continue;
            // Choose the smallest-cost component of a flattened root on the
            // left. Its stored witness need not have that same root again.
            for (const auto& a : left) {
                if (a.source.op == Op::Sum) continue;
                if (*a.value + *right.front().value <= sum_floor) break;
                for (const auto& b : right) {
                    candidate = *a.value + *b.value;
                    ++counts.adds;
                    if (candidate <= sum_floor) break;
                    record((a.residue + b.residue) % m, Op::Sum, i);
                }
            }
            // If a right product already splits off a cheaper factor,
            // that factor can be moved to the left instead.
            for (const auto& a : rows[i].factors) {
                for (const auto& b : rows[t - i].partners[i]) {
                    candidate = *a.value * *b.value;
                    ++counts.products;
                    if (candidate <= product_floor) break;
                    record((a.residue * b.residue) % m, Op::Product, i);
                }
            }
        }

        // Stored values are never mutated after this point. A change of
        // rank alone does not justify spending another leaf on an operand.
        for (int r = 0; r < m; ++r) {
            if (first[r].op != Op::Old)
                out.fresh.push_back({r, &out.best[r], first[r]});
            if constexpr (ranked) {
                if (second[r].op != Op::Old)
                    out.fresh.push_back({r, &out.second[r], second[r]});
            }
        }
        std::sort(out.fresh.begin(), out.fresh.end(), [](const Entry& a, const Entry& b) {
            return *a.value > *b.value;
        });
        const int limit = std::min(t, budget - t);
        out.partners.resize(limit + 1);
        for (const auto& entry : out.fresh) {
            if (entry.source.op == Op::Sum && t <= budget - t)
                out.factors.push_back(entry);
            const int bound = entry.source.op == Op::Sum ? limit : std::min(limit, entry.source.cost);
            for (int i = 2; i <= bound; ++i)
                if (i == t || !rows[i].factors.empty())
                    out.partners[i].push_back(entry);
        }
    }

    const auto computed = Clock::now();
    auto print = [&](Values Row::*field) {
        for (const Row& row : rows) {
            for (const auto& x : row.*field) std::cout << x << ' ';
            std::cout << '\n';
        }
    };
    if constexpr (kind == Table::Roots) {
        for (int t = 0; t <= budget; ++t)
            for (int r = 0; r < m; ++r)
                std::cout << m << ' ' << t << ' ' << r << ' ' << rows[t].best[r]
                          << ' ' << rows[t].sum[r] << ' ' << rows[t].product[r] << '\n';
    } else {
        print(&Row::best);
        if constexpr (ranked) print(&Row::second);
        if constexpr (products) print(&Row::product);
    }
    std::cout.flush();
    using Seconds = std::chrono::duration<double>;
    std::cerr << "{\"m\":" << m << ",\"t\":" << budget
              << ",\"compute\":" << Seconds(computed - start).count()
              << ",\"write\":" << Seconds(Clock::now() - computed).count()
              << ",\"adds\":" << counts.adds << ",\"products\":" << counts.products << "}\n";
}

int number(const std::string& s, int lo, int hi) {
    std::size_t used;
    const int n = std::stoi(s, &used);
    if (used != s.size() || n < lo || n > hi) throw std::invalid_argument(s);
    return n;
}
} // namespace

int main(int argc, char** argv) {
    std::ios::sync_with_stdio(false);
    try {
        if (argc < 3) throw std::invalid_argument("arguments");
        const int budget = number(argv[2], 1, 399);
        if (std::string(argv[1]) == "roots" && argc >= 4) {
            for (int i = 3; i < argc; ++i)
                generate<Table::Roots>(number(argv[i], 2, 1024), budget);
        } else {
            const int m = number(argv[1], 2, 1024);
            const std::string kind = argc == 3 ? "max" : argv[3];
            if (argc > 4) throw std::invalid_argument("arguments");
            if (kind == "max") generate<Table::Maximum>(m, budget);
            else if (kind == "top2") generate<Table::TopTwo>(m, budget);
            else if (kind == "product") generate<Table::Product>(m, budget);
            else throw std::invalid_argument(kind);
        }
        return !std::cout;
    } catch (const std::logic_error&) {
        std::cerr << "usage: envelopes M T [max|top2|product] or envelopes roots T M ...\n"
                  << "2 <= M <= 1024, 1 <= T <= 399\n";
        return 2;
    }
}
