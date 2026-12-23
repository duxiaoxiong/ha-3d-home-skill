import {cutaway} from './cutaway.js'
import {finish,floorFinish} from './finishes.mjs'
import {applianceGeometry,surroundings} from './appliance-parts.js'
import {focusCamera} from './device-view.js'
import * as T from 'three'
import {lighting,curtains,appliances3d} from './effects.js'
import {atmosphere} from './atmosphere.js'
import {vacuum3d} from './vacuum3d.js'
import {baseplate,brickFloor,brickGeometry,brickParts,brickTiles,drawBrickPlan} from './bricks.js'
import {miniatureParts,miniFloor,miniTiles,grainTexture,softBox,drapeColor,woodFinishes} from './miniatures.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const X=374,Z=240
const floorColor=floorFinish
const palette=c=>new T.Color('#'+c)
export function scene(canvas,plan,items,initialTheme='classic'){
 const ceiling=plan.ceiling??135
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'low-power'})
 if(!gl)return flat(canvas,plan,items,initialTheme)
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true})
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 renderer.shadowMap.needsUpdate=true
 const stage=new T.Scene()
 // Bath screens use two shared materials, separate from the opaque shadow casters.
 for(const alpha of new Set((plan.glazing??[]).map(p=>p[5]))){
  const panels=plan.glazing.filter(p=>p[5]===alpha)
  const panes=panels.map(([x,z,w,h])=>new T.PlaneGeometry(w,h).translate(x-X,1.5+h/2,z-Z))
  const mat=new T.MeshStandardMaterial({color:'#'+panels[0][4],side:T.DoubleSide,transparent:true,opacity:alpha,depthWrite:false})
  mat.forceSinglePass=true
  stage.add(new T.Mesh(mergeGeometries(panes),mat))
 }
 const ortho=new T.OrthographicCamera(-1,1,1,-1,1,4000)
 // Preserve enough depth precision for woven mats below the vacuum overlay.
 const perspective=new T.PerspectiveCamera(30,1,24,4000)
 let camera=perspective
 const lightmap=lighting(plan,items),fabric=curtains(stage,items,ceiling),setAppliances=appliances3d(stage,items,ceiling)
 const weather=atmosphere(stage,plan,items)
 const vac3d=plan.dock?vacuum3d(stage,plan):{update(){},step(){},running:false,setBricks(){}}
 const tracks=items.filter(i=>i.track)
 let shadowKey=''
 const sun=new T.DirectionalLight(0xfff3da,2.25)
 sun.position.set(-340,720,420);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-480,right:480,top:480,bottom:-480,near:120,far:1800})
 sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.00025;sun.shadow.normalBias=.45
 const sky=new T.HemisphereLight(0xfffafa,0xcaccde,1.89)
 stage.add(sun,sky)
 const fill=new T.DirectionalLight(0xe6f3ff,.39);fill.position.set(1,.6,-1);stage.add(fill)
 function shape([type,x,z,w,d,h,c,y=0,a=0,wood=false],rounded){
  const textile=theme==='classic'&&['ba7350','b86d4e','a45b3d','a25d42','e4cec8','f6eddf','e9ece7','d5b9b5','a7b7c8','f6eedf'].includes(c)
  const soft=(rounded||textile)&&type==='b'&&Math.min(w,d,h)>=2
  const g=soft?softBox(w,h,d):type==='b'?new T.BoxGeometry(w,h,d):
   type==='c'?new T.CylinderGeometry(.5,.5,1,24).scale(w,h,d):new T.SphereGeometry(.5,rounded?12:10,rounded?8:7).scale(w,h,d)
  if(theme==='wood'||theme==='classic'){
   const uv=g.attributes.uv
   const stone=c==='e5dac8'||c==='dbceba'||c==='d3c0a5'||c==='dac8ae'
   if(!stone&&!wood&&!woodFinishes.has(c))uv.array.fill(.02)
   else for(let i=0;i<uv.count;i++){
    const u=uv.getX(i),v=uv.getY(i)
    uv.setXY(i,w>=d?u:v,stone?.61+.38*(w>=d?v:u):.1+.44*(w>=d?v:u))
   }
  }
  g.rotateY(a);g.translate(x-X,y+h/2,z-Z)
  const color=palette(theme==='classic'?finish(c):c),arr=new Float32Array(g.attributes.position.count*3)
  for(let i=0;i<arr.length;i+=3)color.toArray(arr,i)
  g.setAttribute('color',new T.BufferAttribute(arr,3))
  return g
 }
 const shell=new T.Group(),floor={}
 stage.add(shell)
 const wallParts=plan.objects.slice(0,plan.facadeCount??0)
 const roomParts=surroundings(plan.objects.slice(plan.facadeCount??0))
 const cut=cutaway(plan)
 const aimHeight=ceiling*.405
 let opaqueWalls,frontGlass
 const machines=new T.Mesh(new T.BufferGeometry(),new T.MeshStandardMaterial({vertexColors:true,roughness:.58}))
 lightmap.shade(machines.material,true)
 machines.castShadow=machines.receiveShadow=true
 shell.add(machines)
 let theme,grain,objects
 function batch(list,mesh,rounded=false){
  const brick=theme==='brick'
  const g=brick?brickGeometry(list,X,Z):mergeGeometries(list.map(part=>shape(part,rounded)))
  if(!mesh){
   mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true}))
   lightmap.shade(mesh.material)
   mesh.castShadow=mesh.receiveShadow=true
   shell.add(mesh)
  }else{
   mesh.geometry.dispose()
   mesh.geometry=g
  }
  // Keep the materials and their compiled shader variants across switches.
  mesh.material.map=theme==='wood'||theme==='classic'?grain:null
  mesh.material.roughness=brick?.43:theme==='clay'?1:.9
  mesh.material.flatShading=brick
  mesh.material.needsUpdate=true
  return mesh
 }
 const ground=new T.Mesh(new T.PlaneGeometry(3000,3000),new T.ShadowMaterial({opacity:.13}))
 ground.position.y=-14.2;ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;stage.add(ground)
 function setTheme(next){
  if(theme===next)return
  theme=next
  const bricks=theme==='brick',clay=theme==='clay',mini=clay||theme==='wood'
  if(theme==='wood'||theme==='classic')grain??=grainTexture()
  fabric.setColor(drapeColor[theme])
  vac3d.setBricks(bricks)
  const details=[]
  for(const [id,[,,rects]] of Object.entries(plan.rooms)){
   if(bricks||mini){
    floor[id]=batch(bricks?brickTiles(id,rects):miniTiles(id,rects,clay),floor[id])
    continue
   }
   const tiles=[]
   for(const [x,z,r,b] of rects){
    tiles.push(['b',(x+r)/2,(z+b)/2,r-x,b-z,14,plan.floorColors?.[id]??floorColor(id),-14])
    const step=['study','parents','master','kids'].includes(id)?9:31
    for(let v=z+step;v<b;v+=step)details.push(['b',(x+r)/2,v,r-x,.35,.06,step===9?'c8a98c':'d3c7b3'])
    if(step>9)for(let u=x+step;u<r;u+=step)details.push(['b',u,(z+b)/2,.35,b-z,.06,'d3c7b3'])
   }
   floor[id]=batch(tiles,floor[id])
  }
  machines.geometry.dispose()
  machines.geometry=applianceGeometry(plan.objects,theme,plan.mounts??{})
  if(wallParts.length){
   const structure=bricks?brickParts(wallParts):mini?miniatureParts(wallParts,clay):wallParts
   opaqueWalls=batch(structure,opaqueWalls,clay)
   if(!frontGlass){
    cut.apply(opaqueWalls.material,false)
    const mat=new T.MeshStandardMaterial({vertexColors:true,transparent:true,depthWrite:false})
    lightmap.shade(mat)
    cut.apply(mat,true)
    frontGlass=new T.Mesh(opaqueWalls.geometry,mat)
    frontGlass.receiveShadow=true
    frontGlass.renderOrder=3
    shell.add(frontGlass)
   }
   frontGlass.geometry=opaqueWalls.geometry
   frontGlass.material.map=opaqueWalls.material.map
   frontGlass.material.flatShading=bricks
   frontGlass.material.needsUpdate=true
  }
  const parts=bricks?baseplate(plan.rooms).concat(brickParts(roomParts)):
   mini?miniatureParts(roomParts,clay):roomParts.concat(details)
  if(parts.length)objects=batch(parts,objects,clay)
  ground.position.y=bricks?-16.2:-14.2
  renderer.shadowMap.needsUpdate=true
 }
 setTheme(initialTheme)
 let w=1,h=1,angle=-.19,tilt=1.085,zoom=1,panX=0,panZ=0,pxScale=1
 const project=(x,z,y=10)=>{const v=new T.Vector3(x-X,y,z-Z).project(camera);return [(v.x+1)*w/2,(1-v.y)*h/2]}
 const closeup=focusCamera()
 function draw(focus,lit,night=0,lamps,positions,flight,insets,states,solar,vacInfo,inspection,now,reduced){
  w=canvas.clientWidth;h=canvas.clientHeight
  if(!w||!h)return
  const ratio=Math.min(1.6,window.devicePixelRatio||1)
  if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)){
   renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)
  }
  const travel=closeup.update(inspection,now,reduced)
  const amount=closeup.active?.bounds?travel:0
  lightmap.highlight(closeup.active,amount,night)
  const [padL,padR,padT,padB]=insets.length===4?insets:[0,insets[0],insets[1],insets[2]]
  const shiftX=padR-padL,shiftY=padB-padT
  lightmap.paint(lamps,focus,night,positions)
  fabric.update(positions)
  setAppliances(states,positions)
  weather.update(states,focus,lamps,night,amount)
  vac3d.update(vacInfo,night)
  const {az,elevation}=solar
  const key=[az,elevation,...tracks.map(i=>positions[i.id])].join('/')
  if(key!==shadowKey){
   shadowKey=key
   sun.position.setFromSphericalCoords(930,T.MathUtils.degToRad(90-elevation),T.MathUtils.degToRad(180-az))
   renderer.shadowMap.needsUpdate=true
  }
  for(const tile of Object.values(floor))tile.material.color.setScalar(1)
  for(const i of tracks){
   const closed=1-(positions[i.id]??.5)
   floor[i.room].material.color.multiplyScalar(1-closed*(i.sheer?.12:.36)*(1-night))
  }
  const warmth=T.MathUtils.clamp((42-elevation)/30,0,1)
  sky.color.set(0xfffafa).lerp(new T.Color(0xb6caff),night)
  sun.color.set(0xfff3da).lerp(new T.Color(0xffcf99),warmth).lerp(new T.Color(0xa2c5ff),night)
  sky.intensity=1.89-1.35*night
  sun.intensity=2.25-2.07*night
  fill.intensity=.39-.24*night
  const s=Math.abs(Math.sin(angle)),c=Math.abs(Math.cos(angle))
  const {x,z,width,depth}=flight
  const availableW=Math.max(100,w-padL-padR),availableH=Math.max(100,h-padT-padB)
  const scale=.956*Math.min(availableW/(width*c+depth*s),availableH/((depth*c+width*s)*Math.sin(tilt)+(ceiling+18)*Math.cos(tilt)))*zoom
  const distance=Math.max(width,depth)*1.86
  if(tilt>1.568){
   camera=ortho
   pxScale=scale
   Object.assign(camera,{left:(shiftX-w)/scale/2,right:(shiftX+w)/scale/2,top:(h+padT-padB)/scale/2,bottom:(padT-padB-h)/scale/2})
  }else{
   camera=perspective
   // Fit the projected corners, not the original footprint. Recenter after foreshortening.
   let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
   for(const u of [-width/2,width/2])for(const v of [-depth/2,depth/2])for(const y of [-14-aimHeight,ceiling-aimHeight]){
    const along=u*Math.sin(angle)+v*Math.cos(angle)
    const ratio=distance/(distance-along*Math.cos(tilt)-y*Math.sin(tilt))
    const px=(u*Math.cos(angle)-v*Math.sin(angle))*ratio
    const py=(y*Math.cos(tilt)-along*Math.sin(tilt))*ratio
    l=Math.min(l,px);r=Math.max(r,px);t=Math.min(t,py);b=Math.max(b,py)
   }
   const fit=.955*Math.min(availableW/(r-l),availableH/(b-t))*zoom
   pxScale=fit
   camera.fov=T.MathUtils.radToDeg(2*Math.atan(h/(2*distance*fit)))
   camera.setViewOffset(w,h,(shiftX+(l+r)*fit)/2,(shiftY-(t+b)*fit)/2,w,h)
  }
  const tx=x+panX,tz=z+panZ
  camera.position.set(distance*Math.sin(angle)*Math.cos(tilt),distance*Math.sin(tilt)+aimHeight,distance*Math.cos(angle)*Math.cos(tilt))
  camera.position.x+=tx-X;camera.position.z+=tz-Z
  camera.lookAt(tx-X,aimHeight,tz-Z);camera.updateProjectionMatrix();camera.updateMatrixWorld()
  camera=closeup.apply(camera,tx,tz,aimHeight,angle,tilt,distance,pxScale,w,h,[padL,padR,padT,padB])
  fabric.face(camera)
  cut.select(focus,camera)
  cut.solid(amount)
  renderer.render(stage,camera)
 }
 function pick(x,y){
  const ray=new T.Raycaster();ray.setFromCamera({x:2*x/w-1,y:1-2*y/h},camera)
  const hit=ray.intersectObjects(Object.values(floor),false)[0]
  return Object.keys(floor).find(k=>floor[k]===hit?.object)
 }
 return {draw,project,pick,setTheme,
  get focusing(){return closeup.moving},
  get running(){return (weather.running||vac3d.running)&&w>0&&h>0},
  get zoom(){return closeup.active?closeup.zoom:zoom},
  tick(dt){weather.step(dt);vac3d.step(dt);renderer.render(stage,camera)},
  rotate:(dx,dy)=>{if(closeup.active)return closeup.rotate(dx,dy);angle-=dx*.005;tilt=T.MathUtils.clamp(tilt+dy*.005,.64,1.569)},
  zoomBy:(factor)=>{if(closeup.active)return closeup.zoomBy(factor);zoom=T.MathUtils.clamp(zoom*factor,.72,2.8)},
  panBy:(dx,dy)=>{
   if(closeup.active)return
   const k=1/Math.max(.25,pxScale),sinA=Math.sin(angle),cosA=Math.cos(angle),sinT=Math.max(.45,Math.sin(tilt))
   panX=T.MathUtils.clamp(panX-(dx*cosA+dy*sinA/sinT)*k,-340,340)
   panZ=T.MathUtils.clamp(panZ-(-dx*sinA+dy*cosA/sinT)*k,-240,240)
  },
  resetTransform:()=>{zoom=1;panX=0;panZ=0},
  top:()=>{angle=0;tilt=1.569;zoom=1;panX=0;panZ=0},
  reset:()=>{angle=-.19;tilt=1.085;zoom=1;panX=0;panZ=0},
  dispose(){cut.dispose();if(frontGlass){shell.remove(frontGlass);frontGlass.material.dispose()}stage.traverse(o=>{o.geometry?.dispose();o.material?.emissiveMap?.dispose();o.material?.dispose()});grain?.dispose();weather.dispose();vac3d.dispose();lightmap.dispose();sun.shadow.dispose();renderer.dispose()}}
}
function flat(canvas,plan,items,theme){
 const ctx=canvas.getContext('2d')
 let parts
 function setTheme(next){
  theme=next
  parts=theme==='classic'?plan.objects.map(p=>p.map((v,j)=>j===6?finish(v):v)):theme==='brick'?brickParts(plan.objects):
   miniatureParts(plan.objects,theme==='clay').sort((a,b)=>(a[7]??0)+a[5]-(b[7]??0)-b[5])
 }
 setTheme(theme)
 let s=1,a=0,b=0,zoom=1,panX=0,panZ=0
 const project=(x,z)=>[a+s*x,b+s*z]
 return {flat:true,project,
  setTheme,
  get zoom(){return zoom},
  zoomBy:(f)=>{zoom=Math.max(.72,Math.min(2.8,zoom*f))},
  panBy:(dx,dy)=>{panX=Math.max(-340,Math.min(340,panX-dx/Math.max(.25,s)));panZ=Math.max(-240,Math.min(240,panZ-dy/Math.max(.25,s)))},
  resetTransform:()=>{zoom=1;panX=0;panZ=0},
  reset:()=>{zoom=1;panX=0;panZ=0},
  draw(sel,lit,night,lamps,positions,flight,insets){
  const [padL,padR,padT,padB]=insets.length===4?insets:[0,insets[0],insets[1],insets[2]]
  const w=canvas.clientWidth,h=canvas.clientHeight
  canvas.width=w*2;canvas.height=h*2
  s=.93*Math.min(Math.max(100,w-padL-padR)/flight.width,Math.max(100,h-padT-padB)/flight.depth)*zoom
  a=(w+padL-padR)/2-(flight.x+panX)*s;b=(h+padT-padB)/2-(flight.z+panZ)*s
 ctx.setTransform(2*s,0,0,2*s,2*a,2*b)
 for(const [id,[,,rects]] of Object.entries(plan.rooms)){
  const color=theme==='brick'?brickFloor(id):theme==='classic'?(plan.floorColors?.[id]??floorColor(id)):miniFloor(id,theme==='clay')
  ctx.fillStyle=sel===id?'#a3c9ae':lit.has(id)?'#ffe0a6':'#'+color
  for(const [x,y,r,t] of rects)ctx.fillRect(x,y,r-x,t-y)
 }
 if(theme==='brick')drawBrickPlan(ctx,parts)
 else for(const [type,x,y,w,d,h,c] of parts){
  ctx.fillStyle='#'+c;ctx.beginPath()
  if(type!=='b')ctx.ellipse(x,y,w/2,d/2,0,0,Math.PI*2)
  else if(theme==='clay'&&ctx.roundRect)ctx.roundRect(x-w/2,y-d/2,w,d,Math.min(7,w/3,d/3))
  else ctx.rect(x-w/2,y-d/2,w,d)
  ctx.fill();ctx.strokeStyle='#62563b40';ctx.lineWidth=.65;ctx.stroke()
 }
 for(const i of items.filter(i=>i.track&&positions[i.id]!=null)){
  const [x,z,width]=i.track,p=positions[i.id]
  ctx.fillStyle=i.sheer?'#fffdf6':'#'+drapeColor[theme].toString(16).padStart(6,'0')
  if(i.single==='left'){
   const cl=i.corner?i.corner[2]:0,tot=(width+cl)*(1-.89*p),mc=Math.min(width,tot),cc=Math.max(0,tot-width)
   ctx.fillRect(x-width/2,z-2,mc,5)
   if(i.corner&&cc>0.5)ctx.fillRect(i.corner[0]-2,i.corner[1]+cl/2-cc,5,cc)
  }else{
   const len=width*.5*(1-.89*p)
   ctx.fillRect(x-width/2,z-2,len,5);ctx.fillRect(x+width/2-len,z-2,len,5)
  }
 }
 },pick(x,y){return Object.keys(plan.rooms).find(k=>plan.rooms[k][2].some(([l,t,r,v])=>x>=l*s+a&&x<=r*s+a&&y>=t*s+b&&y<=v*s+b))},dispose(){}}
}
