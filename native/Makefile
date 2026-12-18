CXX ?= g++
CXXFLAGS ?= -O3 -std=c++17
LDLIBS = -lgmpxx -lgmp
D = ../packages/dag-v30-residual-closure/discovery
BIN = bin
all: $(BIN)/refine $(BIN)/envelopes $(BIN)/target $(BIN)/screen $(BIN)/engine $(BIN)/catalogue $(BIN)/replay $(BIN)/frontier
$(BIN):
	mkdir -p $@
$(BIN)/screen: screen.cpp charges.inc unit_split.hpp | $(BIN)
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< $(LDLIBS) -o $@
$(BIN)/catalogue: $(D)/catalog27.cpp | $(BIN)
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< $(LDLIBS) -o $@
$(BIN)/engine: $(D)/opt29/engine.cpp $(wildcard $(D)/opt29/*.hpp) bounds.hpp proposals.hpp charges.inc unit_split.hpp | $(BIN)
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) -DDYADIC_NATIVE -fopenmp $< $(LDLIBS) -o $@
$(BIN)/replay: replay.cpp $(wildcard $(D)/opt29/*.hpp) bounds.hpp proposals.hpp charges.inc unit_split.hpp | $(BIN)
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) -DDYADIC_NATIVE -fopenmp $< $(LDLIBS) -o $@
$(BIN)/frontier: frontier.cpp | $(BIN)
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< $(LDLIBS) -o $@
$(BIN)/target: target.cpp | $(BIN)
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< $(LDLIBS) -o $@
$(BIN)/envelopes: ../dyadic-certificates/IC-residue-delta-and-multiplication-fibers/envelopes.cpp | $(BIN)
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< $(LDLIBS) -o $@
$(BIN)/bounds_test: bounds_test.cpp refinement.hpp proposals.hpp $(D)/opt29/factors.hpp $(D)/opt29/common.hpp bounds.hpp charges.inc unit_split.hpp | $(BIN)
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) -fopenmp $< $(LDLIBS) -o $@
.PHONY: all test
test: all $(BIN)/bounds_test
	python3 test_native.py
$(BIN)/refine: refine.cpp refinement.hpp proposals.hpp $(D)/opt29/factors.hpp $(D)/opt29/common.hpp bounds.hpp charges.inc unit_split.hpp | $(BIN)
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) -fopenmp $< $(LDLIBS) -o $@
$(BIN)/laptop: laptop.cpp unit_split.hpp | $(BIN)
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< $(LDLIBS) -o $@
