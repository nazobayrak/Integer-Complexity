import json,math,subprocess,time,argparse
from bisect import bisect_left
from collections import Counter
from hybrid_fast import Solver
class FactorSolver(Solver):
    def certified_factors(self,n):
        if n in self.factor_cache:return self.factor_cache[n]
        self.factor_stats[0]+=1
        try:
            lhs,rhs=subprocess.check_output(['factor',str(n)],text=True,timeout=2).split(':')
            assert int(lhs)==n
            fs=[int(p) for p in rhs.split()]
            if math.prod(fs)!=n or not all(self.prove_prime(p) for p in set(fs)):raise ValueError('prime certificate missing')
        except (subprocess.TimeoutExpired,subprocess.CalledProcessError,ValueError,AssertionError):
            self.factor_stats[1]+=1;self.factor_cache[n]=None; print('UNFACTORED',n,flush=True);return None
        self.factor_stats[2]+=1
        ds=[1]
        for p,e in Counter(fs).items():ds=[d*p**j for d in ds for j in range(e+1)]
        self.factor_cache[n]=sorted(d for d in ds if 1<d<=n//d)
        self.factorizations[str(n)]=fs
        return self.factor_cache[n]
class HeavySolver(FactorSolver):
    def high_defect(self,n,t):
        if 3**(4*t-39)>n**12 or len(self.high_seen)>=1000:return None
        self.high_seen.add(n)
        r=self.add(n,t)
        if r is True:return True
        unknown=r is None
        ds=self.certified_factors(n)
        if ds is None:return None
        for a in ds:
            for f in (a,n//a):
                c=3 if f==3 else self.price.get(f)
                if c is None or c>t-2:continue
                self.heavy_stats[0]+=1
                r=self.possible(n//f,t-c)
                if r is True:return True
                unknown|=r is None
        for a in ds:
            b=n//a
            def lower(f):
                lo=max(bisect_left(self.M,f),self.no.get(f,0)+1)
                while 3**max(0,4*lo-13)<=f**12:lo+=1
                return lo
            la,lb=lower(a),lower(b)
            if a<len(self.C) and self.C[a]<la:continue
            if b<len(self.C) and self.C[b]<lb:continue
            if a<len(self.C):la=self.C[a]
            if b<len(self.C):lb=self.C[b]
            hi=min(t-lb,self.C[a]) if a<len(self.C) else t-lb
            for i in range(la,hi+1):
                self.heavy_stats[1]+=1
                ra=(self.C[a]<=i) if a<len(self.C) else self.add(a,i)
                if ra is False:continue
                rb=(self.C[b]<=t-i) if b<len(self.C) else self.add(b,t-i)
                if rb is False:continue
                if ra is True and rb is True:return True
                unknown=True
        self.factor_stats[4]+=1
        return None if unknown else False

def main():
    p=argparse.ArgumentParser();p.add_argument('--mode',choices=['factor','heavy'],default='heavy');p.add_argument('--all',action='store_true');p.add_argument('--output',required=True);args=p.parse_args()
    start=time.monotonic();s=(HeavySolver if args.mode=='heavy' else FactorSolver)(243,128,'small-costs.bin');s.factorizations={};s.heavy_stats=[0,0]
    rows=json.load(open('targets.json')); results=[]
    for a,c,n,goal in rows:
        if not args.all and a not in (138481,11023,23311,8401,4417,19561,58807):continue
        assert a*n==2**135-1 and c+goal==269
        u=s.C[a-1]+1; width=max([0]+[min(s.M[i],a//2) for i in range(1,(u-1)//2+1) if s.M[i]+s.M[u-1-i]>=a]);assert min([u]+[s.C[i]+s.C[a-i] for i in range(1,width+1)])==c
        r=s.add(n,goal-1);best=goal if r is False else None
        if r is None:
            for g in range(goal-1,goal-5,-1):
                if s.add(n,g-1) is False:best=g;break
        results.append(dict(a=a,c=c,n=n,goal=goal,status=r,bound=best));print(results[-1], 'stats',s.counts,s.factor_stats,s.heavy_stats,flush=True)
        json.dump(dict(results=results,factorizations=s.factorizations,primes=s.factor_proofs),open(args.output,'w'),indent=2)
    print('elapsed',time.monotonic()-start,flush=True)
if __name__=='__main__':main()
