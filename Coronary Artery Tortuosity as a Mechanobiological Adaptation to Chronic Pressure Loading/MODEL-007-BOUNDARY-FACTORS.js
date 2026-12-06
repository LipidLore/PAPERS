// MODEL-007: factorial mammary/coronary boundary-condition experiment.
// Van Andel unloaded dimensions; common hypothetical LAD-derived material law.
// Native IMA-specific layered mechanics and support are not measured here.
const D=30,Z=1.044,avg=a=>a.reduce((s,v)=>s+v,0)/a.length,range=a=>Math.max(...a)-Math.min(...a);
function radii(type){const [od,h]=type==='coronary'?[3.54,.89]:[3.28,.71],a=od/2-h;return [a,a+h*.24/.9,a+h*.56/.9,od/2]}
function calc(frames,model,section,params,opt){
 const {geom,motion,k,TI,phase=0,stiffness=1,epicardial=0,relief=0,N=12}=opt,R=radii(geom),p=params.map(x=>[x[0]*stiffness,x[1]*stiffness,...x.slice(2)]);
 const press=f=>f.Ptm-epicardial*f.g;
 const P0=press(frames[0]),b=section(P0,Z,p,R,N),EA=(section(P0,Z*Math.exp(.0001),p,R,N).force-section(P0,Z*Math.exp(-.0001),p,R,N).force)/.0002,beta=-(section(P0+.1,Z,p,R,N).force-section(P0-.1,Z,p,R,N).force)/(.2*EA);
 // relief is fraction of free pressure-driven axial displacement accommodated by anchors.
 // not a measured IMA mobility. This is separate from lateral support k.
 const input={D,TI,EA,ro:b.b,ri:b.a,F0:b.force,beta,k,n:1},mp=model({...input,dP:1,dD:0}),md=model({...input,dP:0,dD:1});
 const q=Math.PI,a=mp.a,rMid=(b.a+b.b)/2,sites=[0,.25,.5,.75,1],angles=[0,Math.PI/2,Math.PI,3*Math.PI/2];
 let loc=sites.flatMap(u=>angles.map(phi=>{const c=q*Math.cos(q*u),s=Math.hypot(D,a*c),v=-q*q*Math.sin(q*u);return {phi,kd:v*a*(1/s**3-3*D*D/s**5),ka:v*D*(1/s**3-3*a*a*c*c/s**5),hoop:[[],[],[]],stress:[[],[],[]]}}));
 let forces=[],res=[],errors=[],pres=[],axial=[],peaks=[];
 for(const f of frames){let t=((f.phase-phase)%1+1)%1,g=t<.35?Math.sin(Math.PI*t/.35)**2:0;const P=press(f),dp=P-P0,dd=-D*motion*g+D*relief*beta*dp,da=mp.da*dp+md.da*dd,eps=mp.stretch*dp+md.stretch*dd+beta*dp,cache=new Map();
 const get=e=>{const lz=Z*Math.exp(e),key=lz.toFixed(9);if(!cache.has(key))cache.set(key,section(P,lz,p,R,N));const w=cache.get(key);errors.push(Math.abs(w.pressure-P));return w};
 const center=get(eps);forces.push(mp.reaction*dp+md.reaction*dd);res.push(mp.L*Math.exp(eps)/center.a**4);pres.push(P);axial.push(eps);
 for(const l of loc){const e=eps-rMid*Math.cos(l.phi)*(l.kd*dd+l.ka*da),w=get(e);for(let j=0;j<3;j++){l.hoop[j].push(100*w.hoop[j]);l.stress[j].push(w.stress[j])}}
 }
 const out={...opt,P0,pressureRange:range(pres),EA,beta,F0:b.force,forceRange:range(forces),axialRange:100*range(axial),resistanceIndex:avg(res),pressureError:Math.max(...errors)};
 for(let j=0;j<3;j++){const l=['inner','middle','outer'][j];out[l+'MeanHoop']=avg(loc.map(x=>range(x.hoop[j])));out[l+'MaxHoop']=Math.max(...loc.map(x=>range(x.hoop[j])));out[l+'MeanStress']=avg(loc.map(x=>range(x.stress[j])))}
 return out;
}
function run(hydro,model,section,params,{stride=40,N=12}={}){
 const H={};for(const load of ['normal','high'])for(const bed of ['runoff','compressed'])H[load+bed]=hydro({...load==='high'?{Pa0:100,amp:60}:{},...bed==='runoff'?{distalGain:0,PextMax:0}:{}}).out.filter((_,i)=>i%stride===0);
 const rows=[],errors=[];
 function add(opt){try{rows.push(calc(H[opt.load+opt.bed],model,section,params,{...opt,N}))}catch(e){errors.push({opt,error:String(e)})}}
 for(const load of ['normal','high'])for(const bed of ['runoff','compressed'])for(const geom of ['mammary','coronary'])for(const motion of [0,.03])for(const k of [.002,.02])for(const TI of [1,1.05])add({group:'factorial',load,bed,geom,motion,k,TI});
 for(const bed of ['runoff','compressed'])for(const geom of ['mammary','coronary'])for(const stiffness of [.5,1,2])for(const relief of [0,.5,1])for(const TI of [1,1.05])add({group:'mobility-material',load:'high',bed,geom,motion:0,k:.002,TI,stiffness,relief});
 for(const phase of [-.1,0,.1])for(const epicardial of [0,10])for(const TI of [1,1.05])add({group:'phase-external',load:'high',bed:'compressed',geom:'coronary',motion:.03,k:.02,TI,phase,epicardial});
 return {rows,errors};
}
function csv(rows){const keys=[...new Set(rows.flatMap(r=>Object.keys(r)))];return [keys.join(','),...rows.map(r=>keys.map(k=>r[k]??'').join(','))].join('\n')+'\n'}
if(typeof module!=='undefined')module.exports={radii,calc,run,csv};
