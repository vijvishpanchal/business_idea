"use strict";
// All monetary inputs are integer rupees. Count interest in packs, never people.
function project(s) {
  const {qty,cost,fixed,price,budget,yes}=s;
  for (const k of ['qty','cost','fixed','price','budget','yes']) {
    if (!Number.isSafeInteger(s[k]) || s[k] < (['qty','price'].includes(k)?1:0) || s[k]>999999)
      throw new RangeError(k);
  }
  const outlay=fixed+qty*cost, need=Math.ceil(outlay/price);
  const at = sold => Math.min(qty,Math.max(0,sold))*price-outlay;
  const full=at(qty), net=at(yes), stress=at(yes-2), gap=Math.max(0,need-yes);
  const over=Math.max(0,outlay-budget), short=Math.max(0,-full);
  const status=over?'budget':short?'loss':gap?'low':'ready';
  return {...s,need,outlay,net,stress,full,gap,over,short,status};
}
function rupees(n) {
  return (n<0?'−':'')+'₹'+Math.abs(n).toLocaleString('en-IN');
}
// Conditional neural trigram generator. No server or third-party runtime.
// Predict each next word from a learned task embedding and the last two word IDs.
function sampleLine(m,task,random) {
  const size=m.v.length, context=m.A[2*size+m.contexts.indexOf(task)];
  let a=0,b=0,words=[];
  for(let t=0;t<42;t++){
    const h=context.map((v,k)=>Math.tanh(v+m.A[a][k]+m.A[size+b][k]));
    const logits=m.B.map(row=>{
      let z=0;
      for(let k=0;k<h.length;k++) z+=h[k]*row[k];
      return z;
    });
    const mx=Math.max(...logits);
    const probabilities=logits.map(z=>Math.exp(z-mx));
    let r=random()*probabilities.reduce((x,y)=>x+y,0);
    const next=probabilities.findIndex(p=>(r-=p)<=0);
    if (next<=1)break;
    words.push(m.v[next]);
    a=b;b=next;
  }
  return words.join(' ');
}
// Only release complete reviewed phrases in the correct role. Retry otherwise.
// A deterministic fallback is explicitly counted and disclosed by the UI.
function compose(lang,role,p,random=Math.random) {
  const m=WEIGHTS[lang];
  if (!m || !['buyer','shop','mentor'].includes(role)) throw Error('Unknown message');
  const tasks=role==='mentor'?['mentor','numbers',p.status]:['intro','offer',role,'disclose'];
  let fallback=0, attempts=0;
  const lines=tasks.map(task=>{
    for(let j=0;j<10;j++){
      attempts++;
      const line=sampleLine(m,task,random);
      if(m.allow[task].includes(line))return line;
    }
    fallback++;
    return m.allow[task][0];
  });
  const fields={...p};
  for (const k of ['price','over','short','outlay']) fields[k]=rupees(p[k]);
  const message=lines.join(' ').replace(/\{(\w+)\}/g,(_,k)=>String(fields[k]));
  return {message,fallback,attempts,tasks,lines};
}
