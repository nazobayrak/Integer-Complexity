// Exhaustive separation of distribution-reduced trees by three depth masses.
// Build with g++ -std=c++17 -O3. The optional argument lowers the gate limit.
#include <algorithm>
#include <array>
#include <cstdlib>
#include <iostream>
#include <vector>

using Law = std::array<int, 3>;
constexpr int mod = 1000000007;
constexpr int half = (mod + 1) / 2;
constexpr int limit = 20;
enum Op { Product, Sum };

// A product child costs its multiplication count at a sum. A sum child
// (or leaf) costs one extra at a product, which refunds one at the end.
std::vector<Law> pool[2][limit + 2];

Law combine(Op op, const Law& a, const Law& b) {
    Law out{};
    if (op == Sum) {
        int left = 1, right = 1, prev = 1;
        for (int j = 0; j < 3; ++j) {
            left = (left + mod - a[j]) % mod;
            right = (right + mod - b[j]) % mod;
            int next = 1LL * left * right % mod;
            out[j] = (prev + mod - next) % mod;
            prev = next;
        }
    } else {
        // Convolve the two masses and one fresh geometric of ratio 1/2.
        for (int j = 0; j < 3; ++j) {
            long long v = j ? out[j-1] : 0;
            for (int i = 0; i <= j; ++i) v += 1LL * a[i] * b[j-i];
            out[j] = (v % mod) * half % mod;
        }
    }
    return out;
}

void generate(Op op, int budget, int min_cost, size_t first, const Law* acc,
              std::vector<Law>& out) {
    for (int cost = min_cost; cost <= budget; ++cost) {
        const int rest = budget - cost;
        if (rest && rest < cost) continue;
        if (!rest && !acc) continue; // no unary vertices
        const auto& choices = pool[1-op][cost];
        for (size_t i = cost == min_cost ? first : 0; i < choices.size(); ++i) {
            Law law = acc ? combine(op, *acc, choices[i]) : choices[i];
            if (rest) generate(op, rest, cost, i, &law, out);
            else out.push_back(law);
        }
    }
}

int main(int argc, char** argv) {
    int bound = argc == 2 ? std::atoi(argv[1]) : limit;
    if (bound < 1 || bound > limit) return 2;
    pool[Sum][1].push_back({1,0,0}); // leaf
    size_t total = 0;
    for (int m = 1; m <= bound; ++m) {
        auto& products = pool[Product][m];
        auto& sums = pool[Sum][m+1];
        generate(Product, m+1, 1, 0, nullptr, products);
        generate(Sum, m, 1, 0, nullptr, sums);
        std::sort(products.begin(), products.end());
        std::sort(sums.begin(), sums.end());
        total += products.size() + sums.size();
        std::cout << m << " " << products.size() << " " << sums.size()
                  << " cumulative " << total << std::endl;
        if (std::adjacent_find(products.begin(), products.end()) != products.end()
            || std::adjacent_find(sums.begin(), sums.end()) != sums.end()) {
            std::cerr << "Unresolved within one operation\n";
            return 1;
        }
        auto i = products.begin();
        for (const Law& s : sums) {
            while (i != products.end() && *i < s) ++i;
            if (i != products.end() && *i == s) {
                std::cerr << "Unresolved across operations\n";
                return 1;
            }
        }
    }
    std::cout << "All distinct\n";
}
