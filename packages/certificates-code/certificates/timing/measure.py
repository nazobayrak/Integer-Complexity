import resource,time,subprocess,sys
before=time.monotonic()
res=subprocess.run(sys.argv[1:])
c=resource.getrusage(resource.RUSAGE_CHILDREN)
print('exit',res.returncode,'CPU',c.ru_utime+c.ru_stime,'wall',time.monotonic()-before,'maxrss',c.ru_maxrss)
