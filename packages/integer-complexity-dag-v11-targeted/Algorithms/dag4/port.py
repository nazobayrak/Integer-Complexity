from pathlib import Path
s=Path('../dag2/engine.py').read_text()
s=s.replace('from tables import maximum,write_tables','from tables import maximum,catalogue as core_catalogue,root3')
s=s.replace('ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))','ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT));HERE=Path(__file__).resolve().parent')
a=s.index('        write_tables(work,self.limit)');b=s.index("        if mode!='factor':",a)
s=s[:a]+'''        subprocess.run(['g++','-O3','-std=c++17',HERE/'small4.cpp','-o',work/'small'],check=True)
        self.small=subprocess.check_output([work/'small']);need(len(self.small)==S+1,'small table')
        self.core=core_catalogue(self.limit)
        self.cut=[ceil_root(3**max(0,i-6),3) for i in range(self.limit+1)]
        self.roots=[root3(3**i) for i in range(self.limit+1)]
'''+s[b:]
s=s.replace('    def width(self,n,t):','    @cache\n    def width(self,n,t):')
a=s.index("        s=subprocess.check_output(['factor'");b=s.index('    @staticmethod',a)
s=s[:a]+'''        r=n;fs=[]
        for p in (2,3,5,7,11,13,17,19,23,29,31):
            while r%p==0:fs.append(p);r//=p
        if r>1:
            self.stats['factor_processes']+=1
            s=subprocess.check_output(['factor',str(r)],text=True,timeout=12).split()
            need(s[0]==str(r)+':','factor output');fs.extend(map(int,s[1:]))
        need(prod(fs)==n and all(x>=2 for x in fs),'factor product');return tuple(sorted(fs))
'''+s[b:]
s=s.replace('self.tree=AtomTree(self.atoms,budgeted=budgeted)','self.tree=NativeTree(self.atoms,work) if budgeted and not scan else AtomTree(self.atoms,budgeted=budgeted)')
s=s[:s.index('def main():')]+ '\nfrom native import NativeTree\n'
Path('widebase.py').write_text(s)
s=Path('../dag3/bounds.py').read_text().replace('residues_ref.cpp','residues_ref4.cpp').replace("'residues.cpp'","'residues4.cpp'");Path('bounds4.py').write_text(s)
s=Path('../dag3/engine3.py').read_text().replace('from engine import Context,need,S,witness_rows','from widebase import Context,need,S,witness_rows').replace('from bounds import Residues','from bounds4 import Residues')
s=s.replace('super().__init__(k,work,mode,budgeted=True)','super().__init__(k,work,mode,scan=reference,budgeted=True)')
s=s.replace("need(21<=a.k<=127,'supported 21..127')","need(a.k>=21,'k>=21')")
s=s.replace("p.add_argument('--out',type=Path,required=True);","p.add_argument('--out',type=Path,required=True);p.add_argument('--bound',type=int);p.add_argument('--n',type=int);")
s=s.replace('h=s.prove(1<<a.k,2*a.k)','n=a.n if a.n is not None else 1<<a.k;target=a.bound if a.bound is not None else 2*a.k;need(2<=target<=2*a.k and n>=2,\'target\');h=s.prove(n,target)')
s=s.replace("'version':3,'k':a.k,'lower':h,","'version':4,'k':a.k,'n':n,'requested':target,'lower':min(h,target),")
s=s.replace("for n,b in sorted(s.addrows.items())]","for n,b in sorted(s.addrows.items()) if s.rows.get(n,(0,))[0]<b]")
s=s.replace('return 0 if h>=2*a.k else 2','return 0 if h>=target else 2')
Path('engine4.py').write_text(s)
s=Path('../dag3/replay3.py').read_text().replace('from engine3 import Ctx,need,S,ROOT','from engine4 import Ctx,need,S,ROOT').replace('from verify import lucas','from primes4 import lucas').replace('from engine import eligible','from widebase import eligible')
s=s.replace("21<=k<=127","k>=21").replace("f<=2**(k-1)","f<=data['n']//2").replace("ROOT/'dag2/linear.cpp','-o',d/'linear'","Path(__file__).with_name('linear4.cpp'),'-o',d/'linear','-lgmpxx','-lgmp'").replace('2<=n<=2**k',"2<=n<=data['n']").replace("need(low(2**k)>=2*k,'missing endpoint')","need(1<=data['lower']<=data['requested']<=2*k and low(data['n'])>=data['lower'],'missing endpoint')")
Path('replay4.py').write_text(s)
s=Path('../verify.py').read_text();s=s[s.index('def check'):s.index('def main')].replace('2**32<=p<2**150','2**32<=p');Path('primes4.py').write_text('import functools,math\n'+s)
