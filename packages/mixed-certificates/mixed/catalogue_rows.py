"""Write the mixed bounds and the precise rectangle used in the extra check."""
import csv
from pathlib import Path
from height import rows

def first_saving(a,defect):
    s=1
    while 9**(100*a)>8**(100*a)*3**(defect+100*s):
        s+=1
    return s

def write(folder):
    folder.mkdir(parents=True,exist_ok=True)
    with (folder/'mixed-rows.csv').open('w') as f,(folder/'mixed-targets.csv').open('w') as g:
        w=csv.writer(f)
        z=csv.writer(g)
        w.writerow(['a','maximum_saving_all_b','lower_bound_minus_3b','upper_bound_minus_3b',
                    'first_failure_height_for_one_leaf_through_row','proof_section'])
        z.writerow(['a','b','N','maximum_total_cost_tested','A_min','A_max'])
        for a in range(1,101):
            e=first_saving(a,726)
            active=a>=75 and e<first_saving(a,641)+1 and 9**(100*a)>8**(100*a)*3**(641+100*e)
            source='1 to 6A' if a<=74 else ('6C and 6D' if active else '6B')
            w.writerow([a,e-1,2*a-e+1,2*a,max((h for *_,h in rows(a)),default='none'),source])
            if active:
                for b in range(1,263):
                    z.writerow([a,b,(1<<a)*3**b,2*a+3*b-e,1,27])
    with (folder/'height-details.csv').open('w') as f:
        w=csv.writer(f)
        w.writerow(['a','q','d_q','R_q','coefficient_ceiling','height_upper_bound'])
        for a in range(1,101):
            for row in rows(a):w.writerow([a,*row])

if __name__=='__main__':
    write(Path('results'))
