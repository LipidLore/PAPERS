// MODEL-006: multi-objective ranking of already computed Model 005 counterfactuals.
// Preference sensitivity, not simulation of VSMC sensing or biological selection.
function parse(s){const [head,...lines]=s.trim().split(/\r?\n/),keys=head.split(',');return lines.filter(Boolean).map(l=>Object.fromEntries(l.split(',').map((v,i)=>[keys[i],v!==''&&Number.isFinite(Number(v))?Number(v):v])))}
const metrics={strain:'HoopMeanRange',peak:'HoopMaxRange',stress:'StressMeanRange',force:'forceRange',resistance:'meanResistance'};
function scoreVector(r,b,layer='intima'){return Object.fromEntries(Object.entries(metrics).map(([m,k])=>{const key=['force','resistance'].includes(m)?k:layer+k;return [m,r[key]/b[key]]}))}
function pareto(rows,keys){return rows.filter(r=>!rows.some(s=>s!==r&&keys.every(k=>s.v[k]<=r.v[k]+1e-10)&&keys.some(k=>s.v[k]<r.v[k]-1e-10))).map(r=>r.kind)}
function rank(rows,weights){const list=rows.map(r=>({kind:r.kind,score:Object.keys(weights).reduce((s,k)=>s+weights[k]*r.v[k],0)})).sort((a,b)=>a.score-b.score);return {winner:list[0].kind,margin:list[1].score-list[0].score,ranking:list}}
function simplex(n,d){if(d===1)return [[n]];const out=[];for(let i=0;i<=n;i++)for(const r of simplex(n-i,d-1))out.push([i,...r]);return out}
function grid(rows,keys,n=20){let counts={},ties=0;const points=[];for(const w of simplex(n,keys.length)){const weights=Object.fromEntries(keys.map((k,i)=>[k,w[i]/n])),r=rank(rows,weights);counts[r.winner]=(counts[r.winner]||0)+1;if(r.margin<1e-9)ties++;points.push({...weights,winner:r.winner,margin:r.margin})}return {counts,ties,points}}
function group(rows,layer){const b=rows.find(r=>r.kind==='none');return rows.map(r=>({kind:r.kind,v:scoreVector(r,b,layer)}))}
function targetGroup(rows,target,b,layer){return rows.map(r=>{const v={};for(const [m,k] of Object.entries(metrics)){const key=['force','resistance'].includes(m)?k:layer+k;v[m]=m==='resistance'?r[key]/b[key]:Math.abs(r[key]-target[key])/Math.max(Math.abs(b[key]-target[key]),.05*Math.abs(target[key]),1e-9)}return {kind:r.kind,v}})}
function run(coarse,fine){
 const c=parse(coarse),f=parse(fine),keys=['strain','stress','resistance'],all=['strain','peak','stress','force','resistance'];
 const base=f.find(r=>r.kind==='none'),sets={},sweeps=[],targets=[];
 for(const layer of ['intima','media']){
  const rows=group(f,layer),g=grid(rows,keys,40),g5=grid(rows,all,10);
  sets[layer]={rows,pareto3:pareto(rows,keys),pareto5:pareto(rows,all),grid3:{counts:g.counts,ties:g.ties,n:g.points.length},grid5:{counts:g5.counts,ties:g5.ties,n:g5.points.length},equal:rank(rows,Object.fromEntries(all.map(k=>[k,.2])))};
  for(const p of g.points)sweeps.push({layer,...p});
  // Homeostasis is a target, not simply minimum stress/strain. Compare normal-pressure,
  // same-motion, unremodeled target using COARSE outputs consistently.
  const h=c.filter(r=>r.id===0&&r.load==='high'&&r.motion===.03&&(r.g===.1||r.kind==='none')),b=h.find(r=>r.kind==='none'),t=c.find(r=>r.id===0&&r.load==='normal'&&r.motion===.03&&r.kind==='none');
  const tr=targetGroup(h,t,b,layer),gt=grid(tr,keys,40);targets.push({layer,rows:tr,pareto:pareto(tr,keys),counts:gt.counts,n:gt.points.length,target:Object.fromEntries(Object.entries(metrics).map(([k,v])=>[k,t[['force','resistance'].includes(k)?v:layer+v]]))});
 }
 const scenarios=[];for(const id of Array.from({length:14},(_,i)=>i))for(const layer of ['intima','media']){const rows=c.filter(r=>r.id===id&&r.load==='high'&&r.motion===.03&&(r.kind==='none'||r.g===.1));if(rows.length!==5)continue;const v=group(rows,layer);const r=grid(v,keys,20);scenarios.push({id,layer,counts:r.counts,pareto:pareto(v,keys),equal:rank(v,{strain:1/3,stress:1/3,resistance:1/3}).winner})}
 const motion=[];for(const load of ['normal','high'])for(const m of [0,.03])for(const g of [.05,.1,.15]){const rows=c.filter(r=>r.id===0&&r.load===load&&r.motion===m&&(r.kind==='none'||r.g===g));const v=group(rows,'intima');const z=grid(v,keys,20);motion.push({load,motion:m,g,counts:z.counts,pareto:pareto(v,keys)})}
 return {sets,sweeps,targets,scenarios,motion}
}
const csv=rows=>[Object.keys(rows[0]).join(','),...rows.map(r=>Object.values(r).join(','))].join('\n')+'\n';
if(typeof module!=='undefined')module.exports={parse,scoreVector,pareto,rank,grid,run,csv};
