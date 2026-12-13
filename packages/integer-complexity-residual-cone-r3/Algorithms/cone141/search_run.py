"""Run resumable residual search with a selectable implementation."""
import os,sys
from search_hook import main
from fastsearch import FastTables,FastSearch,CoverFirstSearch
from pivotsearch import PivotSearch
if __name__=='__main__':
    v=os.getenv('IC_SEARCH_MODE','fast')
    main({'fast':FastSearch,'cover':CoverFirstSearch,'pivot':PivotSearch}[v],FastTables)
