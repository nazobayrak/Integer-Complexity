CXX ?= g++
CXXFLAGS ?= -O3 -std=c++17
LDLIBS ?= -lgmpxx -lgmp
all: engine28 test_maxroots
engine28: engine.cpp common.hpp factors.hpp native_forest.hpp ancestor26.hpp direct27.hpp maxroots28.hpp interval29.hpp
	$(CXX) $(CXXFLAGS) -fopenmp engine.cpp $(LDLIBS) -o $@
test_maxroots: test_maxroots.cpp common.hpp maxroots28.hpp
	$(CXX) $(CXXFLAGS) -fopenmp test_maxroots.cpp $(LDLIBS) -o $@
test_interval: test_interval.cpp interval29.hpp
	$(CXX) $(CXXFLAGS) test_interval.cpp -o $@
