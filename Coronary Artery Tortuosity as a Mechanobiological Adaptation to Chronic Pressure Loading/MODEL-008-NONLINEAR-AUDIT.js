// MODEL-008: nonlinear axial-force audit of constrained growth, with exact sinusoidal geometry.
// Still a reduced-order passive, quasi-static model; no full 3D curved-wall equilibrium.
const D0=30,Z0=1.044,P0=80;
function forceTable(P,params,section,{nz=81,N=12,zmin=.75,zmax=1.13}={}){
 const z=Array.from({length:nz},(_,i)=>zmin+(zmax-zmin)*i/(nz-1)),F=z.map(x=>section(P,x,params,N).force),U=[0];
 for(let i=1;i<z.length;i++)U.push(U[i-1]+.5*(F[i-1]+F[i])*(z[i]-z[i-1]));
 function at(x){if(x<zmin||x>zmax)return null;let i=Math.min(nz-2,Math.floor((x-zmin)/(zmax-zmin)*(nz-1))),d=x-z[i],s=(F[i+1]-F[i])/(z[i+1]-z[i]);return {F:F[i]+s*d,U:U[i]+F[i]*d+.5*s*d*d}}
 return {at,z,F}
}
function shape(D,a,n,N=80){let L=0,I=0,q=n*Math.PI/D;for(let i=0;i<N;i++){const x=D*(i+.5)/N,v=a*q*Math.cos(q*x),w=-a*q*q*Math.sin(q*x),s=Math.sqrt(1+v*v);L+=s*D/N;I+=w*w/s**5*D/N}return {L,I}}
function equilibrium({P,D,g,k,B,table,Nshape=80}){
 const ref=D0/Z0*(1+g),straight=table.at(D/ref);if(!straight)return {status:'outside table'};
 const U=(amp,n)=>{const s=shape(D,amp,n,Nshape),v=table.at(s.L/ref);return {...s,z:s.L/ref,F:v?.F??NaN,E:v?ref*(v.U-straight.U)+.5*B*s.I+k*D*amp*amp/4:Infinity}};
 let best={...U(0,1),amp:0,n:0},C=Infinity;
 for(let n=1;n<=6;n++){const q=n*Math.PI/D;C=Math.min(C,B*q*q+k/(q*q));const max=.5*D/n,step=max/70;let index=0,e=0;for(let j=1;j<=70;j++){const v=U(j*step,n).E;if(v<e){e=v;index=j}}
 let lo=Math.max(0,(index-1)*step),hi=Math.min(max,(index+1)*step);for(let i=0;i<32;i++){const x=lo+(hi-lo)/3,y=hi-(hi-lo)/3;if(U(x,n).E<U(y,n).E)hi=y;else lo=x}
 const amp=(lo+hi)/2,v=U(amp,n);if(v.E<best.E-1e-8)best={...v,amp,n};}
 return {status:'ok',P,D,g,k,TI:best.L/D,n:best.n,z:best.z,F:best.F,straightF:straight.F,C,stability:straight.F+C,E:best.E,maxSlope:best.n*Math.PI*best.amp/D}
}
function run(wall,hydro,old,{nz=81,N=12,stride=100,Nshape=80}={}){
 const p=old.parameters(wall),rows=[],checks=[],staticRows=[];
 for(const load of ['normal','high']){
 const frames=hydro(load==='high'?{Pa0:100,amp:60}:{}).out.filter((_,i)=>i%stride===0);
 const data=frames.map(f=>({f,table:forceTable(f.Ptm,wall.sets[0],wall.section,{nz,N})}));
 for(const k of [.002,.02])for(const motion of [0,.03])for(const g of [0,.05,.1,.15,.2]){
 const r=data.map(({f,table})=>equilibrium({P:f.Ptm,D:D0*(1-motion*f.g),g,k,B:p.B,table,Nshape}));
 if(r.some(x=>x.status!=='ok'))throw Error('domain failure');
 const lin=frames.map(f=>old.equilibrium({...p,P:f.Ptm,D:D0*(1-motion*f.g),g:Math.log1p(g),k}));
 rows.push({load,k,motion,g,maxTI:Math.max(...r.map(x=>x.TI)),minTI:Math.min(...r.map(x=>x.TI)),buckledFraction:r.filter(x=>x.n>0).length/r.length,minStability:Math.min(...r.map(x=>x.stability)),maxSlope:Math.max(...r.map(x=>x.maxSlope)),linearMaxTI:Math.max(...lin.map(x=>x.TI)),linearMinTI:Math.min(...lin.map(x=>x.TI)),linearFraction:lin.filter(x=>x.n>0).length/lin.length})}
 }
 // Direct force criterion at static baseline for all human parameter sets.
 for(let id=0;id<wall.sets.length;id++){const pars=wall.sets[id],b=wall.tangent(P0,Z0,pars,24),B=b.EA*(b.a*b.a+b.b*b.b)/4;
 for(const k of [.002,.02]){let C=Infinity;for(let n=1;n<=6;n++){let q=n*Math.PI/D0;C=Math.min(C,B*q*q+k/(q*q))}let roots=[],prev=null;
 for(let i=0;i<=100;i++){const g=i*.003,v=wall.section(P0,Z0/(1+g),pars,12).force+C;if(prev&&prev.v>0&&v<=0){let l=prev.g,h=g;for(let j=0;j<25;j++){let m=(l+h)/2;if(wall.section(P0,Z0/(1+m),pars,12).force+C>0)l=m;else h=m}roots.push((l+h)/2)}prev={g,v}}
 staticRows.push({id,k,EA:b.EA,beta:b.beta,F0:b.force,B,linearCritical:Math.expm1((b.force+C)/b.EA),nonlinearCritical:roots[0]??null,initiallyUnstable:b.force+C<=0,roots:roots.length})}}
 // Convergence near onset: compare interpolation, integration and geometric resolution together.
 for(const P of [80,120,160])for(const g of [.05,.1,.15]){const args={P,D:30,g,k:.002,B:p.B};const c=equilibrium({...args,table:forceTable(P,wall.sets[0],wall.section,{nz:81,N:12}),Nshape:80}),f=equilibrium({...args,table:forceTable(P,wall.sets[0],wall.section,{nz:161,N:24}),Nshape:160});checks.push({P,g,coarse:c.TI,fine:f.TI,difference:Math.abs(c.TI-f.TI),modeAgreement:c.n===f.n})}
 return {rows,staticRows,checks,p}
}
function csv(rows){const keys=Object.keys(rows[0]);return [keys.join(','),...rows.map(r=>keys.map(k=>r[k]??'').join(','))].join('\n')+'\n'}
if(typeof module!=='undefined')module.exports={forceTable,shape,equilibrium,run,csv};
