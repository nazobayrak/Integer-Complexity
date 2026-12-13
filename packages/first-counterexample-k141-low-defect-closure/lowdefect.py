from lattice import *
@lru_cache(None)
def candidates(n):
 z=0;core=n
 while core%3==0:core//=3;z+=1
 out=[]
 for r,c in cores.items():
  if core%r:continue
  for j in range(z+1):
   x=r*3**j
   if 1<x<n:out.append(x)
 return sorted(set(out))

def prove(n,goal):
 h=goal-1
 if lower(n)>=goal:return True,{'base':lower(n)}
 if addlow(n)<goal:return False,{'reason':'additive','bound':addlow(n)}
 if h>=6 and 3**(h-6)>=n**3:return False,{'reason':'defect cap'}
 # At least one product child has defect <3. Include every divisible catalogue core and every ternary padding.
 cand=candidates(n);bad=[(x,n//x,lower(x),lower(n//x)) for x in cand if lower(x)+lower(n//x)<goal]
 return not bad,{'candidates':len(cand),'bad':bad}
if __name__=='__main__':
 q=(N-1)//7;n=q-1
 for h in (266,267,268):print(n,h,prove(n,h),flush=True)

# Recursive product closure with catalogue divisibility inherited from parent.
# The entire factor set of any child divisor is a subset of its parent's list.
def closure(n,goal,divs,done,active,log):
 if lower(n)>=goal:return True
 if done.get(n,0)>=goal:return True
 if addlow(n)<goal:log.append([n,goal,'additive-open',addlow(n)]);return False
 h=goal-1
 if h>=6 and 3**(h-6)>=n**3:log.append([n,goal,'defect-cap']);return False
 if (n,goal) in active:return False
 active.add((n,goal)); pairs=set()
 for x in divs:
  if not 1<x<n or n%x:continue
  y=n//x; pairs.add(tuple(sorted((x,y))))
 for x,y in sorted(pairs):
  a,b=lower(x),lower(y)
  if a+b>=goal:continue
  if closure(y,goal-a,divs,done,active,log) or closure(x,goal-b,divs,done,active,log):continue
  log.append([n,goal,'product-open',x,y,a,b]);active.remove((n,goal));return False
 active.remove((n,goal));done[n]=max(done.get(n,0),goal);log.append([n,goal,'proved',len(pairs)]);return True
