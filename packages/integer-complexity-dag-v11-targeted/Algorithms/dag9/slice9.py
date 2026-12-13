"""Demand-directed archive slicing; archived claims are proposals only."""
import sys, math, time, zipfile, json, tempfile, subprocess, hashlib
from pathlib import Path
from collections import Counter
from functools import cache
from bisect import bisect_left
from itertools import product
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from tables import catalogue,maximum,root3
K=280;S=2_000_000;M=[maximum(i) for i in range(K+1)];roots=[root3(3**i) for i in range(K+1)]
def pairs(n,h,fs,kind=0):
    if kind!=2:
        w=0
        for i in range(1,h-1):
            if M[h-1-i]<(n+1)//2:break
            if M[i]+M[h-1-i]>=n:w=M[i]
        w=min(w,n//2)
        if w>S:raise ValueError('width cap')
        for a in range(1,w+1):yield a,n-a
    if kind!=1:
        if not fs:raise ValueError('missing factors')
        for a in sorted(math.prod(x) for x in product(*(tuple(p**j for j in range(e+1)) for p,e in Counter(fs).items()))):
            if a>n//a:break
            if a>1:yield a,n//a
class Base:
    def __init__(self):
        with tempfile.TemporaryDirectory() as tmp:
            e=Path(tmp)/'small';subprocess.run(['g++','-O3',str(ROOT/'dag5/small4.cpp'),'-o',str(e)],check=True);self.C=subprocess.check_output([e])
        self.core=catalogue(K)
    @cache
    def lb(self,n):
        if n<=S:return self.C[n]
        if n&(n-1)==0 and n.bit_length()-1<=134:return 2*(n.bit_length()-1)
        g=bisect_left(M,n);c=min(K,bisect_left(roots,n)+3);z=0
        while n%3==0:n//=3;z+=3
        if n==1:return max(g,z)
        return max(g,min(c,z+self.core.get(n,K+1)))
class Search:
    def __init__(self,base,rows):self.base=base;self.rows=rows;self.done={};self.failed={};self.stats=Counter();self.stop=0
    def cheap(self,n):return max(self.base.lb(n),self.done.get(n,0))
    def proposed(self,n):return max(self.cheap(n),self.rows.get(n,(0,()))[0])
    def prove(self,n,h,kind=0):
        self.stats['calls']+=1
        if h<=self.cheap(n):return True
        if kind==0 and self.failed.get(n,10**9)<=h:return False
        if self.stats['expanded']>=self.stop:return False
        fs=self.rows.get(n,(0,()))[1]
        if kind!=1 and not fs:self.stats['missing_factors']+=1;return False
        self.stats['expanded']+=1
        try:ps=list(pairs(n,h,fs,kind))
        except ValueError:return False
        ps.sort(key=lambda ab:self.proposed(ab[0])+self.proposed(ab[1])-h)
        for a,b in ps:
            la,lb=self.cheap(a),self.cheap(b)
            if la+lb>=h:continue
            self.stats['pair_demands']+=1;ua,ub=self.proposed(a),self.proposed(b)
            options=[]
            for i in range(la,h-lb+1):
                j=h-i
                if i>ua+1 or j>ub+1 or (i>la and a not in self.rows) or (j>lb and b not in self.rows):continue
                options.append((max(0,i-ua)+max(0,j-ub),int(i>la)+int(j>lb),max(i-la,j-lb),i,j))
            if not any(self.prove(a,i) and self.prove(b,j) for _,__,___,i,j in sorted(options)):
                self.stats['open_pairs']+=1
                if kind==0:self.failed[n]=min(h,self.failed.get(n,10**9))
                else:print('open outer pair',n,h,a,b,la,lb,ua,ub,flush=True)
                return False
        if kind==0:self.done[n]=max(h,self.done.get(n,0))
        return True

def load(paths):
    rows={};info=[]
    for path in paths:
        start=time.monotonic();z=zipfile.ZipFile(path);cnt=0
        for fn in ('new.txt','new-roots.txt'):
            for line in z.open(fn):
                n,h,*fs=map(int,line.split());cnt+=1
                if n>S and h>rows.get(n,(0,()))[0]:rows[n]=(h,tuple(fs))
        with open(path,'rb') as f:digest=hashlib.file_digest(f,'sha256').hexdigest()
        info.append(dict(name=Path(path).name,sha256=digest,rows=cnt));print('loaded',Path(path).name,cnt,'unique',len(rows),'seconds',time.monotonic()-start,flush=True)
    return rows,info

def main():
    start=time.monotonic();base=Base();print('base setup',time.monotonic()-start,flush=True);rows,info=load(sys.argv[1:]);q=((1<<135)-1)//7;n=(1<<135)-1;s=Search(base,rows);targets=[]
    for x,h,kind in [(q,261,1),(q,262,1),(q,263,1),(n,267,2),(n,268,2),(n,269,2),((1<<138)-9,270,2)]:
        s.failed.clear();s.stop=s.stats['expanded']+120000;t=time.monotonic();ok=s.prove(x,h,kind);print('TARGET',x,h,kind,ok,'seconds',time.monotonic()-t,'stats',dict(s.stats),'retained',len(s.done),flush=True)
        if ok:targets.append([x,h,kind,list(rows[x][1]) if kind==2 else []])
        data=dict(archives=info,anchor_through=134,targets=targets,rows=[[a,b,list(rows[a][1])] for a,b in sorted(s.done.items())]);Path('slice9.json').write_text(json.dumps(data,separators=(',',':')))
    print('total seconds',time.monotonic()-start,flush=True)
if __name__=='__main__':main()
