Correction-forest valuation certificates, 2026-12-13

Result: if there is a counterexample to C(2^a 3^b)=2a+3b with 1<=a<=77, a numerically least counterexample has b<=66. This is a height theorem, NOT a new equality proof. See the Google Drive note for the proof connecting the finite enumeration to optimal expression trees.

Completed replay commands (C++17, Boost multiprecision headers):
  g++ -O3 -std=c++17 forest_valuation_audit.cpp -o q6; ./q6
  g++ -O3 -std=c++17 -DFOREST_R=6 forest_valuation_audit.cpp -o q7; ./q7
  g++ -O3 -std=c++17 q5_sparse_core_forest_audit.cpp -o q5; ./q5
  g++ -O3 -std=c++17 q4_sparse_core_forest_audit.cpp -o q4; ./q4
  g++ -O3 -std=c++17 q3_core_prefix_bound.cpp -o q3; ./q3

The supplied forest_valuation_audit.log concatenates q6 and q7. The q3 program uses an exact sparse core catalogue and a prefix bound, not a full forest replay. A separate attempted full q3 enumeration did not finish and is NOT used. All completed results use integer arithmetic. The optional independent Python witness and constants check checks the printed maxima, not exhaustive enumeration completeness.

Expected maximum heights: q=4:64, q=5:66, q=6:37, q=7:7. The q3 prefix subcase A=d1=d2=1 with flat forest has maximum upper bound 46, from 7675 admissible universal cores; other q3 cases are bounded analytically by 61. q1 and q2 have elementary prefix bounds 3 and 34.

The numerical maximizers are relaxed templates, not known optimal expressions or mixed-power counterexamples. The existing large complexity certificate archives were not replayed.
