from pathlib import Path
import json,subprocess,sys
import height,mixed
root=Path(__file__).resolve().parent
if __name__=='__main__':
    data=json.loads((root/'examples/mixed45.json').read_text())
    if data['height']!=[list(r) for r in height.rows(45)]:raise ValueError('height mismatch')
    rows=[]
    mixed.verify(45,9,4,rows)
    if data['queries']!=rows:raise ValueError('coverage mismatch')
    print('Mixed height and all root queries match.',flush=True)
    subprocess.run([sys.executable,'verify.py','60','examples/k60.txt','examples/k60.lucas'],cwd=root,check=True)
