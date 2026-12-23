import {isTvActive} from './scenes'
import {projector} from './projection'
import {panelWidth,singleCoverage} from './visibility'
import * as T from 'three'

// One projected light map rather than a GPU shadow pass per lamp.
export function lighting(plan,items){
 const map=document.createElement('canvas')
 map.width=768;map.height=512
 const ctx=map.getContext('2d')
 const texture=new T.CanvasTexture(map)
 texture.generateMipmaps=false;texture.minFilter=T.LinearFilter
 const exposure={value:1}
 // Isolate the selected appliance inside the merged house mesh. No extra
 // render target, depth pass or per-frame changes to buffers are needed.
 const center={value:new T.Vector3()},extent={value:new T.Vector3()}
 const emphasis={value:0},ambient={value:0},sideAxis={value:0}
 function highlight(view,amount,night){
  emphasis.value=amount;ambient.value=night
  if(!view?.bounds)return
  const [x,y,z,w,h,d]=view.bounds
  center.value.set(x,y,z);extent.value.set(w,h,d)
  sideAxis.value=Math.abs(Math.sin(view.yaw))>.7?1:0
 }
 function shade(mat,isAppliance=false){
  mat.onBeforeCompile=shader=>{
   shader.uniforms.houseLight={value:texture}
   shader.uniforms.exposureScale=exposure
   Object.assign(shader.uniforms,{isAppliance:{value:isAppliance},focusCenter:center,focusExtent:extent,sideAxis,emphasis,ambientNight:ambient})
   shader.vertexShader='varying vec3 housePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nhousePoint=(modelMatrix*vec4(position,1.)).xyz+vec3(374.,0.,240.);')
   shader.fragmentShader=`uniform sampler2D houseLight;
    uniform float exposureScale, emphasis, ambientNight, sideAxis;
    uniform bool isAppliance;
    uniform vec3 focusCenter, focusExtent;
    varying vec3 housePoint;
   `+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec4 halo=texture2D(houseLight,vec2(housePoint.x/768.,1.-housePoint.z/512.));
    outgoingLight=(outgoingLight+(diffuseColor.rgb+0.09)*halo.rgb*exposureScale)*mix(.32,1.,halo.a);
    if(emphasis>0.){
     vec3 edge=abs(housePoint-focusCenter)-focusExtent;
     bool selected=isAppliance && max(max(edge.x,edge.y),edge.z)<=0.;
     vec3 quiet=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.213,.715,.072))),.39)*.51
       +mix(vec3(.036,.043,.049),vec3(.008,.014,.022),ambientNight);
     vec3 bright=outgoingLight*1.18+diffuseColor.rgb*(.25+.39*ambientNight)+vec3(.005,.009,.012);
     // Rim follows the appliance face, not the surrounding cabinet or floor.
     float side=mix(edge.x,edge.z,sideAxis);
     float rim=smoothstep(-.59,-.07,max(edge.y,side));
     bright+=vec3(.12,.36,.29)*rim;
     outgoingLight=mix(outgoingLight,selected?bright:quiet,emphasis);
    }
    // Roll off sunlit porcelain and white lacquer without clipping seams.
    float peak=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b);
    if(peak>.67)outgoingLight*=(.67+.33*(1.-exp(-3.03*(peak-.67))))/peak;
    #include <opaque_fragment>`)
  }
 }
 let last
 const project=projector(ctx,plan,items)
 function paint(lamps,focus,night,positions){
  exposure.value=.34+night*.96
  const key=JSON.stringify([focus,lamps,positions])
  if(key===last)return
  last=key
  project(lamps,positions,focus)
  texture.needsUpdate=true
 }
 return {paint,shade,highlight,dispose:()=>texture.dispose()}
}

export function curtains(stage,items,ceiling){
 const panels=[],drapes=[],fabrics=[]
 const sight=new T.Vector3()
 function pleat(sheer,side){
  const g=new T.PlaneGeometry(1,ceiling-8,48,1),p=g.attributes.position
  for(let j=0;j<p.count;j++)p.setZ(j,Math.sin(p.getX(j)*Math.PI*22)*1.5)
  g.computeVertexNormals()
  const m=new T.Mesh(g,new T.MeshStandardMaterial({side:T.DoubleSide,color:sheer?0xfffefa:0xbfaa94,transparent:true,opacity:sheer?.49:.97}))
  m.castShadow=!sheer
  fabrics.push({material:m.material,opacity:m.material.opacity,side})
  if(!sheer)drapes.push(m.material)
  stage.add(m)
  return m
 }
 for(const item of items.filter(i=>i.track)){
  const [x,z,width]=item.track
  if(item.single==='left'){
   const mainMesh=pleat(item.sheer,1)
   const cornerMesh=item.corner?pleat(item.sheer,0):null
   if(cornerMesh)cornerMesh.rotation.y=Math.PI/2
   panels.push(positions=>{
    const pos=positions[item.id]
    if(pos==null){mainMesh.visible=false;if(cornerMesh)cornerMesh.visible=false;return}
    const cornerLen=item.corner?item.corner[2]:0
    const cov=singleCoverage(width,cornerLen,pos)
    const left=x-width/2
    mainMesh.scale.x=Math.max(1,cov.main)
    mainMesh.position.set(left+cov.main/2-374,ceiling/2-3,z-240)
    mainMesh.visible=true
    if(cornerMesh&&item.corner){
     const [cx,cz,depth]=item.corner
     const outerZ=cz+depth/2
     cornerMesh.visible=cov.corner>0.5
     if(cornerMesh.visible){
      cornerMesh.scale.x=cov.corner
      cornerMesh.position.set(cx-374,ceiling/2-3,outerZ-cov.corner/2-240)
     }
    }
   })
   continue
  }
  for(const side of [-1,1]){
   const m=pleat(item.sheer,item.room==='study'?-1:1)
   panels.push(positions=>{
    const pos=positions[item.id]
    const span=panelWidth(width,pos??0)
    m.scale.x=span;m.position.set(x-374+side*(width-span)/2,ceiling/2-3,z-240)
    m.visible=pos!=null
   })
  }
 }
 return {
  update:positions=>panels.forEach(fn=>fn(positions)),
  face(camera){
   camera.getWorldDirection(sight)
   for(const {material,opacity,side} of fabrics){
    const near=side===0?-sight.x:-sight.z*side
    material.opacity=opacity*(1-.82*T.MathUtils.smoothstep(near,.06,.49))
   }
  },
  setColor:color=>drapes.forEach(mat=>mat.color.set(color))
 }
}

export function appliances3d(stage,items,ceiling){
 const airerItem=items.find(i=>i.appliance==='airer')
 const tvItem=items.find(i=>i.appliance==='tv')
 const updates=[]
 if(airerItem?.pin){
  const ax=airerItem.pin[0]-374,az=airerItem.pin[1]-240,topY=ceiling-6
  const hostMat=new T.MeshStandardMaterial({color:0xf4f3ef,roughness:.5})
  const host=new T.Mesh(new T.BoxGeometry(62.5,4.9,23),hostMat)
  host.position.set(ax,topY,az);host.castShadow=true;stage.add(host)
  const ledMat=new T.MeshStandardMaterial({color:0xffffff,emissive:0xfff4d6,emissiveIntensity:0,roughness:.3})
  const led=new T.Mesh(new T.BoxGeometry(50,.6,12),ledMat)
  led.position.set(ax,topY-2.55,az);stage.add(led)
  const rack=new T.Group()
  const poleMat=new T.MeshStandardMaterial({color:0xdce0e2,roughness:.35,metalness:.3})
  for(const dz of [-11,11]){
   const pole=new T.Mesh(new T.BoxGeometry(92,1.2,1.2),poleMat)
   pole.position.set(0,0,dz);pole.castShadow=true;rack.add(pole)
  }
  for(const dx of [-36,36]){
   const bar=new T.Mesh(new T.BoxGeometry(1.6,1.2,24),poleMat)
   bar.position.set(dx,0,0);rack.add(bar)
  }
  rack.position.set(ax,topY-6,az);stage.add(rack)
  const wires=[]
  const wireMat=new T.MeshStandardMaterial({color:0x9aa2a6,roughness:.4,metalness:.4})
  for(const dx of [-20,20])for(const dz of [-7,7]){
   const w=new T.Mesh(new T.CylinderGeometry(.25,.25,1,6),wireMat)
   stage.add(w);wires.push({mesh:w,dx,dz})
  }
  updates.push((states,positions)=>{
   const raw=positions?.[airerItem.id]
   const h=raw!=null?raw:1
   const y=54+h*(topY-60)
   rack.position.y=y
   const len=Math.max(1,topY-y)
   for(const w of wires){
    w.mesh.scale.y=len
    w.mesh.position.set(ax+w.dx,y+len/2,az+w.dz)
   }
   const le=airerItem.aux?.light?states?.[airerItem.aux.light]:undefined
   const bri=le?.state==='on'?(typeof le.attributes?.brightness==='number'?le.attributes.brightness/255:1):0
   ledMat.emissiveIntensity=bri*2.4
  })
 }
 if(tvItem?.mount){
  const panel=document.createElement('canvas')
  panel.width=512;panel.height=288
  const ctx=panel.getContext('2d')
  const sky=ctx.createLinearGradient(220,0,270,230)
  sky.addColorStop(0,'#36618b');sky.addColorStop(.65,'#f9d4a7');sky.addColorStop(1,'#6a9eac')
  ctx.fillStyle=sky;ctx.fillRect(0,0,512,288)
  ctx.fillStyle='#fff5db';ctx.beginPath();ctx.arc(329,128,23,0,2*Math.PI);ctx.fill()
  for(const [j,c] of ['#63849a','#355d78','#1e3e58'].entries()){
   ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,288)
   for(let x=0;x<=512;x++)ctx.lineTo(x,156+j*44+22*Math.sin(x*.024+j*1.7)+6*Math.cos(x*.052))
   ctx.lineTo(512,288);ctx.fill()
  }
  const map=new T.CanvasTexture(panel);map.colorSpace=T.SRGBColorSpace
  const scrMat=new T.MeshStandardMaterial({color:0x101923,emissive:0xffffff,emissiveMap:map,roughness:.25})
  const scr=new T.Mesh(new T.PlaneGeometry(80.04,45.0225),scrMat)
  const [px,pz,a]=tvItem.mount
  scr.rotation.y=a
  scr.position.set(px+.09*Math.sin(a)-374,53.9,pz+.09*Math.cos(a)-240)
  stage.add(scr)
  updates.push(states=>{scrMat.emissiveIntensity=isTvActive(tvItem,states)?.86:0})
 }
 return (states,positions)=>updates.forEach(fn=>fn(states,positions))
}
