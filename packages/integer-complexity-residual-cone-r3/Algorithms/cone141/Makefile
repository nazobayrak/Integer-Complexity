CXX ?= g++
CXXFLAGS ?= -O3 -std=c++17
LDLIBS = -lgmpxx -lgmp
PYTHON ?= python3
.PHONY: all prepare verify reference test bench clean
all: atomscan atomscan-strata atomscan-defect legacy_linear6
atomscan: atomscan.cpp
	$(CXX) $(CXXFLAGS) $< $(LDLIBS) -o $@
atomscan-strata: atomscan-strata.cpp
	$(CXX) $(CXXFLAGS) $< $(LDLIBS) -o $@
atomscan-defect: atomscan-defect.cpp
	$(CXX) $(CXXFLAGS) $< $(LDLIBS) -o $@
legacy_linear6: legacy_linear6.cpp
	$(CXX) $(CXXFLAGS) $< $(LDLIBS) -o $@
prepare: all
	$(PYTHON) prepare.py
verify: all
	IC_SCANNER=defect $(PYTHON) replay_opt.py slice.json slice.lucas
reference:
	$(PYTHON) replay.py slice.json slice.lucas
test: all
	$(PYTHON) test_defect.py
	$(PYTHON) test_regression.py
bench: all
	@for k in 24 40 60 80 96 100; do for v in cone fast; do $(PYTHON) bench_power.py $$v $$k 101 --replay legacy || exit 1; done; done
clean:
	rm -f atomscan atomscan-strata atomscan-defect legacy_linear6 small residues

.PHONY: r3 prepare-r3 verify-r3 test-r3
r3: atomscan-smooth factor-r3
atomscan-smooth: atomscan-smooth.cpp
	$(CXX) $(CXXFLAGS) $< $(LDLIBS) -o $@
atomscan-smooth-common: atomscan-smooth.cpp
	$(CXX) $(CXXFLAGS) -DCOMMON_SIEVE $< $(LDLIBS) -o $@
factor-r3: factor-r3.cpp
	$(CXX) $(CXXFLAGS) $< $(LDLIBS) -o $@
prepare-r3: all r3
	$(PYTHON) prepare.py
	$(PYTHON) r3.py
verify-r3: r3
	$(PYTHON) replay_r3.py slice.json slice.lucas
test-r3: all r3
	$(PYTHON) test_r3.py
	$(PYTHON) test_quotient_bounds.py
	$(PYTHON) test_replay_bounds.py
	$(PYTHON) test_digits.py
