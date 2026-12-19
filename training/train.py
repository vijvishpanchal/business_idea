"""Rebuild three small neural language models with NumPy. No external corpus."""
import json
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent
rows = [l.split('\t') for l in (HERE/'lines.tsv').read_text(encoding='utf-8').splitlines()
        if l and not l.startswith('#')]
assert all(len(r)==4 for r in rows)
intents = sorted({r[0] for r in rows})

def train(col):
    # IDs 0 and 1 delimit a sentence. Each intent is a separate learned context.
    rng = np.random.default_rng(2027+col)
    words = ['<start>', '<end>'] + sorted(set(w for r in rows for w in r[col].split()))
    idx = {w:i for i,w in enumerate(words)}
    n = len(words)
    samples = []
    allowed = {name:[] for name in intents}
    for r in rows:
        allowed[r[0]].append(r[col])
        ids = [0,0]+[idx[w] for w in r[col].split()]+[1]
        for a,b,y in zip(ids,ids[1:],ids[2:]):
            samples.append((a,n+b,2*n+intents.index(r[0]),y))
    x = np.array(samples)
    # Learned feature lookup, one tanh hidden layer and softmax output.
    a = rng.normal(0,.11,(2*n+len(intents),32))
    b = rng.normal(0,.11,(32,n))
    params = [a,b]
    mm = [np.zeros_like(w) for w in params]
    vv = [np.zeros_like(w) for w in params]
    for i in range(1,151):
        h = np.tanh(a[x[:,:3]].sum(1))
        logits = h @ b
        p = np.exp(logits-logits.max(1,keepdims=True))
        p /= p.sum(1,keepdims=True)
        loss = -np.log(p[np.arange(len(x)),x[:,3]]).mean()
        p[np.arange(len(x)),x[:,3]] -= 1
        dh = (p @ b.T) * (1-h*h) / len(x)
        da = np.zeros_like(a)
        for j in range(3):
            np.add.at(da,x[:,j],dh)
        for j,g in enumerate([da,h.T@p/len(x)]):
            mm[j] = .9*mm[j]+.1*g
            vv[j] = .999*vv[j]+.001*g*g
            params[j] -= .045*(mm[j]/(1-.9**i))/(np.sqrt(vv[j]/(1-.999**i))+1e-8)
    print('column',col,'tokens',n,'params',a.size+b.size,'training NLL',round(loss,4))
    return dict(v=words,contexts=intents,allow=allowed,
                A=a.round(5).tolist(),B=b.T.round(5).tolist())

models = {lang:train(col) for col,lang in enumerate(['en','kn','hi'],1)}
(HERE.parent/'src'/'weights.js').write_text('const WEIGHTS='+json.dumps(models,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
