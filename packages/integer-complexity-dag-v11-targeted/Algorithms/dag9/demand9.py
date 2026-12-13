"""Greedy archive closure, each selected row expanded at most once.
Proposals only; replay9.py must accept the emitted slice before use.
"""
from slice9 import *
import heapq
class Planner:
    def __init__(self,base,rows):self.base=base;self.rows=rows;self.count=Counter();self.selected={};self.todo=[];self.failed=None
    def lb(self,n):return max(self.base.lb(n),self.selected.get(n,0))
    def propose(self,n,h):
        if self.lb(n)>=h:return True
        v=self.rows.get(n,(0,()))[0]
        if v<h:return False
        if n not in self.selected:heapq.heappush(self.todo,-n)
        self.selected[n]=h;return True
    def expand(self,n,h,fs,kind=0):
        for a,b in pairs(n,h,fs,kind):
            self.count['pairs']+=1
            if self.count['pairs']>8_000_000:raise ValueError('pair cap')
            x,y=self.lb(a),self.lb(b)
            if x+y>=h:continue
            u=max(x,self.rows.get(a,(0,()))[0]);v=max(y,self.rows.get(b,(0,()))[0])
            if u+v<h:raise ValueError(f'uncovered {n} {h} via {a} {b} bounds {u} {v}')
            if v+x>=h and (u+y<h or b<a):self.propose(b,h-x)
            elif u+y>=h:self.propose(a,h-y)
            else:self.propose(a,u);self.propose(b,h-u)
        self.count['expanded']+=1
    def run(self,n,h,kind):
        try:
            self.expand(n,h,self.rows.get(n,(0,()))[1],kind)
            while self.todo:
                a=-heapq.heappop(self.todo);self.expand(a,self.selected[a],self.rows[a][1]);
            return True
        except ValueError as ex:self.failed=str(ex);return False

def main():
    start=time.monotonic();base=Base();print('base setup',time.monotonic()-start,flush=True);rows,info=load(sys.argv[1:]);n=(1<<135)-1;q=n//7
    for x,h,kind in [(q,261,1),(n,267,2)]:
        p=Planner(base,rows);t=time.monotonic();ok=p.run(x,h,kind);print('TARGET',x,h,kind,ok,'secs',time.monotonic()-t,'selected',len(p.selected),'counts',dict(p.count),'failure',p.failed,flush=True)
        if ok:
            out=dict(archives=info,anchor_through=134,targets=[[x,h,kind,list(rows.get(x,(0,()))[1]) if kind==2 else []]],rows=[[a,b,list(rows[a][1])] for a,b in sorted(p.selected.items())]);Path(f'demand9-{x}-{h}.json').write_text(json.dumps(out,separators=(',',':')))
if __name__=='__main__':main()
