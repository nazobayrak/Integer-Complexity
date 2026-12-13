from boundary_lift import boundary
import subprocess,json,time
roots=[(219521520486861427738526262014103495,230),(73173840162287142579508754004701164,226),(219521520486861427738526262014103494,229)]
scans=[]
for n,t in roots:
 assert 3**max(0,4*t-34)<=n**12
 st=time.monotonic();r=subprocess.run(['./scan_lift',str(n),str(t),'lift-reps.bin'],stdin=open('cut.txt'),capture_output=True,text=True,check=True)
 bs=[(f,u,a,j) for u in range(2,t-1) for f,a,j in boundary(u) if 1<f<n and n%f==0]
 hits=[list(map(int,l.split())) for l in r.stdout.splitlines()];scans.append({'n':n,'t':t,'hits':hits,'boundary':bs});print(n,t,r.stderr.strip(),'boundary',len(bs),'seconds',round(time.monotonic()-st,3),flush=True)
json.dump(scans,open('multi-hits.json','w'),indent=2)
