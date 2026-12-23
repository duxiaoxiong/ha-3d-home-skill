import * as T from 'three'

const X=374,Z=240
function makeRadialTex(stops){
 const c=document.createElement('canvas')
 c.width=c.height=64
 const g=c.getContext('2d')
 const r=g.createRadialGradient(32,32,2,32,32,32)
 for(const [o,col] of stops)r.addColorStop(o,col)
 g.fillStyle=r;g.fillRect(0,0,64,64)
 return new T.CanvasTexture(c)
}

export function vacuum3d(stage,plan){
 const [DOCK_X,DOCK_Z]=plan.dock??[-2000,-2000]
 // 1. Floor trail canvas overlay clipped cleanly to room floor polygons
 const W=768,H=512
 const canvas=document.createElement('canvas')
 canvas.width=W;canvas.height=H
 const ctx=canvas.getContext('2d')
 const mask=document.createElement('canvas')
 mask.width=W;mask.height=H
 const mctx=mask.getContext('2d')

 const tex=new T.CanvasTexture(canvas)
 tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter
 const overlayMat=new T.MeshBasicMaterial({
  map:tex,transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2
 })
 const overlay=new T.Mesh(new T.PlaneGeometry(W,H),overlayMat)
 overlay.rotation.x=-Math.PI/2
 overlay.position.set(W/2-X,0.28,H/2-Z)
 overlay.renderOrder=2
 overlay.visible=false
 stage.add(overlay)

 // 2. Living 3D Roborock robot mesh
 const bot=new T.Group()
 const bodyMat=new T.MeshStandardMaterial({color:0xffffff,roughness:.28,metalness:.06})
 const body=new T.Mesh(new T.CylinderGeometry(6.3,6.5,3.2,28),bodyMat)
 body.position.y=1.9;body.castShadow=true;bot.add(body)
 const rim=new T.Mesh(new T.CylinderGeometry(6.55,6.55,.85,28),new T.MeshStandardMaterial({color:0xd8ddd9,roughness:.45}))
 rim.position.y=1.1;bot.add(rim)
 const turret=new T.Mesh(new T.CylinderGeometry(2.15,2.25,1.15,20),new T.MeshStandardMaterial({color:0xedf1ed,roughness:.32}))
 turret.position.set(0,3.9,-.8);turret.castShadow=true;bot.add(turret)
 const front=new T.Mesh(new T.BoxGeometry(3.2,.9,.8),new T.MeshStandardMaterial({color:0x2b3539,roughness:.4}))
 front.position.set(0,1.9,6.2);bot.add(front)
 const ledMat=new T.MeshBasicMaterial({color:0x47d4b4,transparent:true,opacity:.92})
 const led=new T.Mesh(new T.RingGeometry(2.5,3.25,24),ledMat)
 led.rotation.x=-Math.PI/2;led.position.set(0,3.56,0);bot.add(led)

 // Subtle rotating LiDAR scan sector around robot while cleaning
 const fanMat=new T.MeshBasicMaterial({color:0x5ce8d4,transparent:true,opacity:.26,side:T.DoubleSide,depthWrite:false})
 const fanGeo=new T.CircleGeometry(19,20,0,Math.PI*.42)
 const fan=new T.Mesh(fanGeo,fanMat)
 fan.rotation.x=-Math.PI/2
 fan.position.set(0,0.48,0)
 fan.renderOrder=3
 fan.visible=false
 bot.add(fan)

 bot.position.set(DOCK_X-X,0,DOCK_Z-Z)
 stage.add(bot)

 // 3. Expanding radar / water-clean ripple rings under the moving robot
 const ripples=[]
 for(let i=0;i<2;i++){
  const rMat=new T.MeshBasicMaterial({color:0x39d5be,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false})
  const rMesh=new T.Mesh(new T.RingGeometry(6.5,8.0,36),rMat)
  rMesh.rotation.x=-Math.PI/2
  rMesh.position.set(DOCK_X-X,0.44,DOCK_Z-Z)
  rMesh.renderOrder=3
  rMesh.visible=false
  stage.add(rMesh)
  ripples.push({mesh:rMesh,mat:rMat,phase:i*.5})
 }

 // Soft aqua glow disc directly beneath robot when cleaning
 const glowTex=makeRadialTex([
  [0,'rgba(72,232,208,0.62)'],
  [0.5,'rgba(48,200,180,0.24)'],
  [1,'rgba(48,200,180,0)']
 ])
 const glow=new T.Mesh(new T.PlaneGeometry(30,30),new T.MeshBasicMaterial({map:glowTex,transparent:true,depthWrite:false}))
 glow.rotation.x=-Math.PI/2
 glow.position.set(DOCK_X-X,0.36,DOCK_Z-Z)
 glow.renderOrder=2
 glow.visible=false
 stage.add(glow)

 // 4. Flowing luminous shimmer beads gliding along the swept path when actively cleaning
 const beadTex=makeRadialTex([
  [0,'rgba(240,255,252,0.95)'],
  [0.35,'rgba(98,242,220,0.68)'],
  [1,'rgba(72,216,198,0)']
 ])
 const beads=[]
 for(let i=0;i<7;i++){
  const bMat=new T.MeshBasicMaterial({map:beadTex,transparent:true,opacity:0,depthWrite:false})
  const bMesh=new T.Mesh(new T.PlaneGeometry(8.5,8.5),bMat)
  bMesh.rotation.x=-Math.PI/2
  bMesh.position.y=0.42
  bMesh.renderOrder=3
  bMesh.visible=false
  stage.add(bMesh)
  beads.push({mesh:bMesh,mat:bMat,offset:i/7})
 }

 let curX=DOCK_X,curZ=DOCK_Z,targetX=DOCK_X,targetZ=DOCK_Z,curA=0,targetA=0
 let isActive=false,showTrail=false,nightVal=0,clock=0,trailKey='',moving=false
 let trailAlpha=0,targetTrailAlpha=0,hasPainted=false
 let flatPts=[],cumDist=[],totalDist=0

 function rebuildCurve(segs){
  flatPts=[];cumDist=[];totalDist=0
  for(const seg of segs){
   if(seg.length<2)continue
   for(let k=0;k<seg.length;k++){
    const pt=seg[k]
    if(k>0){
     const prev=seg[k-1]
     totalDist+=Math.hypot(pt[0]-prev[0],pt[1]-prev[1])
    }else if(flatPts.length){
     // Keep segment breaks zero-length in flow distance so beads skip smoothly
     totalDist+=0.01
    }
    flatPts.push(pt)
    cumDist.push(totalDist)
   }
  }
 }

 function sampleCurve(u){
  if(flatPts.length<2||totalDist<=0)return null
  const d=Math.max(0,Math.min(1,u))*totalDist
  let lo=0,hi=cumDist.length-1
  while(lo<hi-1){
   const mid=(lo+hi)>>1
   if(cumDist[mid]<=d)lo=mid;else hi=mid
  }
  const d0=cumDist[lo],d1=cumDist[hi],span=Math.max(1e-4,d1-d0)
  const t=(d-d0)/span
  const p0=flatPts[lo],p1=flatPts[hi]
  return [p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t]
 }

 function clipRooms(c){
  c.beginPath()
  for(const [,,rects] of Object.values(plan.rooms)){
   for(const [l,t,r,b] of rects)c.rect(l,t,r-l,b-t)
  }
  c.clip()
 }

 function strokeSegs(c,segs){
  for(const seg of segs){
   if(seg.length<2)continue
   c.beginPath()
   c.moveTo(seg[0][0],seg[0][1])
   for(let k=1;k<seg.length;k++)c.lineTo(seg[k][0],seg[k][1])
   c.stroke()
  }
 }

 function paintTrail(segs,active,night){
  ctx.clearRect(0,0,W,H)
  if(!segs.length){hasPainted=false;overlay.visible=false;tex.needsUpdate=true;return}

  // Step A: Build uniform freshly-mopped floor sheen mask (ZERO uneven overlap!)
  mctx.clearRect(0,0,W,H)
  mctx.save()
  clipRooms(mctx)
  mctx.lineCap='round';mctx.lineJoin='round'
  // Soft feathered outer edge for water-sheen smoothness
  mctx.strokeStyle='rgba(255,255,255,0.45)';mctx.lineWidth=23
  strokeSegs(mctx,segs)
  // Solid core sweep width (~35cm Roborock chassis width)
  mctx.strokeStyle='#ffffff';mctx.lineWidth=17
  strokeSegs(mctx,segs)
  // Tint mask in-place at full alpha so alpha doesn't get squared!
  mctx.globalCompositeOperation='source-in'
  const grad=mctx.createLinearGradient(120,40,620,420)
  grad.addColorStop(0,night?'#4be4ce':'#22b69f')
  grad.addColorStop(.5,night?'#5ad4f5':'#34bda9')
  grad.addColorStop(1,night?'#7ef2d4':'#57ccb7')
  mctx.fillStyle=grad
  mctx.fillRect(0,0,W,H)
  mctx.restore()

  // Composite freshly-mopped sheen onto main overlay in a single clean alpha pass
  ctx.save()
  ctx.globalAlpha=night?(active?.42:.34):(active?.34:.25)
  ctx.drawImage(mask,0,0)
  ctx.restore()

  // Step B: Delicate luminous silk centerline ribbon (refined when idle, vivid when cleaning)
  ctx.save()
  clipRooms(ctx)
  ctx.lineCap='round';ctx.lineJoin='round'
  // Subtle halo along centerline
  ctx.strokeStyle=night?(active?'rgba(130,248,232,0.36)':'rgba(130,248,232,0.20)'):(active?'rgba(255,255,255,0.44)':'rgba(255,255,255,0.26)')
  ctx.lineWidth=active?3.4:2.2
  strokeSegs(ctx,segs)
  // Crisp thin silk thread
  ctx.strokeStyle=night?(active?'rgba(220,255,250,0.84)':'rgba(210,252,245,0.52)'):(active?'rgba(255,255,255,0.86)':'rgba(255,255,255,0.56)')
  ctx.lineWidth=active?1.45:1.0
  strokeSegs(ctx,segs)

  // Highlight recent active tail when cleaning
  const lastSeg=segs[segs.length-1]
  if(active&&lastSeg&&lastSeg.length>=2){
   const tailStart=Math.max(0,lastSeg.length-Math.max(6,Math.round(lastSeg.length*.24)))
   ctx.strokeStyle=night?'rgba(128,255,238,0.82)':'rgba(46,210,188,0.68)'
   ctx.lineWidth=4.2
   ctx.beginPath()
   ctx.moveTo(lastSeg[tailStart][0],lastSeg[tailStart][1])
   for(let k=tailStart+1;k<lastSeg.length;k++)ctx.lineTo(lastSeg[k][0],lastSeg[k][1])
   ctx.stroke()
   ctx.strokeStyle='rgba(245,255,253,0.95)'
   ctx.lineWidth=1.8
   ctx.stroke()
  }
  ctx.restore()

  hasPainted=true
  overlay.visible=trailAlpha>0.01
  tex.needsUpdate=true
 }

 function update(info,night){
  nightVal=night
  if(!info){
   isActive=false;showTrail=false;targetTrailAlpha=0
   targetX=DOCK_X;targetZ=DOCK_Z
   glow.visible=false;fan.visible=false
   ripples.forEach(r=>r.mesh.visible=false)
   beads.forEach(b=>b.mesh.visible=false)
   ledMat.color.setHex(0x47d4b4)
   return
  }
  isActive=!!info.active
  showTrail=!!info.showTrail
  if(info.robot&&isActive){
   const [px,pz]=info.robot
   const dx=px-targetX,dz=pz-targetZ
   if(dx*dx+dz*dz>4)targetA=Math.atan2(dx,dz)
   targetX=px;targetZ=pz
  }else if(info.docked!==false&&!isActive){
   targetX=DOCK_X;targetZ=DOCK_Z;targetA=0
  }else if(info.robot){
   targetX=info.robot[0];targetZ=info.robot[1]
  }
  if(!moving&&Math.hypot(targetX-curX,targetZ-curZ)>80){
   curX=targetX;curZ=targetZ;curA=targetA
   bot.position.set(curX-X,0,curZ-Z);bot.rotation.y=curA
  }
  moving=Math.hypot(targetX-curX,targetZ-curZ)>.4
  const segs=info.path||[]
  targetTrailAlpha=(showTrail&&segs.length)?1:0
  if(segs.length&&showTrail){
   const key=JSON.stringify([isActive,Math.round(night*10),segs.length,segs.at(-1)?.length,segs.at(-1)?.at(-1)])
   if(key!==trailKey){
    trailKey=key
    rebuildCurve(segs)
    paintTrail(segs,isActive,night)
   }
  }else if(!segs.length){
   hasPainted=false;trailKey='';overlay.visible=false
  }
  overlayMat.opacity=trailAlpha
  overlay.visible=hasPainted&&trailAlpha>0.01
  ledMat.color.setHex(isActive?0x38f2dc:0x4bb88e)
  glow.visible=isActive
  fan.visible=isActive
  glow.position.set(curX-X,0.36,curZ-Z)
  if(!isActive){
   ripples.forEach(r=>r.mesh.visible=false)
   beads.forEach(b=>b.mesh.visible=false)
  }else if(!showTrail){
   beads.forEach(b=>b.mesh.visible=false)
  }
 }

 function step(dt){
  clock+=dt
  const fadeDiff=targetTrailAlpha-trailAlpha
  if(Math.abs(fadeDiff)>0.01){
   trailAlpha=Math.max(0,Math.min(1,trailAlpha+Math.sign(fadeDiff)*Math.min(Math.abs(fadeDiff),dt*4.2)))
  }else{
   trailAlpha=targetTrailAlpha
  }
  overlayMat.opacity=trailAlpha
  overlay.visible=hasPainted&&trailAlpha>0.01
  const dx=targetX-curX,dz=targetZ-curZ
  const dist=Math.hypot(dx,dz)
  if(dist>.25){
   const k=Math.min(1,dt*2.8)
   curX+=dx*k;curZ+=dz*k
   let da=targetA-curA
   while(da>Math.PI)da-=Math.PI*2
   while(da<-Math.PI)da+=Math.PI*2
   curA+=da*Math.min(1,dt*6)
   bot.position.set(curX-X,0,curZ-Z)
   bot.rotation.y=curA
   moving=true
  }else{
   moving=false
  }
  if(isActive){
   glow.visible=true
   glow.position.set(curX-X,0.36,curZ-Z)
   const s=1+.12*Math.sin(clock*3.4)
   glow.scale.set(s,s,1)
   fan.visible=true
   fan.rotation.z=clock*2.2
   fanMat.opacity=nightVal?.32:.22
   for(const r of ripples){
    r.mesh.visible=true
    const p=(clock*.55+r.phase)%1
    const sc=1+p*2.6
    r.mesh.scale.set(sc,sc,1)
    r.mesh.position.set(curX-X,0.44,curZ-Z)
    r.mat.opacity=(1-p)*(1-p)*(nightVal?.72:.54)
   }
   if(showTrail&&totalDist>10){
    for(const b of beads){
     const u=(clock*.18+b.offset)%1
     const pt=sampleCurve(u)
     if(pt){
      b.mesh.visible=true
      b.mesh.position.set(pt[0]-X,0.42,pt[1]-Z)
      // Fade softly at start & end of path
      const edge=Math.sin(u*Math.PI)
      b.mat.opacity=edge*(nightVal?.92:.76)
      const bs=.75+.35*edge
      b.mesh.scale.set(bs,bs,1)
     }
    }
   }else{
    beads.forEach(b=>b.mesh.visible=false)
   }
  }
 }

 return {
  update,step,
  setBricks(enabled){
   rim.material.color.set(enabled?0x18599c:0xd8ddd9)
   turret.material.color.set(enabled?0xffbb14:0xedf1ed)
  },
  get running(){return isActive||moving||Math.abs(targetTrailAlpha-trailAlpha)>0.01},
  get pos(){return [curX,curZ]},
  dispose(){
   tex.dispose();glowTex.dispose();beadTex.dispose()
   overlay.geometry.dispose();overlayMat.dispose()
   bot.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
   ripples.forEach(r=>{r.mesh.geometry.dispose();r.mat.dispose()})
   glow.geometry.dispose();glow.material.dispose()
   beads.forEach(b=>{b.mesh.geometry.dispose();b.mat.dispose()})
  }
 }
}
