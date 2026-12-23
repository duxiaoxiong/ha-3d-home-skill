import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {known} from './model.ts'
const clamp=T.MathUtils.clamp
const reducedMotion=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
function roundedRect(w,d,h,r){
 const s=new T.Shape(),x=-w/2,y=-d/2
 s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r)
 s.lineTo(x+w,y+d-r);s.quadraticCurveTo(x+w,y+d,x+w-r,y+d)
 s.lineTo(x+r,y+d);s.quadraticCurveTo(x,y+d,x,y+d-r)
 s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y)
 const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:3})
 g.rotateX(-Math.PI/2);g.center()
 return g
}
export function sunlight(mode,state,hour=new Date().getHours()){
 const sun=state?.attributes??{}
 const altitude=Number.isFinite(sun.elevation)?sun.elevation:55*Math.cos((hour-12)*Math.PI/12)
 const day=T.MathUtils.smoothstep(altitude,-5,9)
 const follow=mode==='自动'
 return {az:follow&&Number.isFinite(sun.azimuth)?sun.azimuth:155,
  night:follow?1-day:mode==='日间'?0:1,elevation:follow?clamp(altitude,20,75):48}
}

export function vent(plan,room){
 const [l,t,r]=plan.rooms[room][2][0]
 return plan.vents?.[room]??[(l+r)/2,t+10,0]
}
function mount(stage,x,z,height,turn=0){
 const parent=new T.Group()
 parent.position.set(x-374,height,z-240)
 parent.rotation.y=turn*Math.PI/2
 stage.add(parent)
 return parent
}
function mesh(parent,geometry,color,x=0,y=0,z=0){
 const m=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.65}))
 m.position.set(x,y,z)
 parent.add(m)
 return m
}
function airConditioner(stage,plan,item){
 const ceiling=plan.ceiling??135
 const living=item.ducted
 const [x,z,turn]=vent(plan,item.room)
 const unit=mount(stage,x,z,living?ceiling-3:ceiling-15,turn)
 let lip=null
 if(living){

  mesh(unit,new RoundedBoxGeometry(184,10.4,14,2,1.1),0xf4f2ec,0,-3)
  mesh(unit,new T.BoxGeometry(170,4.4,.7),0x404447,0,-3.7,7)
  for(const y of [-2.55,-3.69,-4.83])mesh(unit,new T.BoxGeometry(170,.29,.8),0xe8e7e2,0,y,7.16)
  mesh(unit,new T.BoxGeometry(155,.2,1.35),0xb9b9b1,0,2.25,5.46)
 }else{
  const [w,h,d]=[42,15,11]
  mesh(unit,new RoundedBoxGeometry(w,h,d,2,1.3),0xf5f5ef)
  lip=mesh(unit,new T.BoxGeometry(w-4,1.64,1.33),0x4c5b62,0,-h*.31,d/2-.39)
  // Right circular grey display and bottom grey grille cover.
  const screen=mesh(unit,new T.CylinderGeometry(1.5,1.5,.5,16),0x7d8a8e,w*.31,h*.12,d/2+.05)
  screen.rotation.x=Math.PI/2
  mesh(unit,new T.BoxGeometry(w-4.2,1.7,d+.35),0x8f9a9b,0,-h/2+.85)
 }
 // A row of short curved ribbons travels away from the diffuser.
 const jets=new T.Group()
 unit.add(jets)
 const width=living?140:27
 const tint=new T.MeshBasicMaterial({transparent:true,opacity:.6,depthWrite:false})
 for(let i=-4;i<=4;i++){
  const x=i*width/8
  const curve=new T.QuadraticBezierCurve3(new T.Vector3(x,0,0),new T.Vector3(x+.4*i,-1,5),new T.Vector3(x+i,-4,10))
  const strip=new T.Mesh(new T.TubeGeometry(curve,8,.48,4,false),tint)
  jets.add(strip)
 }
 let clock=0
 return (state,active)=>{
  const op=state?.attributes?.hvac_action||state?.state
  const color={cool:0x77dcff,cooling:0x77dcff,heat:0xffbe7a,heating:0xffbe7a,fan:0xc5efff,
   fan_only:0xc5efff,drying:0x8effda,dry:0x8effda,auto:0xb4e8ff}[op]
  jets.visible=!!(color&&known(state)&&state.state!=='off'&&active)
  if(lip)lip.rotation.x=jets.visible ? .4 : 0
  if(!jets.visible)return
  tint.color.setHex(color)
  const speed=({low:.5,medium:.75,high:1})[state.attributes.fan_mode]??.65
  function animate(dt){
   clock+=dt*speed
   jets.children.forEach((jet,i)=>{
    const t=(clock+i/9)%1
    jet.position.set(0,-5-24*t*t,9+51*t)
    jet.scale.setScalar(.25+Math.sin(t*Math.PI))
   })
  }
  animate(0)
  if(!reducedMotion())return animate
 }
}
function fan(stage,plan,items,item){
 const ceiling=plan.ceiling??135
 const hanging=item.name==='吊扇'
 const lamp=items.find(i=>i.room===item.room&&i.name==='风扇灯')??items.find(i=>i.name==='风扇灯')
 const [cx,cz]=plan.rooms[item.room]
 const floorFan=!hanging&&item.name.includes('落地扇')
 const [x,z]=hanging?(lamp?.bulb??[cx,cz]):floorFan?(item.pin??[cx,cz]):[cx,cz]
 const root=mount(stage,x,z,hanging?ceiling-13.6:37.8)
 root.scale.setScalar(hanging?1.34:1.36)
 const rotor=new T.Group()
 let blades=null
 if(hanging){
  // White downrod, white circular lamp shade, three retractable white blades.
  mesh(root,new T.CylinderGeometry(.9,1.05,10,8),0xf2f2ec,0,5)
  mesh(root,new T.CylinderGeometry(3.3,3.9,1.2,12),0xf7f7f2,0,9.6)
  mesh(root,new T.CylinderGeometry(5.6,6.3,3.2,16),0xf5f5ef)
  mesh(root,new T.CylinderGeometry(8.7,8.7,2.6,24),0xf7f7f1,0,-4.5)
  blades=new T.Group()
  blades.position.y=-.35
  blades.visible=false
  rotor.add(blades)
  for(let j=0;j<3;j++){
   const pivot=new T.Group()
   pivot.rotation.y=j*2*Math.PI/3
   blades.add(pivot)
   const blade=mesh(pivot,new RoundedBoxGeometry(5.21,.7,13.2,1,.34),0xf8f8f4,0,0,12.1)
   blade.rotation.x=.09;blade.rotation.y=-.22
  }
 }else{
  mesh(root,new T.CylinderGeometry(5.85,5.96,1.1,24),0xf2f1e7,0,-27.45)
  mesh(root,new T.CylinderGeometry(.49,.63,27,10),0xd5ddd9,0,-13.5)
  mesh(root,new T.TorusGeometry(5.78,.38,6,32),0xf2f5ee)
  rotor.rotation.x=Math.PI/2
  const radius=5.44
  for(let j=0;j<3;j++){
   const a=j*2*Math.PI/3
   const blade=mesh(rotor,new T.SphereGeometry(1,12,6),0xb2cfcf,Math.sin(a)*radius*.55,0,Math.cos(a)*radius*.55)
   blade.scale.set(radius*.22,.85,radius*.48);blade.rotation.y=a
  }
  mesh(rotor,new T.CylinderGeometry(1.6,1.6,3,24),0xf6efe6)
 }
 root.add(rotor)
 return (state,active)=>{
  const on=known(state)&&state.state==='on'
  if(hanging)blades.visible=on
  if(!on||!active)return
  const p=state.attributes.percentage
  const rate=Number.isFinite(p)?clamp(p/100,0,1):.45
  if(rate<=0||reducedMotion())return
  return dt=>{rotor.rotation.y-=dt*(1+rate*9)}
 }
}

function haloTexture(){
 const c=document.createElement('canvas')
 c.width=c.height=96
 const ctx=c.getContext('2d')
 const g=ctx.createRadialGradient(48,48,1,48,48,48)
 for(const [p,a] of [[0,1],[.23,.54],[.54,.16],[1,0]])g.addColorStop(p,'rgba(255,255,255,'+a+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,96,96)
 return new T.CanvasTexture(c)
}
function fixture(stage,item,texture,ceiling){
 const [x,z,r]=item.bulb
 const radius=item.spot!=null?3.4:clamp(r*.065,3,10)
 const bar=item.name.includes('显示器挂灯')
 const fanLamp=item.name==='风扇灯'
 const airerLamp=item.name==='晾衣机照明'
 const heater=item.name.includes('浴霸')
 const ring=item.spot!=null||(!airerLamp&&['hall','entry','balcony','dining'].includes(item.room))
 const root=bar?mount(stage,x,z,74.7):mount(stage,x,z,fanLamp?ceiling-21.6:airerLamp?ceiling-8.6:ceiling-4)
 if(fanLamp)root.scale.setScalar(1.34)
 if(bar){
  mesh(root,new T.BoxGeometry(1.1,1.1,16.13),0x282b2e)
  mesh(root,new T.BoxGeometry(3.8,1.65,3.1),0x24272e,-2,0)
 }
 let lens
 if(bar)lens=mesh(root,new T.BoxGeometry(.57,.49,15.84),0xf2eee2,.45,-.25)
 else if(fanLamp)lens=mesh(root,new T.CylinderGeometry(8.48,8.15,1.14,32),0xf5f5ee,0,-.25)
 else if(airerLamp){
  // The airer model already has its own lower light strip.
  lens=mesh(root,new T.BoxGeometry(.01,.01,.01),0xf5f5ee)
  lens.visible=false
 }else if(heater){
  // Long rectangular bath heater panel with a slatted grille.
  lens=mesh(root,new T.BoxGeometry(16,1.2,7),0xf3f3ee,0,0)
  mesh(root,new T.BoxGeometry(11.5,.35,4.6),0x8e9899,0,.72,.2)
  const pts=[]
  for(let j=0;j<4;j++){const zz=.2-1.5+j;pts.push(-5.2,.94,zz,5.2,.94,zz)}
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  root.add(new T.LineSegments(g,new T.LineBasicMaterial({color:0xe7ece9})))
 }else if(item.room==='living'&&item.spot==null){
  mesh(root,roundedRect(44,24,1.9,3.4),0xc4a881,0,-.05)
  lens=mesh(root,roundedRect(40,20,2.4,2.7),0xffe7bd,0,.18)
 }else if(item.square){
  const s=23
  mesh(root,roundedRect(s+1.6,s+1.6,1.45,2.88),0xd8d9d5)
  lens=mesh(root,roundedRect(s,s,1.8,2.6),0xf6f3eb,0,0)
 }else if(['master','kids','study'].includes(item.room)){
  const rr=item.room==='master'?12.5:11.3
  mesh(root,new T.CylinderGeometry(rr+.28,rr+.28,1.7,32),0xdeddd9)
  lens=mesh(root,new T.CylinderGeometry(rr,rr,2.22,32),0xfcf8f2,0,.21)
 }else if(['kitchen','bath'].includes(item.room)){
  const side=item.room==='kitchen'?13:10.2
  lens=mesh(root,new T.BoxGeometry(side,1.2,side),0xf3f3ec,0,0)
 }else if(ring){
  // Small warm downlight/spot with a distinct white ring visible from above.
  const rr=item.spot!=null?2.48:2.7
  const halo=mesh(root,new T.TorusGeometry(rr,.62,6,20),0xf8f7f2,0,.35)
  halo.rotation.x=Math.PI/2
  lens=mesh(root,new T.CylinderGeometry(rr-.72,rr-.72,1.3,20),0xfff0da,0,.05)
 }else lens=mesh(root,new T.CylinderGeometry(radius,radius,1.8,24),0xddd9ce)
 const trims=root.children.filter(o=>o!==lens)
 for(const o of trims)o.material.transparent=true
 lens.material.transparent=true
 if(!texture)return
 const glow=new T.Sprite(new T.SpriteMaterial({map:texture,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 glow.position.y=fanLamp?-.75:airerLamp?0:4
 root.add(glow)
 return ({level,rgb},focus,night,fade)=>{
  root.visible=bar||(fade>0&&(!focus||item.room===focus)&&(level>0||!!focus))
  if(!root.visible)return
  for(const o of trims)o.material.opacity=bar?1:fade*(level>0?.93:.58)
  const color=glow.material.color.setRGB(...rgb.map(x=>x/255),T.SRGBColorSpace)
  lens.material.emissive.copy(color)
  lens.material.emissiveIntensity=level*(.95+night*.6)
  lens.material.opacity=(level>0?(bar?.9:.89):.4)*fade
  glow.visible=level>0
  glow.material.opacity=level*(.45+.44*night)*fade
  glow.scale.setScalar((airerLamp?radius*.5:radius)*(3.2+3.2*level))
 }
}
// Static export uses the very same meshes, with fans folded and no live
// connection, sprite textures, control entities or animated air streaks.
export function fixtureModel(plan,items){
 const root=new T.Group()
 root.name='灯具与空调'
 for(const item of items){
  const group=new T.Group()
  if(item.bulb&&item.name!=='晾衣机照明')fixture(group,item,null,plan.ceiling??135)
  else if(item.kind==='climate')airConditioner(group,plan,item)
  else if(item.kind==='fan'&&/吊扇|落地扇/.test(item.name))fan(group,plan,items,item)
  else continue
  group.name=item.name
  group.traverse(obj=>{
   if(obj.isLineSegments)obj.visible=false
   if(obj.material)obj.material.transparent=false
  })
  root.add(group)
 }
 return root
}

export function atmosphere(stage,plan,items){
 const texture=haloTexture()
 const lamps=items.filter(i=>i.bulb).map(i=>fixture(stage,i,texture,plan.ceiling??135))
 const group=new T.Group()
 stage.add(group)
 const units=items.filter(i=>i.kind==='climate'||(i.kind==='fan'&&/吊扇|落地扇/.test(i.name)))
  .map(i=>({item:i,room:i.room,
   sync:i.kind==='climate'?airConditioner(group,plan,i):fan(group,plan,items,i)}))
 const surfaces=[]
 group.traverse(o=>{if(o.material)surfaces.push([o.material,o.material.color.clone()])})
 let frames=[],lastFocus=0
 return {
  update(states,focus,values,night,amount=0){
   if(lastFocus!==amount){
    for(const [mat,base] of surfaces)mat.color.copy(base).multiplyScalar(1-.52*amount)
    lastFocus=amount
   }
   lamps.forEach((apply,k)=>apply(values[k],focus,night,1-amount))
   frames=[]
   for(const {item,room,sync} of units){
    const active=amount<.99&&(!focus||focus===room||focus===item.room)
    const frame=sync(states?.[item.id],active)
    if(frame){frame(0);frames.push(frame)}
   }
  },
  get running(){return frames.length>0},
  step(dt){for(const f of frames)f(dt)},
  dispose(){texture.dispose()}
 }
}
