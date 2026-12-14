# S49 exact two-add divisor screen

Pinned input: https://github.com/nazobayrak/Integer-Complexity/blob/cd78cd7395ebb5248902c6154e7039ca932b7619/arithmetic-trees/608-mixed-parity-cofactor/replay.js

For F>1, A,B positive and integer base b>=2, require A|(F-1), set M=(F-1)/A. For v>=1, u=max{k:b^k|M}, then (M/b^u-1)/B must be an exact positive power b^v with v>=1. For v=0 require M/(1+B) an integral power b^u. Enforce exponent budget. Modular passes alone are not membership. For unknown F dividing N, exhaust u+v<=floor(608/3)=202 (a conservative relaxation), require exact divisibility; both additive blocks exceed 45 by normalization. A failed search excludes the placement, not a successful search proving a formula.

Replayed censusStar on all 16 recorded input rows, matching every stage count; removed the sample cap and recorded full shape masks, atom slots and exact hits. Did not rerun upstream label generation. IDs are the full tuple of label (1-based recorded row), P, tw, pos, E and shapes. No exponent or global 609 claim.

```json
[
  {
    "label": 1,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 5,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 7,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "pos": [
      0,
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 8,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "pos": [
      0,
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 9,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      0,
      0,
      0,
      1,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "2",
        "1"
      ]
    ],
    "hits": [
      []
    ],
    "eliminated": true
  },
  {
    "label": 9,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      0,
      0,
      1,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 9,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      0,
      1,
      0,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 9,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      1,
      0,
      0,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 9,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      1,
      0,
      0,
      0,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 9,
    "P": [
      5,
      2
    ],
    "tw": [
      2,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 10,
    "P": [
      5,
      2
    ],
    "tw": [
      2,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 12,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      0,
      0,
      0,
      1,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "2",
        "1"
      ]
    ],
    "hits": [
      []
    ],
    "eliminated": true
  },
  {
    "label": 12,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      0,
      0,
      1,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 12,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      0,
      1,
      0,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 12,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      0,
      1,
      0,
      0,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 12,
    "P": [
      5,
      2
    ],
    "tw": [
      1,
      1,
      0,
      0,
      0,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  },
  {
    "label": 12,
    "P": [
      5,
      2
    ],
    "tw": [
      2,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "pos": [
      0
    ],
    "E": "1",
    "reason": "multiple nested factors not separated",
    "shapes": [
      {
        "masks": [
          0,
          1,
          3,
          5,
          7,
          9,
          11,
          13,
          15,
          17,
          19,
          21,
          23,
          25,
          27,
          29,
          31
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          },
          {
            "at": 2,
            "A": 1
          },
          {
            "at": 3,
            "A": 1
          },
          {
            "at": 4,
            "A": 1
          }
        ]
      },
      {
        "masks": [
          0,
          1,
          3
        ],
        "child": [
          {
            "at": 1,
            "A": 1
          }
        ]
      }
    ],
    "pairs": [
      [
        "1",
        "1"
      ]
    ],
    "hits": [
      [
        {
          "u": 1,
          "v": 7,
          "F": "6565"
        }
      ]
    ],
    "eliminated": false
  }
]
```

Replay (standalone function body; run via new Function(body)()):
```js
'use strict';
const assert=(z,m)=>{if(!z)throw Error(m);};
const N=45,ph=(p,e)=>BigInt(p)**BigInt(e),C=[0,1];
for(let i=2;i<=N;i++){let c=i;for(let j=1;2*j<=i;j++)c=Math.min(c,C[j]+C[i-j]);for(let j=2;j*j<=i;j++)if(i%j===0)c=Math.min(c,C[j]+C[i/j]);C[i]=c;}
assert(C[2]===2&&C[5]===5&&C[6]===5&&C[7]===6&&C[4]===4,'small atom cost');
const pow3=Array.from({length:1000},(_,j)=>3n**BigInt(j));
function digit(x){let s=0;while(x){s+=Number(x%3n);x/=3n;}return s;}
const n=pow3[200]-ph(2,200),B=608,N3=n**3n,s=digit(n);
const types=Array.from({length:44},(_,i)=>i+2).filter(n=>n!==3&&!Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).some(a=>n%a===0&&C[a]+C[n/a]===C[n]));
assert(types.every(n=>!Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).some(x=>n%x===0)),'prime atom domain');
assert(ph(3,4799)<(ph(3,16)-ph(2,16))**300n,'trial defect <7.01 using monotone relative size');
assert(ph(46,15)<ph(45,15)*9n,'unit charge >0.6 at cutoff 45');
function forests(A,m=A){if(!A)return [[]];return Array.from({length:Math.min(A,m)},(_,i)=>i+1).flatMap(e=>forests(A-e,e).map(r=>[e,...r]));}
const trees=new Map;
function shapes(e){
 if(trees.has(e))return trees.get(e);
 const out=[];
 for(const Q of forests(e-1)){
  function walk(i,off,child,masks){
   if(i===Q.length){out.push({masks:[0,...masks.map(x=>1|x)],child});return;}
   for(const q of shapes(Q[i]))walk(i+1,off+Q[i],[...child,{at:off,A:Q[i]}],q.masks.flatMap(j=>masks.map(z=>z|(j<<off))));
  }walk(0,1,[],[0]);
 }
 trees.set(e,out);return out;
}
const cot=new Map;
function singletonDiv(Q,c) {
 const key=Q+':'+c;if(cot.has(key))return cot.get(key);
 const b=[];for(let j=0;3*j<=B;j++){const x=1n+c*pow3[j];if(x>45n&&Q%x===0n)b.push(x);}
 cot.set(key,b);return b;
}
function censusStar(row){
 const A=row.a,u=row.v[0],odd=[];for(let j=1;j<row.v.length;j++)for(let k=0;k<row.v[j];k++)odd.push(BigInt(types[j]));
 const pDigit=new Map;
 const d=(c)=>{if(!pDigit.has(c))pDigit.set(c,digit(c));return pDigit.get(c);};
 const counts={shapes:0,placed:0,digit:0,topJoint:0,childDigit:0,val:0,childJoint:0};
 const tests=[];
 for(const P of forests(A)){
  if(P.filter(x=>x===1).length>u||row.f*P.reduce((c,e)=>c*(1+2**(e-1)),1)<s)continue;
  function forest(parts,off,items,ms) {
   if(parts.length){
    for(const t of shapes(parts[0]))forest(parts.slice(1),off+parts[0],[...items,{A:parts[0],off,t}],t.masks.flatMap(x=>ms.map(y=>y|(x<<off))));
    return;
   }
   if(row.f*ms.length<s)return;
   counts.shapes++;
   const tw=[],pos=[];
   function choose2(j,left,word){
    if(j<A){for(let e=0;e<=left;e++){tw.push(e);choose2(j+1,left-e,word|(e?1<<j:0));tw.pop();}return;}
    if(left||items.some(t=>t.t.masks.filter(m=>!((m<<t.off)&word)).length%2===0))return;
    const p2=Array.from({length:1<<A},(_,m)=>{let z=0;for(let j=0;j<A;j++)if(m>>j&1)z+=tw[j];return 2n**BigInt(z);});
    function placeOdd(i,E) {
     if(i<odd.length){
      for(let z=(i&&odd[i]===odd[i-1]?pos.at(-1):0);z<=A;z++){
       const e=z===A?E*odd[i]:E;if(n%e)continue;
       pos.push(z);placeOdd(i+1,e);pos.pop();
      }return;
     }
     counts.placed++;
     const co=m=>odd.reduce((p,x,j)=>pos[j]!==A&&(m>>pos[j]&1)?p*x:p,p2[m]);
     if(ms.reduce((t,m)=>t+d(E*co(m)),0)<s)return;
     counts.digit++;
     let compulsory=[],nest=[];
     for(const o of items){if(o.A===1)compulsory.push(singletonDiv(n,co(1<<o.off)));else nest.push(o);}
     if(compulsory.some(x=>x.length===0))return;
     let a=false,b=false,c=false,e=false,reason=null;
     compulsory.sort((x,y)=>x.length-y.length);
     function parent(j,Q){
      if(j<compulsory.length){for(const f of compulsory[j])if(Q%f===0n)parent(j+1,Q/f);return;}
      a=true;
      if(nest.length!==1){if(!nest.length&&Q!==1n)return;const prod=nest.reduce((r,o)=>o.t.masks.flatMap(m=>r.map(h=>h|(m<<o.off))),[0]);if(d(Q)>prod.reduce((a,m)=>a+d(co(m)),0))return;b=c=e=true;reason='multiple nested factors not separated';return;}
      const o=nest[0];if(Q<2n)return;
      const terms=o.t.masks.filter(m=>m&1).map(m=>m<<o.off);
      const V=Q-1n;if(d(V)>terms.reduce((z,m)=>z+d(co(m)),0))return;
      b=true;
      const S=o.t.child.filter(v=>v.A===1),tEven=tw.slice(o.off+1,o.off+o.A).reduce((a,b)=>a+b,0);
      let q=V,k=0;while(!(q%2n)){k++;q/=2n;}
      if(k<tw[o.off]+Math.max(0,S.length-tEven))return;
      c=true;
      const f=S.map(x=>singletonDiv(V,co(1<<(o.off+x.at)))).sort((a,b)=>a.length-b.length);
      function fit(i,W){if(i===f.length)return true;return f[i].some(m=>W%m===0n&&fit(i+1,W/m));}
      if(V%p2[1<<o.off]!==0n||!fit(0,V/p2[1<<o.off]))return;
      e=true;reason='survives relaxed child tests';
     }
     parent(0,n/E);
     if(a)counts.topJoint++;if(b)counts.childDigit++;if(c)counts.val++;if(e){counts.childJoint++;tests.push({P:P.slice(),tw:tw.slice(),pos:pos.slice(),E:String(E),reason,shapes:items.map(o=>o.t),pairs: nest.filter(o=>o.A===2).map(o=>[String(co(1<<o.off)),String(co(1<<(o.off+1)))])});}
    }placeOdd(0,1n);
   }choose2(0,u,0);
  }forest(P,0,[],[0]);
 }
 return {row,counts,tests};
}

const old={"censusBefore":792,"covered":16,"cleared":9,"runs":[{"row":{"v":[1,0,0,0,0,0,0,0,0,0,1,0,0],"a":7,"h":0,"f":6,"t":66},"counts":{"shapes":8,"placed":175,"digit":3,"topJoint":3,"childDigit":2,"val":1,"childJoint":1},"tests":[{"P":[5,2],"tw":[1,0,0,0,0,0,0],"pos":[0],"E":"1","reason":"multiple nested factors not separated"}]},{"row":{"v":[1,0,0,0,0,0,2,0,0,0,0,0,0],"a":6,"h":0,"f":10,"t":34},"counts":{"shapes":3,"placed":168,"digit":1,"topJoint":1,"childDigit":1,"val":0,"childJoint":0},"tests":[]},{"row":{"v":[1,0,0,0,0,1,0,0,0,0,0,0,0],"a":7,"h":0,"f":5,"t":66},"counts":{"shapes":2,"placed":56,"digit":1,"topJoint":1,"childDigit":0,"val":0,"childJoint":0},"tests":[]},{"row":{"v":[1,0,0,0,0,1,1,0,0,0,0,0,0],"a":6,"h":0,"f":10,"t":34},"counts":{"shapes":3,"placed":288,"digit":7,"topJoint":7,"childDigit":6,"val":5,"childJoint":0},"tests":[]},{"row":{"v":[1,0,0,0,1,0,0,0,0,0,0,0,0],"a":7,"h":0,"f":6,"t":66},"counts":{"shapes":8,"placed":200,"digit":13,"topJoint":13,"childDigit":2,"val":1,"childJoint":1},"tests":[{"P":[5,2],"tw":[1,0,0,0,0,0,0],"pos":[0],"E":"1","reason":"multiple nested factors not separated"}]},{"row":{"v":[1,0,0,0,1,0,0,0,0,0,1,0,0],"a":6,"h":0,"f":10,"t":34},"counts":{"shapes":3,"placed":336,"digit":14,"topJoint":14,"childDigit":7,"val":5,"childJoint":0},"tests":[]},{"row":{"v":[1,1,1,0,0,0,0,0,0,0,0,0,0],"a":7,"h":0,"f":6,"t":66},"counts":{"shapes":8,"placed":1400,"digit":39,"topJoint":36,"childDigit":21,"val":7,"childJoint":1},"tests":[{"P":[5,2],"tw":[1,0,0,0,0,0,0],"pos":[0,0],"E":"1","reason":"multiple nested factors not separated"}]},{"row":{"v":[1,2,0,0,0,0,0,0,0,0,0,0,0],"a":7,"h":0,"f":6,"t":66},"counts":{"shapes":8,"placed":900,"digit":39,"topJoint":37,"childDigit":8,"val":7,"childJoint":1},"tests":[{"P":[5,2],"tw":[1,0,0,0,0,0,0],"pos":[0,0],"E":"1","reason":"multiple nested factors not separated"}]},{"row":{"v":[2,0,0,0,0,0,0,0,0,0,1,0,0],"a":7,"h":0,"f":6,"t":68},"counts":{"shapes":11,"placed":784,"digit":38,"topJoint":37,"childDigit":28,"val":21,"childJoint":6},"tests":[{"P":[5,2],"tw":[1,0,0,0,0,1,0],"pos":[0],"E":"1","reason":"multiple nested factors not separated"},{"P":[5,2],"tw":[1,0,0,0,1,0,0],"pos":[0],"E":"1","reason":"multiple nested factors not separated"}]},{"row":{"v":[2,0,0,0,0,0,1,0,0,0,0,0,0],"a":7,"h":0,"f":6,"t":68},"counts":{"shapes":11,"placed":784,"digit":10,"topJoint":10,"childDigit":8,"val":1,"childJoint":1},"tests":[{"P":[5,2],"tw":[2,0,0,0,0,0,0],"pos":[0],"E":"1","reason":"multiple nested factors not separated"}]},{"row":{"v":[2,0,0,0,0,0,2,0,0,0,0,0,0],"a":6,"h":0,"f":10,"t":36},"counts":{"shapes":5,"placed":714,"digit":7,"topJoint":7,"childDigit":6,"val":5,"childJoint":0},"tests":[]},{"row":{"v":[2,0,0,0,1,0,0,0,0,0,0,0,0],"a":7,"h":0,"f":6,"t":68},"counts":{"shapes":11,"placed":896,"digit":94,"topJoint":90,"childDigit":28,"val":21,"childJoint":6},"tests":[{"P":[5,2],"tw":[1,0,0,0,0,1,0],"pos":[0],"E":"1","reason":"multiple nested factors not separated"},{"P":[5,2],"tw":[1,0,0,0,1,0,0],"pos":[0],"E":"1","reason":"multiple nested factors not separated"}]},{"row":{"v":[2,0,0,0,1,0,0,0,0,0,1,0,0],"a":6,"h":0,"f":10,"t":36},"counts":{"shapes":5,"placed":1428,"digit":58,"topJoint":53,"childDigit":37,"val":20,"childJoint":0},"tests":[]},{"row":{"v":[2,0,1,0,0,1,0,0,0,0,0,0,0],"a":6,"h":0,"f":10,"t":36},"counts":{"shapes":5,"placed":1224,"digit":2,"topJoint":2,"childDigit":1,"val":0,"childJoint":0},"tests":[]},{"row":{"v":[2,0,3,0,0,0,0,0,0,0,0,0,0],"a":6,"h":0,"f":10,"t":36},"counts":{"shapes":5,"placed":1904,"digit":2,"topJoint":2,"childDigit":1,"val":0,"childJoint":0},"tests":[]},{"row":{"v":[2,2,1,0,0,0,0,0,0,0,0,0,0],"a":6,"h":0,"f":10,"t":36},"counts":{"shapes":5,"placed":5712,"digit":16,"topJoint":16,"childDigit":1,"val":0,"childJoint":0},"tests":[]}]};
const runs=old.runs.map(r=>censusStar(r.row));
assert(runs.every((r,i)=>JSON.stringify(r.counts)===JSON.stringify(old.runs[i].counts)),'stage mismatch');
const out=[];
for(let i=0;i<runs.length;i++)for(const t of runs[i].tests){
 const hits=t.pairs.map(([a,b])=>{const h=[];for(let u=0;u<=202;u++)for(let v=0;u+v<=202;v++){const F=1n+BigInt(a)*pow3[u]*(1n+BigInt(b)*pow3[v]);if(F>45n&&1n+BigInt(b)*pow3[v]>45n&&n%F===0n)h.push({u,v,F:String(F)});}return h;});
 out.push({label:i+1,...t,hits,eliminated:hits.some(h=>!h.length)});
}
assert(out.length===17,'placement count');
return out;
```
