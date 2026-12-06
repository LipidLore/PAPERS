// MODEL-004: reduced growth/stability screen; not a calibrated biological law.
// Dimensionless remodeling time tau. Small-slope, single-mode Galerkin model.
function run(hydro,tangent,{dt=.01,T=12,saveEvery=50}={}){
 const D0=30,P0=80,b=tangent(P0,1.044),EA0=b.EA,B0=EA0*(b.a*b.a+b.b*b.b)/4,F0=b.force,beta0=b.beta;
 const cases={normal:{},hypertension:{Pa0:100,amp:60},runoffHT:{Pa0:100,amp:60,distalGain:0,PextMax:0}};
 const frames={};for(const [n,p] of Object.entries(cases))frames[n]=hydro(p).out.filter((_,i)=>i%20===0);
 const mean=arr=>arr.reduce((s,x)=>s+x,0)/arr.length;
 const Ptarget=mean(frames.normal.map(f=>f.Ptm));
 // e=a^2 q^2/4 approximates excess arc length / chord.
 // Energy per unit length U=EA/2*(e+m)^2 + (B*q^2+k/q^2)*e.
 // m includes baseline reduced tension and pressure-dependent preferred extension.
 // Nonnegative minimizing e: straight solution or buckled branch.
 function beat(g,h,kind,motion,k,beta,lock=false){
  const EA=EA0*h,B=B0*h,arr=frames[kind].map(f=>{
   const D=D0*(1-motion*f.g);
   const modes=Array.from({length:8},(_,i)=>{const n=i+1,q=n*Math.PI/D;return {n,q,C:B*q*q+k/(q*q)}});
   const best=modes.reduce((a,b)=>a.C<b.C?a:b);
   const m=F0/EA0+Math.log(D/D0)-g-beta*(f.Ptm-P0);
   const e=lock?0:Math.max(0,-m-best.C/EA);
   const F=EA*(m+e),amp=2*Math.sqrt(e)/best.q;
   return {e,F,amp,n:best.n,C:best.C,m,EA,pressure:f.Ptm,phase:f.phase};
  });
  return {axial:mean(arr.map(x=>x.F/x.EA)),hoop:mean(arr.map(x=>x.pressure))/Ptarget/h-1,maxTI:1+Math.max(...arr.map(x=>x.e)),diaTI:1+arr[0].e,buckledFraction:mean(arr.map(x=>x.e>1e-10?1:0)),maxA:Math.max(...arr.map(x=>x.amp)),n:arr.reduce((a,b)=>a.e>b.e?a:b).n,meanF:mean(arr.map(x=>x.F)),minStability:Math.min(...arr.map(x=>x.EA*x.m+x.C)),maxE:Math.max(...arr.map(x=>x.e))};
 }
 const rows=[],tracks=[];
 for(const kind of Object.keys(cases))for(const motion of [0,.03])for(const k of [0,.005,.02])for(const sign of [-1,1])for(const chi of [0,.25,1])for(const thick of [0,.25,1]){
  const beta=sign*Math.abs(beta0);
  // Normal coronary axial setpoint for each motion/support/coupling condition.
  const target=beat(0,1,'normal',motion,k,beta).axial;
  let g=0,logh=0,first=null,permanent=null,status='complete',last,steps=Math.round(T/dt),tau=0;
  const deriv=(g,logh)=>{const z=beat(g,Math.exp(logh),kind,motion,k,beta);return [z.axial-target+chi*z.hoop,thick*z.hoop,z]};
  for(let i=0;i<=steps;i++){
   tau=i*dt;const h=Math.exp(logh),[dg,dh,z]=deriv(g,logh);last=z;
   if(z.maxTI>1.000001&&first===null)first=tau;if(z.diaTI>1.000001&&permanent===null)permanent=tau;
   const invalid=z.maxE>.10||Math.abs(g)>.40||h>2||h<.5;
   if(i%saveEvery===0||i===steps||invalid)tracks.push({kind,motion,k,sign,chi,thick,tau,g,h,...z});
   if(invalid){status='outside_screening_domain';break}if(i===steps)break;
   // explicit midpoint for slow growth
   const [dg2,dh2]=deriv(g+dt/2*dg,logh+dt/2*dh);g+=dt*dg2;logh+=dt*dh2;
  }
  rows.push({kind,motion,k,sign,chi,thick,tau,g,h:Math.exp(logh),first,permanent,status,...last});
 }
 return {rows,tracks,constants:{EA0,B0,F0,beta0,Ptarget,meanPressure:Object.fromEntries(Object.entries(frames).map(([k,v])=>[k,mean(v.map(f=>f.Ptm))]))},beat};
}
const csv=rows=>[Object.keys(rows[0]).join(','),...rows.map(r=>Object.values(r).map(x=>x===null?'':typeof x==='number'?Number(x.toPrecision(9)):x).join(','))].join('\n')+'\n';
if(typeof module!=='undefined')module.exports={run,csv};
