// MODEL-002: one-way lumped hydraulic -> incremental arch coupling.
// Units s, mmHg, mL, N, mm. No dependencies except MODEL-001-ARCH.js.
const defaults={T:1,Ts:.35,Pa0:80,amp:40,Pv:5,Ru:3,Ri:20,Rv:65,Ce:.003,Cm:.015,distalGain:8,PextMax:65,PepiMax:0,dt:.0005,beats:20};
function wave(t,p){let phase=((t%p.T)+p.T)%p.T/p.T;let g=phase<p.Ts/p.T?Math.sin(Math.PI*phase*p.T/p.Ts)**2:0;return {phase,g,Pa:p.Pa0+p.amp*g,Pext:p.PextMax*g,Pepi:p.PepiMax*g,Ri:p.Ri*(1+p.distalGain*g)}}
function hydro(opts={}){
 const p={...defaults,...opts};const dt=p.dt,N=Math.round(p.T/dt);if(Math.abs(N*dt-p.T)>1e-10)throw Error('dt must divide T');
 function rates(t,y){const w=wave(t,p),[Pe,Pt]=y,Pm=Pt+w.Pext,Qin=(w.Pa-Pe)/p.Ru,Qdist=(Pe-Pm)/w.Ri,Qv=(Pm-p.Pv)/p.Rv;return {...w,Pe,Pt,Pm,Qin,Qdist,Qv,Ptm:Pe-w.Pepi,dPe:(Qin-Qdist)/p.Ce,dPt:(Qdist-Qv)/p.Cm}}
 let y=[p.Pa0,p.Pa0-p.Pv],out=[],t=0,prior;
 const add=(y,k,h)=>y.map((v,i)=>v+h*k[i]);
 const rhs=(t,y)=>{const r=rates(t,y);return [r.dPe,r.dPt]};
 for(let b=0;b<p.beats;b++){prior=y.slice();for(let i=0;i<N;i++){t=b*p.T+i*dt;if(b===p.beats-1)out.push(rates(t,y));const k1=rhs(t,y),k2=rhs(t+dt/2,add(y,k1,dt/2)),k3=rhs(t+dt/2,add(y,k2,dt/2)),k4=rhs(t+dt,add(y,k3,dt));y=y.map((v,j)=>v+dt*(k1[j]+2*k2[j]+2*k3[j]+k4[j])/6)}}
 const avg=k=>out.reduce((s,r)=>s+r[k],0)/N;
 return {p,out,periodicError:Math.max(...y.map((v,j)=>Math.abs(v-prior[j]))),flowBalance:Math.max(Math.abs(avg('Qin')-avg('Qdist')),Math.abs(avg('Qdist')-avg('Qv')))}
}
const stat=(a)=>({min:Math.min(...a),max:Math.max(...a),mean:a.reduce((s,x)=>s+x,0)/a.length,range:Math.max(...a)-Math.min(...a)});
function summarize(h){const at=h.out.reduce((x,y)=>x.g>y.g?x:y);let s={};for(const k of ['Pa','Pe','Ptm','Qin','Qdist','Pm'])s[k]=stat(h.out.map(r=>r[k]));return {...s,peakSystole:{Pa:at.Pa,Pe:at.Pe,Ptm:at.Ptm,Qin:at.Qin,Qdist:at.Qdist,Pm:at.Pm},periodicError:h.periodicError,flowBalance:h.flowBalance}}
function mechanics(h,model,opts={}){
 const {motion=.03,TI=1,beta=-.00041,k=.02,n=1,F0=1.5}=opts;
 const p={TI,beta,k,n,F0};const mp=model({...p,dP:1,dD:0}),md=model({...p,dP:0,dD:1});
 // reconstruct local bending strain increment at each time from signed curvature derivatives
 const D=mp.D,a=mp.a,q=n*Math.PI,ro=1.77;let shape=[];
 for(let i=0;i<=200;i++){const u=i/200,b=q*Math.cos(q*u),s=Math.hypot(D,a*b),f=-q*q*Math.sin(q*u);shape.push([f*a*(1/s**3-3*D*D/s**5),f*D*(1/s**3-3*a*a*b*b/s**5)])}
 const baseline=h.out[0].Ptm;
 let out=h.out.map(r=>{const dp=r.Ptm-baseline,dd=-D*motion*r.g;const reaction=mp.reaction*dp+md.reaction*dd,stretch=mp.stretch*dp+md.stretch*dd,da=mp.da*dp+md.da*dd;const bend=Math.max(...shape.map(([kd,ka])=>ro*Math.abs(kd*dd+ka*da)));return {...r,dp,dd,reaction,stretch,da,bend,peakProxy:Math.abs(stretch)+bend}});
 return {out,summary:{reaction:stat(out.map(r=>r.reaction)),stretch:stat(out.map(r=>r.stretch)),peakProxy:Math.max(...out.map(r=>r.peakProxy)),maxBend:Math.max(...out.map(r=>r.bend)),endStiffness:mp.endStiffness}}
}
function run(model){
 const cases={runoff:{distalGain:0,PextMax:0},impedance:{PextMax:0},compression:{distalGain:0},coronary:{},coronaryExternal:{PepiMax:10}};
 const summary={},rows=[],mech=[];
 for(const [name,opts] of Object.entries(cases)){const h=hydro(opts);summary[name]=summarize(h);for(let i=0;i<h.out.length;i+=20)rows.push({case:name,...h.out[i]});for(const motion of [0,.03])for(const TI of [1,1.05])for(const beta of [-.00041,0,.00041]){let m=mechanics(h,model,{motion,TI,beta});mech.push({case:name,motion,TI,beta,reactionRange:m.summary.reaction.range,peakProxy:m.summary.peakProxy,maxBend:m.summary.maxBend,stretchRange:m.summary.stretch.range});}}
 return {summary,rows,mech}
}
const csv=rows=>[Object.keys(rows[0]).join(','),...rows.map(r=>Object.values(r).map(x=>typeof x==='number'?Number(x.toPrecision(10)):x).join(','))].join('\n')+'\n';
if(typeof module!=='undefined')module.exports={hydro,mechanics,summarize,run,csv,defaults};
