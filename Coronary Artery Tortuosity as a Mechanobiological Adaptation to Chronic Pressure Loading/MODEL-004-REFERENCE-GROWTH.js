// MODEL-004. Small-slope extensible beam with slow axial reference-length growth.
// Quasistatic mode selection. No actual 3D growth tensor or coronary validation.
const D0=30,P0=80,z0=1.044;
function parameters(wall){const b=wall.tangent(P0,z0);return {EA:b.EA,F0:b.force,beta:b.beta,B:b.EA*(b.a*b.a+b.b*b.b)/4}}
function equilibrium({P=80,D=D0,g=0,k=.002,...p}){
 let C=Infinity,n=0;for(let j=1;j<=6;j++){let q=j*Math.PI/D,c=p.B*q*q+k/(q*q);if(c<C){C=c;n=j}}
 const ref=D0*Math.exp(g),Fc=p.F0+p.EA*(Math.log(D/ref)-p.beta*(P-P0)),gcrit=Math.log(D/D0)-p.beta*(P-P0)+(p.F0+C)/p.EA;
 const L=Math.max(D,ref*Math.exp(p.beta*(P-P0)-(p.F0+C)/p.EA));
 const TI=L/D,amp=2*Math.sqrt(Math.max(0,(L-D)*D))/(n*Math.PI);
 return {TI,amp,n:TI>1+1e-10?n:0,C,gcrit,Fstraight:Fc,F:p.F0+p.EA*(Math.log(L/ref)-p.beta*(P-P0)),strain:Math.log(L/ref),slope:2*Math.sqrt(TI-1)}
}
function exact({P=80,D=D0,g=0,k=.002,...p}){
 const ref=D0*Math.exp(g),N=96;
 const U=(amp,n)=>{let L=0,Eb=0,q=n*Math.PI/D;for(let i=0;i<N;i++){const x=D*(i+.5)/N,v=amp*q*Math.cos(q*x),w=-amp*q*q*Math.sin(q*x),s=Math.sqrt(1+v*v);L+=s*D/N;Eb+=.5*p.B*w*w/s**5*D/N}
 return {L,U:p.EA*(L*Math.log(L/ref)-L+ref)+(p.F0-p.EA*p.beta*(P-P0))*(L-ref)+Eb+k*D*amp*amp/4}};
 let best={...U(0,1),amp:0,n:0};for(let n=1;n<=6;n++){const max=.5*D/n,step=max/100;let i0=0,local=U(0,n).U;for(let i=1;i<=100;i++){let e=U(i*step,n).U;if(e<local){local=e;i0=i}}
 let lo=Math.max(0,(i0-1)*step),hi=Math.min(max,(i0+1)*step);for(let i=0;i<38;i++){const x=lo+(hi-lo)/3,y=hi-(hi-lo)/3;if(U(x,n).U<U(y,n).U)hi=y;else lo=x}
 const amp=(lo+hi)/2,e=U(amp,n);if(e.U<best.U-1e-10)best={...e,amp,n}}
 return {...best,TI:best.L/D}
}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
function run(wall,hydro){
 const p=parameters(wall),normal=hydro().out.filter((_,i)=>i%40===0),high=hydro({Pa0:100,amp:60}).out.filter((_,i)=>i%40===0),Pmean=mean(normal.map(f=>f.Ptm));
 const cases=[],growth=[],checks=[];
 function cycle(frames,g,k,motion,beta=p.beta){const list=frames.map(f=>equilibrium({...p,beta,g,k,P:f.Ptm,D:D0*(1-motion*f.g)}));return {minTI:Math.min(...list.map(x=>x.TI)),maxTI:Math.max(...list.map(x=>x.TI)),fraction:list.filter(x=>x.n>0).length/list.length,meanPositiveStrain:mean(list.map(x=>Math.max(0,x.strain))),meanStrain:mean(list.map(x=>x.strain)),maxSlope:Math.max(...list.map(x=>x.slope)),threshold:Math.min(...list.map(x=>x.gcrit)),diastolicTI:list[0].TI}}
 for(const [name,frames] of [['normal',normal],['high',high]])for(const k of [0,.002,.02])for(const motion of [0,.03])for(const beta of [p.beta,-p.beta])for(const grow of [0,.05,.10,.20,.30]){const g=Math.log1p(grow);cases.push({name,k,motion,beta,grow,...cycle(frames,g,k,motion,beta)})}
 const kz=-Math.log(Math.log(1.72/1.62)/Math.log(1.97/1.62))/3;
 for(const [name,frames] of [['normal',normal],['high',high]])for(const k of [0,.002,.02])for(const gamma of [0,.002,.005]){let g=0;const drive=Math.max(0,(mean(frames.map(f=>f.Ptm))-Pmean)/40);for(let day=0;day<=84;day++){const c=cycle(frames,g,k,.03);if(day%7===0||day===84)growth.push({name,k,gamma,day,growth:Math.expm1(g),...c,baselineTI:equilibrium({...p,g,k}).TI});if(day<84){const h=.25;for(let j=0;j<4;j++){let cc=cycle(frames,g,k,.03);g+=h*(kz*cc.meanPositiveStrain+gamma*drive)}}}}
 for(const k of [0,.002,.02]){const e=equilibrium({...p,k});for(const delta of [-.005,.005,.03]){const g=e.gcrit+delta;checks.push({k,g,delta,small:equilibrium({...p,k,g}),exact:exact({...p,k,g})})}}
 return {p,Pmean,highMean:mean(high.map(f=>f.Ptm)),kz,cases,growth,checks}
}
const csv=rows=>[Object.keys(rows[0]).join(','),...rows.map(r=>Object.values(r).join(','))].join('\n')+'\n';
if(typeof module!=='undefined')module.exports={parameters,equilibrium,exact,run,csv};
