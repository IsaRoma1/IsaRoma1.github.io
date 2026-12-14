import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const pi=Math.PI,sin=Math.sin,cos=Math.cos, V=(...v)=>new T.Vector3(...v), clamp=(x)=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
let renderer
function layer(parent){const q=new T.Group();parent.add(q);return q}
function tex(url){const t=new T.TextureLoader().load(url); t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function pattern(w,h,create){
 const canv=document.createElement('canvas');canv.width=w;canv.height=h; create(canv.getContext('2d'),w,h)
 const t=new T.CanvasTexture(canv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
}
function kit(scene){
 const mat=new Map(),parts=new Map(),box=new T.BoxGeometry(),sphere=new T.IcosahedronGeometry(.5,1),cylinder=new T.CylinderGeometry(.5,.5,1,16),round=new RoundedBoxGeometry(1,1,1,3,.07)
 function m(col){if(col.isMaterial)return col;if(mat.has(col))return mat.get(col)
 const material=new T.MeshStandardMaterial({color:col,roughness:.65,metalness:.1});mat.set(col,material);return material}
 function one(root,g,c,x,y,z,w=1,h=1,d=1){
  const a=new T.Mesh(g,m(c));a.position.set(x,y,z);a.scale.set(w,h,d);a.castShadow=a.receiveShadow=true;root.add(a);return a
 }
 const block=(root,c,...a)=>one(root,box,c,...a)
 function line(root,a,b,w,col){let u=V(...a),v=V(...b),mid=u.clone().lerp(v,.5);let q=one(root,cylinder,col,...mid.toArray(),w,u.distanceTo(v),w);q.quaternion.setFromUnitVectors(V(0,1,0),v.sub(u).normalize());return q}
 function batch(root,geo,c,x,y,z,w,h,d,ry=0,rx=0){
  if(!parts.has(root))parts.set(root,new Map());let map=parts.get(root)
  const mat=m(c),key=geo.uuid+mat.uuid
  if(!map.has(key))map.set(key,{geo,mat,items:[]})
  let a=new T.Object3D();a.position.set(x,y,z);a.scale.set(w,h,d);a.rotation.set(rx,ry,0,'YXZ');a.updateMatrix();map.get(key).items.push(a.matrix)
 }
 function commit(){for(const [root,map] of parts)for(const {geo,mat,items} of map.values()){
 let mesh=new T.InstancedMesh(geo,mat,items.length);items.forEach((v,i)=>mesh.setMatrixAt(i,v));mesh.castShadow=mesh.receiveShadow=true;root.add(mesh)}parts.clear()}
 function pipe(root,pts,w,material){let curve=new T.CatmullRomCurve3(pts.map(a=>V(...a)));let o=one(root,new T.TubeGeometry(curve,64,w,12,false),material,0,0,0);o.castShadow=false;return o}
 return {one,block,line,batch,commit,box,sphere,cylinder,round,pipe}
}
function groundMap(){
 return pattern(2048,2048,(g,w,h)=>{
 let k=w/105; g.scale(k,k);g.translate(52.5,52.5)
 g.fillStyle='#283948';g.fillRect(-53,-53,106,106)
 g.fillStyle='#a5afa9';g.fillRect(-42,-42,84,84)
 g.lineWidth=.035;g.strokeStyle='#7d8f8e'
 for(let i=-42;i<43;i+=1){g.beginPath();g.moveTo(-42,i);g.lineTo(42,i);g.moveTo(i,-42);g.lineTo(i,42);g.stroke()}
 for(let j=0;j<4;j++){g.save();g.rotate(j*pi/2);g.strokeStyle='#718896';g.lineWidth=.18;g.setLineDash([1.5,1.4]);g.beginPath();g.moveTo(-41,48);g.lineTo(41,48);g.stroke();g.setLineDash([]);g.fillStyle='#efffff';g.fillRect(-42.3,42,84.6,.24)
 if(j<2){g.font='600 3.2px Arial';g.fillStyle='#283948';g.fillRect(-20,44.5,40,6.6);g.fillStyle='#f8fcff';g.textAlign='center';g.fillText(j===0?'проспект Ленина':'улица 8 Марта',0,48.8)}
 for(let i=0;i<8;i++){g.fillStyle='#9fb0b4';g.fillRect(39.2,43+i*1.1,2.4,.62)}g.restore()}
 g.fillStyle='#69835a';g.beginPath();g.roundRect(-38,-38,76,76,6);g.fill()
 for(let n=0;n<3;n++){g.strokeStyle=n===2?'#9ca795':'#ddceba';g.lineWidth=n===2?1.8:3.3;g.beginPath()
 if(n===0){g.moveTo(-41,26);g.bezierCurveTo(-14,28,2,7,40,21)}
 if(n===1){g.moveTo(1,-38);g.bezierCurveTo(10,-3,-18,2,1,41)}
 if(n===2){g.ellipse(0,3,17,14,.2,0,2*pi)}g.stroke()}
 g.fillStyle='#c39865';g.beginPath();g.arc(-9,3,5,0,2*pi);g.fill()
 for(let t of [[0,-26,45,14],[-27,2,14,32],[26,-4,14,27]]){g.fillStyle='#2e3942';g.fillRect(t[0]-t[2]/2-1,t[1]-t[3]/2-1,t[2]+2,t[3]+2)}
 })
}
function sitePlan(){
 return pattern(2048,2048,(g,w,h)=>{
 const scale=w/105
 g.scale(scale,scale);g.translate(52.5,52.5)
 g.fillStyle='#132738';g.fillRect(-53,-53,106,106)
 const line=(x,y,x2,y2,t=.1,c='#72bad8')=>{g.strokeStyle=c;g.lineWidth=t;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}
 const note=(s,x,y,sz=2.2,c='#dff6ff')=>{g.fillStyle=c;g.font='600 '+sz+'px Arial';g.textAlign='center';g.fillText(s,x,y)}
 const dim=(x,y,l)=>{line(x,y,x+l,y,.23,'#74f9d1');for(let i of [x,x+l]){line(i,y-1.6,i,y+2,.16,'#7cfdda');line(i-.65,y+.7,i+.65,y-.7,.32,'#7cfdda')}
 note(l+' м',x+l*.5,y-1,2.7,'#8effdc')}
 for(let i=-50;i<=50;i+=1){let col=i%5?'#1a3549':'#2b495e';line(i,-53,i,53,.13,col);line(-53,i,53,i,.13,col)}
 for(let i of [-39,39]){line(i,-39,i,39,.32);line(-39,i,39,i,.32)}
 g.lineWidth=.21;g.strokeStyle='#88c8cd';g.setLineDash([.74,.44]);g.strokeRect(-42,-42,84,84);g.setLineDash([])
 for(let i=0;i<2;i++){g.save();g.rotate(i*pi/2);for(let z of [43,50])line(-42,z,42,z,.28)
  note(i?'улица 8 Марта':'проспект Ленина',0,48,3.8);g.restore()}
 function tower(x,z,len,angle,apart){
 g.save();g.translate(x,z);g.rotate(angle);g.fillStyle='#294760';g.fillRect(-len/2,-7,len,14)
 g.lineWidth=.5;g.strokeStyle='#ebf5f6';g.strokeRect(-len/2,-7,len,14)
 for(let j of [-1,1]){line(-len/2,1.3*j,len/2,1.3*j,.37,'#b4d7f0')
 for(let i=0;i<apart;i++){
 let u=-len/2+i*len/apart,span=len/apart
 line(u,7*j,u,1.3*j,.37,'#cae6ef')
 line(u+2,1.3*j,u+2,4.7*j,.2);line(u+2,4.7*j,u+3.46,4.7*j,.22)
 line(u+span*.43,7*j,u+span*.76,7*j,.64,'#4e8ea3')
 line(u+span-1.55,1.3*j,u+span-.5,1.3*j,.48,'#294760')}}
 g.fillStyle='#387080';g.fillRect(-2.2,-2.5,4.4,5)
 for(let j=-1.9;j<2;j+=.55)line(-1.6,j,1.6,j,.124,'#ddf8fb')
 dim(-len/2,-10.5,len);g.restore()}
 tower(0,-26,45,0,6);tower(-27,2,32,-pi/2,4);tower(26,-4,27,pi/2,4)
 for(let i of [-1.6,1.6]){g.beginPath();g.moveTo(-38,26+i);g.bezierCurveTo(-14,28+i,2,7+i,38,21+i);g.strokeStyle='#7ed6cc';g.lineWidth=.26;g.stroke()
 g.beginPath();g.moveTo(i,-18);g.bezierCurveTo(10+i,-3,-18+i,2,i,38);g.stroke()}
 for(let j=0;j<52;j++){let v=j*2.39,x=Math.cos(v)*(j<32?15:32),z=Math.sin(v)*(j<32?13:8)+(j<32?0:29)
 if(j>=32&&Math.abs(z-23)<4||Math.abs(x)<4)continue
 g.beginPath();g.arc(x,z,1.12+(j%3)*.33,0,pi*2);g.strokeStyle='#79b795';g.lineWidth=.23;g.stroke()}
 g.beginPath();g.arc(-9,3,5,0,pi*2);g.strokeStyle='#a2e3bf';g.stroke()
 g.lineWidth=.27;g.strokeRect(-11,1,4,3);note('Двор',6,5,3.1)
 line(32,-27,32,-36,.35,'#c7e9f4');line(32,-36,30.5,-32,.31,'#c7e9f4');line(32,-36,33.5,-32,.31,'#c7e9f4');note('С',32,-37,2.9)
 })
}

function district(scene,camera,sun,mode,asset){
 const {one,block,line,batch,commit,box,sphere,cylinder,round,pipe}=kit(scene),root=layer(scene),floor=layer(root)
 const atlas=tex(asset('arch'));atlas.repeat.set(.409,.337);atlas.offset.set(.543,.608)
 const stone=new T.MeshStandardMaterial({color:'#e4d7bd',roughness:.57,metalness:.12})
 const frame='#2b3441', brass='#a38c64', lamp=new T.MeshBasicMaterial({color:'#ffe2a1'})
 const facade=new T.MeshStandardMaterial({map:atlas,roughness:.31,metalness:.18,color:'#e6effc',emissive:'#ffe4bf',emissiveMap:atlas,emissiveIntensity:.31})
 const pad=one(floor,new RoundedBoxGeometry(105,2.7,105,4,1.3),'#283a4a',0,-1.47,0)
 const ground=one(floor,new T.PlaneGeometry(105,105),new T.MeshStandardMaterial({map:groundMap(),roughness:.86}),0,0,0);ground.rotation.x=-pi/2;ground.castShadow=false
 const inst=(...a)=>batch(floor,box,...a)
 for(let i=0;i<4;i++){const edge=layer(floor);edge.rotation.y=i*pi/2;block(edge,new T.MeshBasicMaterial({color:'#7aefe4'}),0,-1.25,52.5,102,.14,.12)}
 const towers=[]
 for(let [x,z,w,d,n] of [[0,-26,45,14,12],[-27,2,14,32,9],[26,-4,14,27,7]]){
  const g=layer(root);g.position.set(x,.03,z);towers.push(g)
  const h=n*3.1,side=(a,b,rot)=>{
    let f=layer(g);f.rotation.y=rot
    const part=(...p)=>batch(f,box,...p)
    one(f,new T.PlaneGeometry(a,h),facade,0,h/2,b/2+.03)
    let bays=Math.max(3,Math.round(a/4.5))
    for(let i=0;i<=bays;i++){
     let u=-a/2+a*i/bays;part(stone,u,h/2,b/2+.15,.52,h,.62)
     part(brass,u+.22,h/2,b/2+.46,.055,h,.055)
     if(i%2==0)part(lamp,u-.18,h/2,b/2+.48,.05,h,.05)
    }
    for(let i=1;i<=n;i++){part(frame,0,3.1*i,b/2+.23,a,.23,.7)
     if(i<n){part(frame,0,3.1*i+1,b/2+.5,a,.075,.075)
      for(let j=0;j<bays*3;j++)part(frame,-a/2+j*a/(bays*3),3.1*i+.55,b/2+.49,.04,.9,.04)}
    }
    part(stone,0,h+.25,b/2+.2,a+.85,.38,1.2);part(lamp,0,h-.2,b/2+.48,a,.09,.08)
  }
  block(g,frame,0,h/2,0,w-.05,h,d-.05)
  side(w,d,0);side(d,w,pi/2);side(w,d,pi);side(d,w,-pi/2)
  block(g,'#89939a',0,h+.08,0,w-.6,.2,d-.6)
  block(g,stone,0,h+1.25,0,w*.34,2.25,d*.26)
  block(g,frame,0,h+2.42,0,w*.34+.3,.23,d*.26+.3)
  for(let i=0;i<4;i++){let px=(i-1.5)*1.25
   batch(g,box,'#c7cdce',px,h+.65,3,.96,1,1.16);batch(g,cylinder,frame,px,h+1.2,3,.7,.15,.7)}
  block(g,frame,0,3.04,d/2+.94,Math.min(w-1,8),.28,3.6)
 }
 let seed=361;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 const green=['#456a44','#659048','#88a657','#a4b559','#5c8053']
 for(let i=0;i<212;i++){
  let x=rand()*77-38,z=rand()*77-38
  if((Math.abs(x)<25&&z<-17)||(x<-17&&z>-17&&z<21)||(x>16&&z>-20&&z<13)||Math.abs(x)<4||Math.abs(z-21)<4||(x+9)**2+(z-3)**2<32)continue
  let sz=1.6+rand()*3.5
  batch(floor,cylinder,'#533f32',x,sz*.37,z,.23,sz*.76,.23)
  for(let j=0;j<13;j++){let ang=j*2.4,r=sz*.31*Math.sqrt(rand()),s=sz*(.27+rand()*.28)
    batch(floor,sphere,green[Math.floor(rand()*green.length)],x+cos(ang)*r,sz*.74+rand()*sz*.45,z+sin(ang)*r,s,s*1.25,s,ang,rand())}
 }
 for(let i=0;i<14;i++){let t=i*1.73;let a=Math.cos(t)*6,b=Math.sin(t)*6;batch(floor,cylinder,'#af8654',-9+a*.51,1.1,3+b*.51,.17,2.2,.17)}
 for(let i=0;i<24;i++){let side=i%4,car=layer(floor);car.rotation.y=side*pi/2;let x=-34+Math.floor(i/4)*12.6
 if(side<2&&Math.abs(x)<21)continue
 const z=44.6+rand()*.3
 batch(car,round,['#c3d2dc','#233446','#c0724b'][i%3],x,.64,z,4.2,.88,1.9);batch(car,round,'#21313e',x-.15,1.2,z,2.45,.61,1.77)}
 commit()
 const blueprint=mode==='build'?one(root,new T.PlaneGeometry(105,105),new T.MeshBasicMaterial({map:sitePlan(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetUnits:-2}),0,5.2,0):null
 if(blueprint){blueprint.rotation.x=-pi/2;blueprint.castShadow=blueprint.receiveShadow=false}
 const wind=layer(root),trails=[]
 for(let i=0;i<19;i++){const z=-17+i*2.2
 const pts=[[-49,5,z],[-39,6,z-1],[-29,17+11*cos(i*.08),z-8],[-15,18,z-6],[1,8,z+1],[16,8,z+10],[26,12,z+14],[48,7,z+17]]
 const c=new T.CatmullRomCurve3(pts.map(p=>V(...p)))
 let g=new T.BufferGeometry().setFromPoints(c.getPoints(108)),m=new T.LineDashedMaterial({color:i%4?'#8beeff':'#edffff',dashSize:6,gapSize:4,transparent:true,opacity:.8})
 let l=new T.Line(g,m);l.computeLineDistances();wind.add(l);trails.push(l)
 }
 const points=trails.map((l,i)=>[0,1,2].map(j=>{
 let q=one(wind,sphere,new T.MeshBasicMaterial({color:i%3?'#7feafc':'#f2ffff',transparent:true,opacity:.88}),0,0,0,.81,.81,.81);q.castShadow=false;return q}))
 let yaw=.59,pitch=.65
 const look=(y,a,b,d)=>{camera.position.set(d*cos(b)*sin(a),y+d*sin(b),d*cos(b)*cos(a));camera.lookAt(0,y,0)}
 sun.shadow.camera.left=sun.shadow.camera.bottom=-79;sun.shadow.camera.right=sun.shadow.camera.top=79;sun.shadow.camera.far=340;sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.09
 return (t,state)=>{
  const land=mode==='land',automatic=state.angle==null,ph=t%23
  const view=automatic?(ph<2.8?0:ph<7.7?1:2):state.angle
  let k1=automatic?smooth((ph-2.45)/2.4):view>0?1:0,k2=automatic?smooth((ph-7)/2.5):view===2?1:0
  if(automatic&&ph>20){k1=k2=1-smooth((ph-20)/3)}
  const turn=automatic?Math.max(0,ph-7)*.21:0
  if(land){yaw=.45+(state.yaw||0);pitch=.88;look(6,yaw,pitch,154)}
  else{yaw=k2*turn+(state.yaw||0)+(automatic?0:k2*.59);pitch=1.569-(1.4*k1)+.46*k2;look(k1*14,yaw,pitch,142-39*k1+50*k2)}
  const seasonal=pi*((t%14)/14)
  sun.position.set(land?112*cos(seasonal):55,land?27+sin(seasonal)*104:94,land?45+42*sin(seasonal):65)
  const shift=land&&state.alt?1:0
  towers[2].rotation.y=shift?-.48:0;towers[2].position.z=-4+shift*8
  towers.forEach((q,i)=>q.scale.y=land?1:.004+.996*(automatic?smooth((ph-1.75-i*.42)/2.75)*(1-smooth((ph-20)/2.8)):k1))
  if(blueprint){const a=1-smooth(k1*2.85);blueprint.visible=a>.001;blueprint.material.opacity=a;blueprint.position.y=5.8+a*.6;floor.visible=a<.999;towers.forEach(q=>q.visible=a<.999)}
  wind.visible=land&&state.wind
  if(wind.visible)trails.forEach((a,i)=>{const p=a.geometry.attributes.position
  if(!p.src)p.src=p.array.slice()
  if(p.alt!==shift){p.alt=shift;for(let j=0;j<p.count;j++){
   const k=smooth((p.src[j*3]+4)/28),flank=(i-8)/9
   p.setZ(j,p.src[j*3+2]+shift*k*(7+flank*6))
   p.setY(j,p.src[j*3+1]+shift*k*(6+flank*4))}
  p.needsUpdate=true}
  points[i].forEach((q,j)=>{let ix=((t*.082+i*.13+j/3)%1)*107,a=Math.floor(ix);q.position.fromBufferAttribute(p,a).lerp(V(0,0,0).fromBufferAttribute(p,a+1),ix-a)})
  const u=a.geometry.attributes.lineDistance;if(!u.src)u.src=u.array.slice();for(let j=0;j<u.count;j++)u.array[j]=u.src[j]+(i*1.5)-(t*10)%10;u.needsUpdate=true})
  return view
 }
}

function service(scene,camera,sun,mode){
 const {one,block,line,batch,box,cylinder,round,pipe,commit}=kit(scene),root=layer(scene)
 const steel=new T.MeshStandardMaterial({color:'#bdcbd5',metalness:.54,roughness:.28}),char='#283f52',gold='#e3b98a',steel2='#bfd4e4',al='#788b98'
 const neon=c=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.42,metalness:.36,roughness:.3})
 const cyan=neon('#4fc9ff'),white=neon('#ffffff'),red=neon('#ff5257'),mint=neon('#55fbbd')
 const clash=mode==='clash'
 sun.shadow.camera.left=sun.shadow.camera.bottom=-8;sun.shadow.camera.right=sun.shadow.camera.top=8;sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.008;sun.position.set(-5,9,6)
 const track=layer(root)
 if(clash){
 let metal=(...args)=>batch(root,box,steel,...args)
 metal(0,0,0,6,.86,1.3)
 for(let i=-3;i<=3;i++){
 metal(i,.44,0,.065,.09,1.38);metal(i,-.44,0,.065,.09,1.38)
 for(let s of [-1,1]){metal(i,0,.68*s,.07,.87,.06)
 for(let y=-.35;y<.4;y+=.18)batch(root,cylinder,al,i,y,.718*s,.03,.025,.03,0,pi/2)}
 }
 for(let i of [-2.4,2.4]){metal(i,-.55,0,.15,.1,1.8);for(let z of [-.84,.84])line(root,[i,-.65,z],[i,2,z],.028,al)}
 const tray=(...args)=>batch(track,box,steel2,...args)
 for(let x of [-.38,.38]){tray(x,.1,0,.035,.035,5.5);tray(x,-.1,0,.035,.035,5.5)
 for(let i=-2.7;i<2.8;i+=.12){tray(x,0,i,.027,.194,.04);tray(0,-.094,i,.74,.03,.044)}}
 for(let i=0;i<8;i++){let x=i*.085-.3;pipe(track,[[x,-.045,-2.8],[x,-.018,-1],[x,-.02,1],[x,-.04,2.8]],.037,[char,'#273445','#d88842','#212c39'][i%4])}
 for(let z of [-2,2]){tray(0,-.17,z,1.08,.1,.09);for(let x of [-.47,.47])line(track,[x,-.19,z],[x,1.4,z],.021,steel2)}
 const alert=one(root,new RoundedBoxGeometry(.95,.28,1.41,3,.04),new T.MeshBasicMaterial({color:'#fe645e',transparent:true,opacity:.65}),0,.387,0)
 const strip=block(root,cyan,0,.02,0,.026,1.31,1.73)
 commit()
 return (t,s)=>{let move=s.clear?1:0;track.position.y=.48+.37*move;alert.visible=!move;alert.material.opacity=.55+sin(t*3)*.2
 strip.position.x=sin(t*.72)*2.95;strip.visible=t<6&&move===0
 let a=.65+sin(t*.28)*.35+(s.yaw||0);camera.position.set(6*sin(a),3.0+cos(t*.5),6*cos(a));camera.lookAt(0,.35,0)}
 }else{
 const worktop='#f3efe3',oak='#c69461'
 block(root,'#445760',0,-.27,0,4.4,.15,1.7)
 block(root,'#c7c1af',0,.8,-.52,4.18,2.11,.115)
 for(let i=0;i<56;i++)batch(root,box,'#b29b7a',-2+i*.072,1.43,-.44,.038,.82,.023)
 for(let i=0;i<6;i++){let x=-1.65+i*.66
 block(root,oak,x,.31,-.42,.62,.94,.06);block(root,'#d7b08a',x,.26,-.04,.025,.91,.78)
 if(i===5)block(root,oak,x+.3,.3,-.03,.04,.98,.78)
 }
 block(root,worktop,0,.793,-.03,4.01,.087,.89)
 block(root,white,0,1.06,-.39,3.98,.022,.02)
 const sink=layer(root)
 for(let x of [-1.56,1.59]){
  for(let j=0;j<3;j++){ const xx=x+j*.095-.095
   one(root,cylinder,['#a88a64','#3c5a51','#e7d5b6'][j],xx,.94,-.245,.084,.20,.084)
   one(root,cylinder,'#6d5641',xx,1.054,-.245,.088,.028,.088)}
 }
 one(sink,round,steel,0,.78,.02,.57,.29,.45);one(sink,round,char,0,.846,.02,.513,.018,.4)
 pipe(sink,[[0,.814,-.268],[0,1.15,-.268],[0,1.24,-.1],[0,1.12,-.008]],.022,steel)
 block(sink,steel,.14,.845,-.268,.09,.04,.074)
 const cutGlass=new T.MeshPhysicalMaterial({color:'#647780',transparent:true,opacity:.22,roughness:.19,depthWrite:false})
 for(let i=0;i<6;i++){let x=-1.64+i*.66
   if(i===1||i===4)one(root,round,cutGlass,x,.287,.367,.622,.903,.045)
   block(root,steel,x,.697,.414,.43,.018,.03)
   block(root,steel,x,1.314,-.053,.4,.014,.025)}
 for(let i=-1.9;i<1.99;i+=.3)block(root,'#968c80',i,1.058,-.456,.005,.38,.015)
 block(root,steel,0,-.157,.293,4.0,.07,.092)
 for(let i=0;i<6;i++){let x=-1.64+i*.66
 if(i!==1&&i!==4)one(root,round,i===2||i===3?cutGlass:oak,x,.287,.367,.622,.903,.045)
 block(root,worktop,x,1.568,-.249,.644,.604,.385)}
 for(let x of [-1.04,-.83])line(root,[x,.04,-.33],[x,.38,-.33],.064,x<-1?cyan:red)
 let pipes=[layer(root),layer(root)]
 for(let j=0;j<2;j++){let sx=j?-.99:.99
 for(let k=0;k<3;k++){
 const x=-1.075+k*.091,y=.29-k*.12,tx=sx+(k-1)*.067
 const p=[[x,y,-.37],[x,y,-.17],[(x+tx)*.5,y+.025,.02],[tx,y+.075,.02],[tx,.64,.02]]
 pipe(pipes[j],p,k===2?.046:.022,k===2?white:k===1?red:cyan)}
 }
 commit()
 return (t,s)=>{let j=+s.near;sink.position.x=j?-.99:.99;pipes[j].visible=true;pipes[1-j].visible=false
 let a=.32*sin(t*.4)+(s.yaw||0);camera.position.set(3.74*sin(a),1.58+cos(t*.4)*.24,3.74*cos(a));camera.lookAt(0,.80,0)}
 }
}
function pano(scene,camera,asset){
 const imgs=['empty','loft','graphite'].map(n=>tex(asset(n)));scene.userData.extras=imgs
 const sphere=new T.Mesh(new T.SphereGeometry(12,120,64).scale(-1,1,1),new T.MeshBasicMaterial({map:imgs[1]}))
 sphere.rotation.y=pi;scene.add(sphere);camera.position.set(0,0,0);camera.fov=73;camera.updateProjectionMatrix()
 return (t,s)=>{sphere.material.map=imgs[s.style];let dir=(s.yaw||0)+(s.moved?0:.96*sin(t*.32+.63)),p=s.pitch??-.105
 camera.lookAt(cos(dir)*cos(p),sin(p),sin(dir)*cos(p))}
}
export function world(host,mode,state,asset){
 if(!renderer){
 const canvas=document.createElement('canvas'),context=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true})
 if(!context)return
 renderer=new T.WebGLRenderer({canvas,alpha:true,context,antialias:true,preserveDrawingBuffer:true})
 renderer.setPixelRatio(1);renderer.shadowMap.type=T.PCFSoftShadowMap
 }
 const canvas=renderer.domElement
 renderer.shadowMap.enabled=mode!=='tour'
 const w=host.clientWidth,h=host.clientHeight
 renderer.setSize(Math.round(w*1.35),Math.round(h*1.35),false)
 host.appendChild(canvas)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,w/h,.04,490)
 const amb=new T.HemisphereLight('#f0f8ff','#b3c9f5',1.8);scene.add(amb)
 const sun=new T.DirectionalLight('#fff0ce',2.45);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);scene.add(sun)
 const fill=new T.DirectionalLight('#acd4ff',1.23);fill.position.set(-16,20,-42);scene.add(fill)
 let render=mode==='tour'?pano(scene,camera,asset):['land','build'].includes(mode)?district(scene,camera,sun,mode,asset):service(scene,camera,sun,mode)
 let start
 host.onpointerdown=e=>{host.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,state.yaw||0,state.pitch||-.105];host.classList.add('grabbing')}
 host.onpointerup=host.onpointercancel=()=>{start=null;host.classList.remove('grabbing')}
 host.onpointermove=e=>{if(!start)return;let dx=(e.clientX-start[0])/host.getBoundingClientRect().width,dy=(e.clientY-start[1])/host.getBoundingClientRect().height
 if(host.closest('.vertical .enlarged'))[dx,dy]=[dy,-dx]
 if(mode==='build')state.angle=2
 if(!state.moved&&mode==='tour'){start[2]=state.auto||0}state.moved=true
 state.yaw=mode==='tour'?Math.min(1.81,Math.max(-1.81,start[2]-dx*2.7)):start[2]-dx*4
 state.pitch=Math.max(-.56,Math.min(.4,start[3]+dy*1.6))}
 return {draw(t){let result=render(t,state);renderer.render(scene,camera);return result},
 dispose(){const seen=new Set();for(const x of scene.userData.extras||[]){seen.add(x);x.dispose()}scene.traverse(o=>{if(o.isInstancedMesh)o.dispose()
 for(let item of [o.geometry,o.material,o.material?.map,o.shadow?.map]){if(item&&!seen.has(item)){seen.add(item);item.dispose()}}});renderer.renderLists.dispose();canvas.remove()}}
}

