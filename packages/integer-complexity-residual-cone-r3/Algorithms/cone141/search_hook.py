"""Bounded demand search. Discovery results are proposals until replay.py passes."""
import argparse,subprocess, time,json,math
from collections import Counter
from functools import cache
from pathlib import Path
from cone import Tables,cone,divisors,Q,K
from atoms import Atoms,cover
from bisect import bisect_right

class Search:
    def __init__(self,T,seeds,factor_timeout=.10,seconds=20,max_states=3000):
        self.T=T;self.stats=Counter();self.fs={};self.failed_factor=set();self.failed_cofactor=set();self.prime_pool=set();self.seeds={};self.rows={};self.methods={};self.addrows={};self.atom=None;self.fails={};self.deadline=time.monotonic()+seconds;self.ft=factor_timeout;self.limit=max_states
        for r,fs in seeds:
            self.prime_pool.update(fs)
            for n,h,*_ in r['labels']:
                self.seeds[n]=max(h,self.seeds.get(n,0));v=n;f=[]
                for p in sorted(set(fs)):
                    while v%p==0:f.append(p);v//=p
                if v!=1:raise ValueError('cone mismatch')
                self.fs[n]=f
    def low(self,n):return max(self.T.low(n),self.seeds.get(n,0),self.rows.get(n,0))
    def factor(self,n,long=False):
        if n in self.fs:self.stats['factor_cache']+=1;return self.fs[n]
        if n in self.failed_factor and not long:return None
        r=n;f=[]
        for p in sorted(self.prime_pool):
            while r%p==0:f.append(p);r//=p
            if r==1:break
        if r!=1:
            if r in self.failed_cofactor and not long:return None
            if time.monotonic()>=self.deadline:return None
            self.stats['factor_calls']+=1
            try:
                raw=subprocess.check_output(['factor',str(r)],text=True,timeout=(max(3,self.ft) if long else self.ft)).split();tail=list(map(int,raw[1:]));
                if raw[0]!=f'{r}:' or not tail or min(tail)<2 or math.prod(tail)!=r:raise ValueError('bad factor proposal')
                f+=tail;self.prime_pool.update(tail)
            except (subprocess.TimeoutExpired,subprocess.CalledProcessError,ValueError):self.stats['factor_unknown']+=1;print('factor UNKNOWN',n,'cofactor',r,flush=True);self.failed_factor.add(n);self.failed_cofactor.add(r);return None
        self.fs[n]=f;return f
    def factor_goal(self,n,h):
        return self.factor(n,long=not cover(n,h-1))
    def prove(self,n,h):
        self.stats['calls']+=1
        if self.low(n)>=h:return True
        if n<len(self.T.C):return False
        if self.fails.get(n,K+2)<=h:return False
        if time.monotonic()>=self.deadline or self.stats['expanded']>=self.limit:return False
        self.stats['expanded']+=1
        # Additive branch is cheap to enumerate and does not require factoring.
        sums=self.T.sums(n,h,self.low)
        if sums is None:return False
        # Factor before recursing so a missing complete product cover cannot waste additive work.
        fs=self.factor_goal(n,h)
        large=fs is not None and math.prod(e+1 for e in Counter(fs).values())>4096
        heavy=large and not cover(n,h-1) and (h-1<=9 or 3**(h-1-9)<=n**3)
        if large:self.stats['divisor_cap']+=1
        if fs is None or (large and cover(n,h-1)) or heavy:
            if not cover(n,h-1) and not heavy:self.fails[n]=min(self.fails.get(n,K+2),h);return False
            if self.atom is None:self.atom=Atoms()
            self.stats['atom_queries']+=1
            for f,c in self.atom.hits(n,h-1,heavy):
                self.stats['atom_checks']+=1
                if not self.prove(n//f,h-c):self.fails[n]=min(self.fails.get(n,K+2),h);return False
            method='atom'
            if heavy:
                ds=divisors(fs)
                if len(ds)>250000:return False
                for a in ds[1:]:
                    if a*a>n:break
                    b=n//a
                    self.stats['heavy_checks']+=1
                    def weight(x):
                        floor=bisect_right(self.T.p3,x**3)-1+4
                        if x<len(self.T.C) and self.T.C[x]<floor:return K+1
                        return max(floor,self.T.low(x,1),self.low(x))
                    la,lb=weight(a),weight(b)
                    if la+lb>=h:continue
                    # A heavy atom in an optimal flattened product has an additive root.
                    # Strengthen its additive-root bound using already known unrestricted child bounds.
                    def addbound(x,base,goal):
                        while base<goal:
                            ss=self.T.sums(x,base+1,self.low)
                            if ss is None or ss:break
                            base+=1
                        if base>max(self.T.low(x,1),self.low(x),bisect_right(self.T.p3,x**3)-1+4):
                            self.addrows[x]=max(self.addrows.get(x,0),base)
                        return base
                    la=addbound(a,la,h-lb);lb=addbound(b,lb,h-la)
                    if la+lb<h:
                        self.stats['heavy_unresolved']+=1;print('open heavy',n,h,a,b,la,lb,flush=True);return False
                method='heavy'
        else:
            ds=divisors(fs)
            if len(ds)>250000:return False
            pairs=[(a,n//a) for a in ds[1:] if a*a<=n and self.low(a)+self.low(n//a)<h]
            pairs.sort(key=lambda ab:(self.low(ab[0])+self.low(ab[1]),ab[1]))
            for a,b in pairs:
                self.stats['product_checks']+=1
                if self.low(a)+self.low(b)>=h:continue
                la,lb=self.low(a),self.low(b);gap=h-la-lb
                opts=sorted(range(gap+1),key=lambda i:(min(i,gap-i),-i if a<=b else i))
                ok=False
                for i in opts:
                    if self.prove(a,la+i) and self.prove(b,h-la-i):ok=True;break
                    if self.low(a)+self.low(b)>=h:ok=True;break
                if not ok:self.fails[n]=min(self.fails.get(n,K+2),h);self.stats['product_unresolved']+=1;print('open product',n,h,a,b,self.low(a),self.low(b),flush=True);return False
            method='factor'
        for a,b,_ in sorted(sums,key=lambda x:(x[2],x[0])):
            self.stats['sum_checks']+=1
            if not self.prove(b,h-self.T.C[a]):self.fails[n]=min(self.fails.get(n,K+2),h);self.stats['sum_unresolved']+=1;print('open sum',n,h,a,b,self.T.C[a],self.low(b),flush=True);return False
        self.rows[n]=max(h,self.rows.get(n,0));self.methods[n]=method;self.stats['proved_rows']+=1;return True

def main(search_class=Search,tables_class=Tables):
    p=argparse.ArgumentParser();p.add_argument('--seconds',type=float,default=20);p.add_argument('--factor-timeout',type=float,default=.1);p.add_argument('--states',type=int,default=3000);p.add_argument('--resume');p.add_argument('--out',default='search-new.json');args=p.parse_args()
    T=tables_class();seed=[]
    for n,fs in json.load(open('factors.json')).items():n=int(n);seed.append((cone(T,n,fs,274 if n==Q-1 else 273),fs))
    s=search_class(T,seed,args.factor_timeout,args.seconds,args.states)
    if args.resume:
        old=json.load(open(args.resume))
        for n,h,m,fs in old['rows']:
            s.rows[n]=h;s.methods[n]=m
            if fs:s.fs[n]=fs;s.prime_pool.update(fs)
        s.addrows.update(old.get('addrows',[]))
    start=time.monotonic();targets=[]
    # Start with the smaller divisor lattice. Raise one leaf at a time.
    for n,goal in [(Q-2,273),(Q-1,274)]:
        for h in range(s.low(n)+1,goal+1):
            ok=s.prove(n,h);targets.append([n,h,ok]);print('target',n,h,ok,'stats',dict(s.stats),'seconds',time.monotonic()-start,flush=True)
            if not ok:break
    if hasattr(s,'close'):s.close()
    elif s.atom is not None and hasattr(s.atom,'close'):s.atom.close()
    Path(args.out).write_text(json.dumps({'targets':targets,'rows':[[n,h,s.methods[n],s.fs.get(n,[]) if s.methods[n] in ('factor','heavy','pivot') else []] for n,h in sorted(s.rows.items())],'stats':dict(s.stats),'addrows':sorted(s.addrows.items())},indent=2));print('rows',len(s.rows),'elapsed',time.monotonic()-start,flush=True)
if __name__=='__main__':main()
