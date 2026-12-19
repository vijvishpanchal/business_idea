const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const cwd=require('node:path').resolve(__dirname,'../src');
const {project,compose,weights}=vm.runInNewContext(['weights.js','engine.js'].map(f=>fs.readFileSync(cwd+'/'+f,'utf8')).join('\n')+'\n;({project,compose,weights:WEIGHTS})');
const s={item:'Ragi chakli',town:'Yadgir',budget:10000,qty:30,cost:30,fixed:300,price:50,yes:18};
const p=project(s), q=project({...s,qty:18});
assert.deepEqual([p.outlay,p.need,p.net,p.gap,p.full,p.stress],[1200,24,-300,6,300,-400]);
assert.deepEqual([q.outlay,q.need,q.net,q.stress],[840,17,60,-40]);
assert.equal(project({...s,yes:500}).net,300);
assert.equal(project({...s,price:35}).short,150);
assert.equal(project({...s,budget:1000}).over,200);
assert.equal(project({...s,price:40,yes:30}).net,0);
assert.equal(project({...s,price:47}).need,26);
assert.equal(project({...s,yes:0}).stress,-1200);
for(const bad of [{price:0},{qty:0},{yes:-1},{cost:0.1},{fixed:NaN},{budget:1000000}])assert.throws(()=>project({...s,...bad}));
let seed=17;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
let drafts=0,fallbacks=0,segments=0;
for(const l of ['en','kn','hi']){
  const choices=new Set();
  for(const state of [p,q,project({...s,budget:999}),project({...s,price:35})]){
    for(const role of ['buyer','shop','mentor'])for(let j=0;j<10;j++){
      const d=compose(l,role,state,rnd); choices.add(d.message);
      assert.ok(d.message.includes(s.item)&&d.message.includes('₹'+state.price));
      assert.ok(!/undefined|\{|\}/.test(d.message));
      assert.equal(d.tasks.at(-1),role==='mentor'?state.status:'disclose');
      d.lines.forEach((t,i)=>assert.ok(weights[l].allow[d.tasks[i]].includes(t)));
      if(role!=='mentor')assert.ok(!d.message.includes('₹1,200'));
      drafts++;fallbacks+=d.fallback;segments+=d.tasks.length;
    }
  }
  assert.ok(choices.size>=15);
  console.log(l,choices.size,'distinct drafts');
}
console.log({drafts,segments,fallbacks});
assert.ok(fallbacks<segments*.02);
