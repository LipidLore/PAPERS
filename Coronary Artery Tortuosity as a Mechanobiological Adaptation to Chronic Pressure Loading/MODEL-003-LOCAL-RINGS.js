// Local-ring screening surrogate, not a 3D curved tube equilibrium.
function run(wall,model,hydro,{step=40,N=12}={}){
 const h=hydro(),frames=h.out.filter((_,i)=>i%step===0),P0=frames[0].Ptm,z0=1.044,rows=[],checks=[];
 const sites=[0,.25,.5,.75,1],angles=[0,Math.PI/2,Math.PI,3*Math.PI/2];
 for(let id=0;id<wall.sets.length;id++){
 const params=wall.sets[id],b=wall.tangent(P0,z0,params,N);
 for(const TI of [1,1.05])for(const motion of [0,.03]){
 let p={D:30,TI,EA:b.EA,ro:b.b,ri:b.a,F0:b.force,beta:b.beta,k:.02,n:1};
 let mp,md;try{mp=model({...p,dP:1,dD:0});md=model({...p,dP:0,dD:1})}catch(e){rows.push({id,TI,motion,status:String(e)});continue}
 const s0=wall.section(P0,z0,params,N),rMid=(b.a+b.b)/2,range=sites.flatMap(u=>angles.map(phi=>({u,phi,min:[0,0,0],max:[0,0,0],sys:[0,0,0]})));
 let reactions=[],minZ=Infinity,maxZ=-Infinity,sysG=-1,sysFrame,err=0,failed=false;
 for(const f of frames){const dp=f.Ptm-P0,dd=-30*motion*f.g,da=mp.da*dp+md.da*dd,eps=mp.stretch*dp+md.stretch*dd+b.beta*dp;reactions.push(mp.reaction*dp+md.reaction*dd);const isSys=f.g>sysG;if(isSys){sysG=f.g;sysFrame=f;}
 // Solve each unique local axial stretch; treat each site/azimuth as an independent local axisymmetric ring.
 const cache=new Map();
 for(const loc of range){const q=Math.PI,u=loc.u,a=mp.a,c=q*Math.cos(q*u),s=Math.hypot(30,a*c),v=-q*q*Math.sin(q*u),kd=v*a*(1/s**3-3*30*30/s**5),ka=v*30*(1/s**3-3*a*a*c*c/s**5);const e=eps-rMid*Math.cos(loc.phi)*(kd*dd+ka*da),lz=z0*Math.exp(e);minZ=Math.min(minZ,lz);maxZ=Math.max(maxZ,lz);const key=lz.toFixed(9);let w=cache.get(key);if(!w){try{w=wall.section(f.Ptm,lz,params,N)}catch(e){failed=true;break}cache.set(key,w);}err=Math.max(err,Math.abs(w.pressure-f.Ptm));for(let j=0;j<3;j++){const v=100*(w.hoop[j]-s0.hoop[j]);loc.min[j]=Math.min(loc.min[j],v);loc.max[j]=Math.max(loc.max[j],v);if(isSys)loc.sys[j]=v}}
 if(failed)break;
 }
 if(failed){rows.push({id,TI,motion,status:'section root failure'});continue}
 const mean=(arr)=>arr.reduce((s,x)=>s+x,0)/arr.length;
 const r={id,TI,motion,status:'ok',EA:b.EA,beta:b.beta,F0:b.force,referencePressure:P0,minZ,maxZ,forceRange:Math.max(...reactions)-Math.min(...reactions),pressureError:err};
 for(let j=0;j<3;j++){let layer=['intima','media','adventitia'][j];r[layer+'MeanRange']=mean(range.map(x=>x.max[j]-x.min[j]));r[layer+'MaxRange']=Math.max(...range.map(x=>x.max[j]-x.min[j]));r[layer+'SysMean']=mean(range.map(x=>x.sys[j]));}
 rows.push(r);
 }
 }
 return rows
}
if(typeof module!=='undefined')module.exports={run};
