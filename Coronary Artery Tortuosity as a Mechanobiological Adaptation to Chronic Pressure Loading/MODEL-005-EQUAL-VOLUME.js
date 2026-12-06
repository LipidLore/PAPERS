// MODEL-005: equal reference wall volume allocation, passive local-ring screen.
// Inputs mm, N, mmHg; stresses kPa. Not global curved-solid equilibrium.
const R0=[1.35,1.59,1.91,2.25],Z0=1.044,D=30,conv=.133322368;
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
function geometry(kind,g){
 let R=R0.slice(),TI=1,extra=g*(R0[3]**2-R0[0]**2);
 if(kind==='axial')TI=1+g;
 else if(kind==='intimaIn')R[0]=Math.sqrt(R[0]**2-extra);
 else if(kind==='intimaOut'){for(let j=1;j<4;j++)R[j]=Math.sqrt(R[j]**2+extra)}
 else if(kind==='mediaOut'){for(let j=2;j<4;j++)R[j]=Math.sqrt(R[j]**2+extra)}
 else if(kind!=='none')throw Error('unknown strategy');
 if(!R.every(Number.isFinite))throw Error('invalid growth budget');
 return {R,TI,volumeRatio:TI*(R[3]**2-R[0]**2)/(R0[3]**2-R0[0]**2)};
}
function diff(lt,lz,p){const [mu,k1,k2,phi,rho]=p,c=Math.cos(phi*Math.PI/180)**2,s=1-c,lr=1/(lt*lz),i1=lt*lt+lz*lz+lr*lr-3,i4=Math.max(0,lt*lt*c+lz*lz*s-1),Q=(1-rho)*i1*i1+rho*i4*i4,e=Math.exp(Math.min(600,k2*Q)),w=mu+2*k1*e*(1-rho)*i1,v=4*k1*e*rho*i4;return [2*w*(lt*lt-lr*lr)+v*lt*lt*c,2*w*(lz*lz-lr*lr)+v*lz*lz*s]}
function section(P,lz,params,R,N=12){
 const rr=(a,x)=>Math.sqrt(a*a+(x*x-R[0]**2)/lz);
 const integr=(a,j,lo,hi,force=false)=>{let v=0,h=(hi-lo)/N;for(let i=0;i<N;i++){const x=lo+(i+.5)*h,r=rr(a,x),[th,z]=diff(r/x,lz,params[j]),dr=x/(lz*r)*h;v+=(force?Math.PI*(2*z-th)*r/1000:th/r)*dr}return v};
 const calc=(a,force=false)=>[0,1,2].reduce((s,j)=>s+integr(a,j,R[j],R[j+1],force),0);
 let lo=.5*R[0],hi=1.7*R[0];if(calc(lo)>P*conv||calc(hi)<P*conv)throw Error('pressure bracket');
 for(let i=0;i<36;i++){const m=(lo+hi)/2;if(calc(m)>P*conv)hi=m;else lo=m}
 const a=(lo+hi)/2,hoop=[],stress=[],radial=[];
 for(let j=0;j<3;j++){const x=(R[j]+R[j+1])/2,lt=rr(a,x)/x;let sr=-integr(a,j,x,R[j+1]);for(let m=j+1;m<3;m++)sr-=integr(a,m,R[m],R[m+1]);hoop.push(Math.log(lt));stress.push(sr+diff(lt,lz,params[j])[0]);radial.push(sr)}
 return {a,b:rr(a,R[3]),force:calc(a,true),pressure:calc(a)/conv,hoop,stress,radial}
}
function tangent(P,params,R,N){const b=section(P,Z0,params,R,N),p1=section(P+.1,Z0,params,R,N),p0=section(P-.1,Z0,params,R,N),z1=section(P,Z0*Math.exp(.0001),params,R,N),z0=section(P,Z0*Math.exp(-.0001),params,R,N),EA=(z1.force-z0.force)/.0002;return {...b,EA,beta:-(p1.force-p0.force)/(.2*EA)}}
function evaluate(frames,model,params,kind,g,motion,k=.02,N=12){
 const G=geometry(kind,g),{R,TI}=G,P0=frames[0].Ptm,b=tangent(P0,params,R,N),input={D,TI,EA:b.EA,ro:b.b,ri:b.a,F0:b.force,beta:b.beta,k,n:1};
 const mp=model({...input,dP:1,dD:0}),md=model({...input,dP:0,dD:1});
 const a=mp.a,rMid=(b.a+b.b)/2,q=Math.PI,sites=[0,.25,.5,.75,1],angles=[0,Math.PI/2,Math.PI,3*Math.PI/2];
 let loc=sites.flatMap(u=>angles.map(phi=>{const c=q*Math.cos(q*u),s=Math.hypot(D,a*c),v=-q*q*Math.sin(q*u);return {phi,kd:v*a*(1/s**3-3*D*D/s**5),ka:v*D*(1/s**3-3*a*a*c*c/s**5),hoop:[[],[],[]],stress:[[],[],[]],radial:[[],[],[]]}}));
 let forces=[],res=[],radius=[],TIframes=[],err=0,minZ=Infinity,maxZ=-Infinity;
 for(const f of frames){const dp=f.Ptm-P0,dd=-D*motion*f.g,da=mp.da*dp+md.da*dd,eps=mp.stretch*dp+md.stretch*dd+b.beta*dp,cache=new Map();
 const get=e=>{const lz=Z0*Math.exp(e),key=lz.toFixed(9);minZ=Math.min(minZ,lz);maxZ=Math.max(maxZ,lz);if(!cache.has(key))cache.set(key,section(f.Ptm,lz,params,R,N));const w=cache.get(key);err=Math.max(err,Math.abs(w.pressure-f.Ptm));return w};
 const center=get(eps);forces.push(mp.reaction*dp+md.reaction*dd);radius.push(center.a);const L=mp.L*Math.exp(eps);res.push(L/center.a**4);TIframes.push(L/(D+dd));
 for(const l of loc){const w=get(eps-rMid*Math.cos(l.phi)*(l.kd*dd+l.ka*da));for(let j=0;j<3;j++){l.hoop[j].push(100*w.hoop[j]);l.stress[j].push(w.stress[j]);l.radial[j].push(w.radial[j])}}
 }
 const range=a=>Math.max(...a)-Math.min(...a),r={kind,g,motion,k,TI,volumeRatio:G.volumeRatio,EA:b.EA,beta:b.beta,forceRange:range(forces),meanResistance:mean(res),minRadius:Math.min(...radius),maxTI:Math.max(...TIframes),minZ,maxZ,pressureError:err};
 for(let j=0;j<3;j++){const name=['intima','media','adventitia'][j];r[name+'HoopMeanRange']=mean(loc.map(l=>range(l.hoop[j])));r[name+'HoopMaxRange']=Math.max(...loc.map(l=>range(l.hoop[j])));r[name+'StressMeanRange']=mean(loc.map(l=>range(l.stress[j])));r[name+'StressMax']=Math.max(...loc.flatMap(l=>l.stress[j]));r[name+'RadialCompressionMax']=-Math.min(...loc.flatMap(l=>l.radial[j]))}
 return r
}
function run(wall,hydro,model,{stride=80,N=12}={}){
 const H={normal:hydro(),high:hydro({Pa0:100,amp:60})},rows=[],errors=[];
 function add(id,load,motion,kind,g){try{rows.push({id,load,...evaluate(H[load].out.filter((_,i)=>i%stride===0),model,wall.sets[id],kind,g,motion,.02,N)})}catch(e){errors.push({id,load,motion,kind,g,error:String(e)})}}
 const kinds=['axial','intimaIn','intimaOut','mediaOut'];
 for(const load of ['normal','high'])for(const motion of [0,.03]){add(0,load,motion,'none',0);for(const g of [.05,.1,.15])for(const kind of kinds)add(0,load,motion,kind,g)}
 for(let id=1;id<wall.sets.length;id++){add(id,'high',.03,'none',0);for(const kind of kinds)add(id,'high',.03,kind,.1)}
 for(const r of rows){const b=rows.find(x=>x.id===r.id&&x.load===r.load&&x.motion===r.motion&&x.kind==='none');r.resistanceRatio=r.meanResistance/b.meanResistance;r.intimaHoopRatio=r.intimaHoopMeanRange/b.intimaHoopMeanRange;r.intimaPeakRatio=r.intimaHoopMaxRange/b.intimaHoopMaxRange}
 return {rows,errors}
}
const csv=rows=>[Object.keys(rows[0]).join(','),...rows.map(r=>Object.values(r).join(','))].join('\n')+'\n';
if(typeof module!=='undefined')module.exports={geometry,section,tangent,evaluate,run,csv};
