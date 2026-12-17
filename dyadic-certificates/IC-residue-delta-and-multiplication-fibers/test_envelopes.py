"""Run from any directory. All binaries and generated data stay temporary."""
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
import unittest

import screen

HERE = Path(__file__).resolve().parent
DYADIC = HERE.parent


class EnvelopeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        work = tempfile.TemporaryDirectory()
        cls.addClassCleanup(work.cleanup)
        cls.binary = Path(work.name) / 'envelopes'
        subprocess.run(['g++', '-std=c++17', '-O3', '-Wall', '-Wextra',
                        HERE / 'envelopes.cpp', '-lgmpxx', '-lgmp',
                        '-o', cls.binary], check=True)

    def generate(self, *args):
        return subprocess.run([self.binary, *map(str, args)], check=True,
                              capture_output=True).stdout

    def test_full_sets(self):
        # No rank truncation, associativity or budget pruning in this oracle.
        horizon = 19
        values, sums, products = [set(), {1}], [set(), set()], [set(), set()]
        for t in range(2, horizon+1):
            add, mul = sums[-1].copy(), products[-1].copy()
            for i in range(1, t):
                for a in values[i]:
                    for b in values[t-i]:
                        add.add(a+b)
                        if min(a, b) > 1:
                            mul.add(a*b)
            sums.append(add)
            products.append(mul)
            values.append({1} | add | mul)
        self.assertEqual(len(values[-1]), 556)
        for m in (2, 3, 5, 7, 12, 16, 27, 31, 64):
            def rank(row, r, pos=0):
                return sorted([x for x in row if x % m == r] + [0, 0], reverse=True)[pos]
            best, second, prod, roots = [], [], [], []
            for t in range(horizon+1):
                for r in range(m):
                    best.append(rank(values[t], r))
                    second.append(rank(values[t], r, 1))
                    prod.append(rank(products[t], r))
                    roots.extend([m, t, r, best[-1], rank(sums[t], r), prod[-1]])
            for args, expected in [((m, horizon), best),
                                   ((m, horizon, 'top2'), best + second),
                                   ((m, horizon, 'product'), best + prod),
                                   (('roots', horizon, m), roots)]:
                self.assertEqual(list(map(int, self.generate(*args).split())), expected, args)

    def test_boundaries(self):
        self.assertEqual(self.generate('roots', 1, 2, 3),
                         self.generate('roots', 1, 2) + self.generate('roots', 1, 3))
        for args in [('1', '2'), ('1025', '1'), ('3', '0'), ('2', '400'),
                     ('roots', '4'), ('3', '4', 'bad')]:
            self.assertEqual(subprocess.run([self.binary, *args], capture_output=True).returncode, 2)

    def test_pinned_tables(self):
        packet = DYADIC / 'IC-141-factor21-minus1-two-more-tail-closures'
        for line in (packet / 'tables.sha256').read_text().splitlines():
            digest, name = line.split()
            self.assertEqual(hashlib.sha256(self.generate(name[1:], 258)).hexdigest(), digest)
        stress = (HERE / 'stress.log').read_text().split()[0]
        self.assertEqual(hashlib.sha256(self.generate(729, 399)).hexdigest(), stress)
        self.assertEqual(hashlib.sha256(self.generate(243, 399, 'top2')).hexdigest(),
                         '36fcfd5c0f578cf960f8a44d1386458d794b323dab978e210e41dbeda8df60ed')

    def test_width_and_costs(self):
        from digit_bounds import costs
        maxima = [0, 1]
        for i in range(2, 512):
            maxima.append(i if i < 5 else 3*maxima[i-3])
        self.assertEqual(screen.small_costs(3500, maxima), costs(3500))
        self.assertEqual(screen.width(1 << 256, 511, maxima), 13122)
        result = screen.screen(201, 256, self.binary, [])
        self.assertEqual(result['stages'], {'growth': 129913, 'digits': 26865})
        self.assertEqual(len(result['survivors'][256]), 1065)

    def test_campaign(self):
        # Exercise existing JS checkers against regenerated inputs.
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp)
            for kind, prefix, moduli in [
                ('max', 'm', [49, 64, 81, 121, 125, 128, 169, 243, 512, 729]),
                ('top2', 't', [128, 243]),
                ('product', 'p', [27, 81, 128, 243, 512]),
            ]:
                for m in moduli:
                    (out / f'{prefix}{m}.txt').write_bytes(self.generate(m, 399, kind))

            def node(script):
                return subprocess.run(['node', DYADIC / script], cwd=tmp,
                                      stdout=subprocess.PIPE, check=True).stdout

            node('IC-K200-fast-envelope/root-screen-large.js')
            ranks = node('IC-K200-rank-two/verify-direct.js')
            self.assertEqual(ranks, (DYADIC / 'IC-K200-rank-two/results.json').read_bytes())
            (out / 'rank-two-results.json').write_bytes(ranks)
            folder = 'IC-K200-dominant-product'
            for script, report in [('replay.js', 'results.json'),
                                   ('catalogue-two.js', 'catalogue-two-results.json')]:
                self.assertEqual(node(f'{folder}/{script}'), (DYADIC / folder / report).read_bytes())

            matrix = json.loads((out / 'root-matrix-large.json').read_text())
            old = {(row['k'], a) for row in matrix['items'] for a in row['large']}
            for k, _, cuts in json.loads(ranks)['rows']:
                old.difference_update((k, a) for a, *_ in cuts)
            for row in json.loads((DYADIC / folder / 'catalogue-two-results.json').read_text())['fit']:
                if not row['construction']:
                    old.remove((row['k'], row['a']))
            self.assertEqual(len(old), 8116)
            result = screen.screen(141, 200, self.binary, [])
            new = {(k, a) for k, group in result['survivors'].items() for a in group}
            self.assertTrue(new < old)
            self.assertEqual(result['stages'], {'growth': 19112, 'digits': 4389})
            self.assertEqual(len(result['survivors'][200]), 156)


if __name__ == '__main__':
    unittest.main()
