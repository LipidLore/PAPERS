// Reduced incremental coronary arch model. Node.js, no dependencies.
// Units N, mm, mmHg. No patient-specific predictions.
const pi=Math.PI;
const integrate=(f,n=800)=>{let s=0;for(let i=0;i<n;i++)s+=f((i+.5)/n);return s/n};
function model({D=30,TI=1.05,EA=13.56,ro=1.77,ri=.88,F0=1.5,k=0,beta=-.00041,dP=40,dD=-.9,n=1,locked=false}={}){
 const B=EA*(ro*ro+ri*ri)/4;
 const q=n*pi;
 const arc=a=>integrate(u=>Math.hypot(D,a*q*Math.cos(q*u)));
 let lo=0,hi=D;for(let i=0;i<60;i++){let mid=(lo+hi)/2;if(arc(mid)/D<TI)lo=mid;else hi=mid;}const a=TI===1?0:(lo+hi)/2,L=arc(a);
 const g=u=>{let b=q*Math.cos(q*u),c=a*b,s=Math.hypot(D,c);return {b,c,s}};
 const LD=integrate(u=>{let {s}=g(u);return D/s});
 const La=integrate(u=>{let {b,c,s}=g(u);return c*b/s});
 const HDD=integrate(u=>{let {c,s}=g(u);return c*c/s**3});
 const HDa=integrate(u=>{let {b,c,s}=g(u);return -D*c*b/s**3});
 const Haa=integrate(u=>{let {b,s}=g(u);return D*D*b*b/s**3});
 // curvature in physical coordinates at fixed normalized position u:
 // kappa=-a*q^2*sin(q*u)*D/(D^2+a^2*q^2*cos(q*u)^2)^(3/2)
 function curv(u){let {b,s}=g(u),f=-q*q*Math.sin(q*u);return {s,kD:f*a*(1/s**3-3*D*D/s**5),ka:f*D*(1/s**3-3*a*a*b*b/s**5)}}
 const bDD=B*integrate(u=>{let {s,kD}=curv(u);return s*kD*kD});
 const bDa=B*integrate(u=>{let {s,kD,ka}=curv(u);return s*kD*ka});
 const baa=B*integrate(u=>{let {s,ka}=curv(u);return s*ka*ka});
 const K=EA/L,free=L*beta*dP;
 const KDD=K*LD*LD+bDD+F0*HDD;
 const KDa=K*LD*La+bDa+F0*HDa;
 const Kaa=K*La*La+baa+F0*Haa+k*L/2;
 if(Kaa<=0)throw Error('unstable tangent model');
 const da=locked?0:(K*La*free-KDa*dD)/Kaa;
 const stretch=(LD*dD+La*da-free)/L;
 const reaction=KDD*dD+KDa*da-K*LD*free;
 const endStiffness=locked?KDD:KDD-KDa*KDa/Kaa;
 const pressureSlope=-EA*beta*(LD-(locked?0:KDa*La/Kaa));
 let maxBend=0,peak=0;for(let i=0;i<=1000;i++){const {kD,ka}=curv(i/1000);let e=ro*Math.abs(kD*dD+ka*da);maxBend=Math.max(maxBend,e);peak=Math.max(peak,Math.abs(stretch)+e)}
 const energy=.5*K*(L*stretch)**2+.5*(bDD*dD*dD+2*bDa*dD*da+baa*da*da)+.5*F0*(HDD*dD*dD+2*HDa*dD*da+Haa*da*da)+.25*k*L*da*da;
 return {D,TI,EA,B,F0,k,beta,dP,dD,n,locked,a,L,da,stretch,reaction,endStiffness,pressureSlope,maxBend,peak,energy,Kaa};
}
const rows=[];
for(const beta of [-.00041,0,.00041])for(const F0 of [0,1.5])for(const k of [0,.02])for(const n of [1,2])for(const TI of [1,1.02,1.05,1.10])for(const [caseName,dP,dD] of [['pressure',40,0],['motion',0,-.9],['combined',40,-.9]]){rows.push({caseName,...model({beta,F0,k,n,TI,dP,dD})})}
const round=x=>Number(x.toPrecision(8));
const csv=[Object.keys(rows[0]).join(','),...rows.map(r=>Object.values(r).map(x=>typeof x==='number'?round(x):x).join(','))].join('\n')+'\n';
if(typeof module!=='undefined')module.exports={model,rows,csv};
