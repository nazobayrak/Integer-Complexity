"""Default R3 resumable residual search; claims remain proposals until replay."""
import os
from search_hook import main
from r3 import R3Search,R3Tables,R3Cover,R3Pivot
from r3_heavy import R3Heavy
if __name__=='__main__':
    os.environ.setdefault('IC_R3_INDEX','defect')
    main({'r3':R3Search,'r3cover':R3Cover,'r3pivot':R3Pivot,'r3heavy':R3Heavy}[os.getenv('IC_R3_MODE','r3heavy')],R3Tables)
