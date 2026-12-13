"""A uniform height certificate using integer comparisons only."""
def check_constants():
    # For 5 use 2 log_2 5 < 14/3 < 1 + 3 log_3 4.
    # For 512 compare 18 to 1 + 3 log_3 511.
    good = (5**6 < 2**14 and 3**11 < 4**9 and 3**17 < 511**3
            and 513**300 < 3*512**300
            and 513**6 < 3*510**6
            and 9**9 < 3*8**9)
    if not good:
        raise ValueError('constant check failed')


def rows(a):
    check_constants()
    # A failing tree satisfies eta*(a-log2(coefficient)) >= 1+.99*q.
    # Find the least nonnegative D with eta*D >= 1+.99*q.
    q, d = 1, 0
    while True:
        while d <= a and 9**(100*d) < 8**(100*d)*3**(100+99*q):
            d += 1
        if d > a:
            break
        count = 1 + 2**(q-1)
        # log2(coefficient) <= a-d+1, so C below is a strict upper bound.
        cap = 2**(a-d+1) - 1
        if count >= 2**(d-1):
            raise ArithmeticError('high term not established')
        mass = cap * (cap+1)**(count-2)
        height = 0
        while 3**(height+1) <= mass:
            height += 1
        yield q, d, count, cap, height
        q += 1

if __name__ == '__main__':
    for a in [53,56,60,62,64,65,67,70,72,75,80]:
        print(a,list(rows(a)))
