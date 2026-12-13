"""Delete additive-only claims dominated by an unrestricted row at the same n.
Replay still checks the sums for that unrestricted row, so no circularity.
"""
import sys,json
from pathlib import Path
def compact(data):
    L={n:h for n,h,*_ in data['rows']};old=len(data['addrows']);data['addrows']=[r for r in data['addrows'] if r[1]>L.get(r[0],0)];data['stats']['redundant_addrows_removed']=old-len(data['addrows']);return data
if __name__=='__main__':
    d=compact(json.loads(Path(sys.argv[1]).read_text()));Path(sys.argv[2]).write_text(json.dumps(d,separators=(',',':'))+'\n')
