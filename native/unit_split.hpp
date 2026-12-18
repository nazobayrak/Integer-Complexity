#pragma once
#include <vector>

// An optimal a = 1+(a-1) lets a+b regroup to 1+((a-1)+b)
// at the same cost. The a=1 branch covers every such split.
inline bool covered_by_unit_split(const std::vector<int>& cost, int a) {
    return a > 1 && cost[a] == 1 + cost[a-1];
}
