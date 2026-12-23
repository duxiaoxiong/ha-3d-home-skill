import {finish,floorFinish} from './finishes.mjs'
import * as T from 'three'

// The palette keys are the source finishes in plan.mjs. Extra parts are
// anchored to the original furniture, never to a second set of room coordinates.
export const woodFinishes=new Set(['654532','b38d63','c39868','c69b6a','a57d57','b68557','b88a59','c8a77b','c6a887','d4b488','c2a688','c9ae8c','c7ae90','fffdf5','758682','b9b3a7','eeeae2','c49465','ddb782','9d6847','946044','b57e50',
 'ad754b','d6b490','f4f1ea','c8a982','f5f3ee','e3dccb','eed6b9','bb8250'])
const quilt=new Set(['e1907c','aabcce','e6dac7','d5b9b5','a7b7c8'])
const pillows=new Set(['ffebd9','dce4ea','e6a8b7'])
export const drapeColor={classic:0xc7bdaa,brick:0xc4bba9,wood:0xc9b79c,clay:0xd3c3b4}
export const miniFloor=(id,clay)=>floorFinish(id,clay?'clay':'wood')

// Last field marks wood grain. Floors are inset into a solid slab so the
// raycaster always finds a room even on a seam between boards.
export function miniTiles(id,rects,clay){
 const parts=[],color=miniFloor(id,clay)
 for(const [l,t,r,b] of rects){
  const w=r-l,d=b-t,x=(l+r)/2,z=(t+b)/2
  parts.push(['b',x,z,w,d,11,clay?'b3a393':'9b8267',-14,0,!clay])
  if(clay||!['master','parents','kids','study'].includes(id)){
   parts.push(['b',x,z,w,d,3,color,-3,0,!clay]);continue
  }
  const rows=Math.max(1,Math.round(d/13)),pitch=d/rows
  parts.push(['b',x,z,w,d,2,'97683c',-3])
  for(let i=0;i<rows;i++){
   let start=l
   while(start<r){
    let len=Math.min(r-start,start===l?65+(i*37)%63:114)
    if(r-start-len<24)len=r-start
    const shade=[color,'cfb18e','c6a886','c0a381'][(i+Math.round(start/37))%4]
    parts.push(['b',start+len/2,t+(i+.5)*pitch,len-.34,pitch-.38,1.1,shade,-1.1,0,true])
    start+=len
   }
  }
 }
 return parts
}

// A small linear texture generated once on first use. Plain parts sample
// its white margin, keeping all of the furniture in one draw call.
export function grainTexture(){
 const size=256,data=new Uint8Array(size*size*4)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const k=4*(y*size+x)
  const phase=y+.9*Math.sin(x*.042+y*.12)+2*Math.sin(x*.012+y*.09)
  // Top band: blank paint, middle: oak fibres, lower: fine calcite veins.
  const seam=Math.abs(Math.sin(.044*x+.067*y+.27*Math.sin(.106*x-.018*y)+.05*Math.cos(.52*y)))
  const tone=y<16?255:y<148?239+9*Math.sin(phase*1.4)+6*Math.sin(phase*3.5+x*.03)
   :250-17*Math.exp(-seam*44)+3*Math.sin(.042*x+.096*y)
  data[k]=data[k+1]=data[k+2]=tone
  data[k+3]=255
 }
 const tex=new T.DataTexture(data,size,size)
 tex.generateMipmaps=true
 tex.minFilter=T.LinearMipmapLinearFilter
 tex.magFilter=T.LinearFilter
 tex.needsUpdate=true
 return tex
}

// Stretch a rounded unit cube independently on each axis. Vertices on
// adjoining faces share normals. Thin parts keep their rectangular silhouette.
export function softBox(w,h,d){
 const smallest=Math.min(w,h,d)
 const n=smallest>=6?5:3
 const g=new T.BoxGeometry(1,1,1,n,n,n)
 const {position,normal}=g.attributes,dir=new T.Vector3()
 const rx=Math.min(8,w*.34,d*.34),ry=Math.min(rx,h*.42)
 const axis=v=>v-Math.sign(v)*.5/n
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
  dir.set(axis(x),axis(y),axis(z)).normalize()
  position.setXYZ(i,Math.sign(x)*(w/2-rx)+dir.x*rx,Math.sign(y)*(h/2-ry)+dir.y*ry,
   Math.sign(z)*(d/2-rx)+dir.z*rx)
  dir.y*=rx/ry;dir.normalize()
  normal.setXYZ(i,dir.x,dir.y,dir.z)
 }
 return g
}

export function miniatureParts(objects,clay){
 const out=[],theme=clay?'clay':'wood'
 const box=(x,z,w,d,h,c,y,grain=false)=>out.push(['b',x,z,w,d,h,c,y,0,grain])
 const oval=(x,z,w,d,h,c,y)=>out.push(['s',x,z,w,d,h,c,y])
 const disc=(x,z,w,d,h,c,y)=>out.push(['c',x,z,w,d,h,c,y])
 function blossom(x,z,y,r,c){
  for(let j=0;j<5;j++){
   const a=j*Math.PI*.4
   oval(x+r*Math.cos(a),z+r*Math.sin(a),r*1.6,r*1.6,r*.65,c,y)
  }
  oval(x,z,r*1.7,r*1.7,r,'ffc244',y+.3*r)
 }
 function bunny(x,z,y){
  const cream='fff4dd'
  oval(x,z,13,13,16,cream,y)
  oval(x,z,17,16,15,cream,y+11)
  for(const side of [-1,1]){
   oval(x+side*4,z-3,5,5,14,cream,y+21)
   oval(x+side*4,z-.9,2,3,9,'ffabb4',y+24)
   oval(x+side*3,z+6,2.3,2.3,2.6,'683c45',y+21)
   oval(x+side*5,z+4,6,5,5,cream,y)
  }
  oval(x,z+7.5,2,2,2,'f18e83',y+19)
 }
 for(const [type,x,z,w,d,h,src,y=0,a=0] of objects){
  const color=finish(src,theme)
  if(clay){
   if(src==='fffdf5')continue
   if(src==='f4f0e8'){
    box(x,z,w+5,d+5,h+1,color,y);continue
   }
   if(quilt.has(src)){
    box(x,z,w,d,h+1,color,y-.5)
    blossom(x+w*.25,z-d*.28,y+h+.4,4,'fff2dc')
    blossom(x-w*.27,z+d*.26,y+h+.4,3,'ffedd4')
    continue
   }
   if(pillows.has(src)){
    if(h>3)oval(x,z,w+3,d,11,color,y)
    else box(x,z,w,d,3,color,y+2)
    continue
   }
   if(src==='ba7350'){
    box(x,z,w,d,h+4,color,y-2)
    if(z===objects.find(o=>o[6]==='81432f')?.[2])bunny(x+5,z,21)
    continue
   }
   if(src==='efe3cc'&&w>12)blossom(x,z,y+29,4.2,'ff91b3')
   if(src==='282828'&&y>10){
    // Scalloped felt mat, below the robot's moving overlay.
    disc(x,z,83,108,.11,'cdc2b3',0)
    for(let j=0;j<12;j++){
     const t=j*Math.PI/6
     disc(x+37*Math.cos(t),z+48*Math.sin(t),23,23,.09,'cdc2b3',0)
    }
    disc(x,z,68,90,.05,'d9c8b1',.11)
   }
   if(src==='b86d4e'||src==='a45b3d'||src==='a25d42'){
    box(x,z,w+1,d+1,h+3,color,y);continue
   }
  }else{
   if(src==='fffdf5'){
    box(x,z,w+1.4,d+1.4,2.6,color,y,true);continue
   }
   if(src==='f4f0e8'&&y===0&&h>30){
    box(x,z,w+1,d+1,4,'b59771',0,true)
    const horizontal=w>d
    for(const side of [-1,1]){
     const offset=(Math.max(w,d)-5)/2*side
     box(x+(horizontal?offset:0),z+(horizontal?0:offset),horizontal?4:w+1.2,horizontal?d+1.2:4,h,'d3b894',0,true)
    }
   }
   if(src==='bcd9da'||src==='bfd6d8'){
    // Thin timber lattice on the actual window or sliding leaf.
    const count=Math.max(2,Math.round(w/13))
    for(let i=1;i<count;i++)box(x-w/2+w*i/count,z,1.25,d+.9,h,'c6af8c',y)
    for(let i=1;i<3;i++)box(x,z,w,d+.8,1.2,'c8ae8c',y+h*i/3)
   }
   if(src==='b9b3a7'){
    const horizontal=w>d,n=Math.floor(Math.max(w,d)/6)
    for(let i=0;i<n;i++){
     const u=(i-(n-1)/2)*6
     box(x+(horizontal?u:0),z+(horizontal?0:u),horizontal?2:w+1,horizontal?d+1:2,h,'d9c7ad',0,true)
    }
   }
   if(quilt.has(src)){
    for(const side of [-1,1])for(const gap of [5,8])
     box(x,z+side*(d/2-gap),w,1.2,.35,'f9efdb',y+h)
   }
   if(src==='ddb782'&&h===15){
    // Paired paper lamps on the nightstands.
    disc(x,z,9,9,2,'84562d',h)
    disc(x,z,11,11,9,'ffe7af',h+2)
    disc(x,z,10,10,1,'c58d53',h+11)
   }
   if(src==='282828'&&y>10){
    box(x,z,88,121,.06,'52644c',0)
    for(const side of [-1,1]){
     box(x+side*21,z,40,115,.05,'c3c58f',.06)
     for(let j=-26;j<=26;j++)box(x+side*21,z+j*2.1,40,.36,.04,'a5ae74',.11)
    }
   }
  }
  out.push([type,x,z,w,d,h,color,y,a,!clay&&woodFinishes.has(src)])
 }
 return out
}
