import json,sys
p=json.load(open(sys.argv[1])); q=json.load(open(sys.argv[2]))
for k in ('cert','factor'):p[k].update(q[k])
p['proof'].extend(q['proof'])
open('prior.json','w').write(json.dumps(p,separators=(',',':')))
