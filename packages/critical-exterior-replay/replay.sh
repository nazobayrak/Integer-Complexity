#!/bin/sh
set -eu
cd "$(dirname "$0")"
g++ -O3 -std=c++17 root_envelope.cpp -o root_envelope
./root_envelope 2 3 4 5 6 7 8 9 10 12 15 16 18 24 27 30 32 36 48 60 64 81 96 128 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 > envelopes.txt
python3 regression.py
python3 replay_140.py
