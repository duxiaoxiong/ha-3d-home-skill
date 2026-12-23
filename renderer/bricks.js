import {finish,floorFinish} from './finishes.mjs'
import * as T from 'three'

// Dimensions stay in plan units. Small parts sit on a 12-unit pitch; only
// the shell is thickened, so openings, tracks and device anchors stay put.
const pitch=12
const blankets=new Set(['e1907c','aabcce','e6dac7','d5b9b5','a7b7c8'])
const studded=new Set(['eeeae2','ddb782','ba7350','b86d4e','a45b3d','a25d42','929764','e6d8c5','e2c3a4','593e36','dce4ea','ffebd9','e6a8b7','eed6b9','bb8250','f2f0ea','f0ede5','d4b488','f4f1ea','f5f3ee','eceae3','f4f3ef','e3dccb','b1aca6','b57e50','946044','282828','9d6847'])
export const brickFloor=id=>floorFinish(id,'brick')

// Output the same colored parts for both WebGL and the canvas plan.
export function brickParts(objects){
 const parts=[],caps=[]
 const block=(x,z,w,d,h,c,y,a=0)=>parts.push(['b',x,z,w,d,h,c,y,a])
 const stud=(x,z,c,y,r=3.65)=>parts.push(['o',x,z,r*2,r*2,2.5,c,y,0])
 function wall(x,z,w,d,h,y){
  const alongX=w>d,len=Math.max(w,d),thick=11
  const rows=Math.max(1,Math.round(h/14)),rise=h/rows
  const face=(mid,l,base,height,color)=>block(x+(alongX?mid:0),z+(alongX?0:mid),
   alongX?l:thick,alongX?thick:l,height,color,base)
  // Stagger the seams, leaving the ends at the original door jambs.
  for(let j=0;j<rows;j++){
   let start=0
   while(start<len){
    let size=Math.min(len-start,j%2&&start===0?24:48)
    if(len-start-size<10)size=len-start
    face(start+size/2-len/2,size-.38,y+rise*j,rise-.32,
     j===0&&y===0&&rows>2?'b0a493':j%2?'e7e1d7':'f4f0e7')
    start+=size
   }
  }
  const n=Math.max(1,Math.floor(len/pitch))
  for(let i=0;i<n;i++){
   const u=(i-(n-1)/2)*pitch
   const sx=x+(alongX?u:0),sz=z+(alongX?0:u),sy=y+h-.32
   if(caps.some(([cx,cz,cy])=>Math.abs(cy-sy)<3&&Math.hypot(cx-sx,cz-sz)<9))continue
   caps.push([sx,sz,sy]);stud(sx,sz,'f5f1e8',sy)
  }
 }
 for(const [type,x,z,w,d,h,original,y=0,a=0] of objects){
  if(original==='fffdf5')continue // plain coping is replaced by studded bricks
  if(original==='f4f0e8'){wall(x,z,w,d,h,y);continue}
  const c=finish(original,'brick')
  if(type!=='b'){
   // Round plates for leaves and pots.
   parts.push(['c',x,z,w,d,h,c,y,a])
   if(type==='s'&&w>7)stud(x,z,c,y+h,2.25)
   continue
  }
  const quilt=blankets.has(original)
  if(quilt){
   const nx=3,nz=4
   for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)
    block(x+((i+.5)/nx-.5)*w,z+((j+.5)/nz-.5)*d,w/nx-.35,d/nz-.35,h,c,y)
  }else block(x,z,w,d,h,c,y,a)
  if(!quilt&&!studded.has(original))continue
  if(Math.min(w,d)<8.5)continue
  const nx=Math.max(1,Math.floor(w/pitch)),nz=Math.max(1,Math.floor(d/pitch))
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   if((quilt||Math.max(w,d)>48)&&i&&j&&i<nx-1&&j<nz-1)continue
   const u=(i-(nx-1)/2)*pitch,v=(j-(nz-1)/2)*pitch
   const sx=x+u*Math.cos(a)+v*Math.sin(a),sz=z-u*Math.sin(a)+v*Math.cos(a)
   if(objects.some(([,cx,cz,cw,cd,ch,,cy=0])=>cy<=y+h+2.5&&cy+ch>y+h&&
    Math.abs(cx-sx)<cw/2+2.9&&Math.abs(cz-sz)<cd/2+2.9))continue
   stud(sx,sz,c,y+h,Math.min(3.6,w*.33,d*.33))
  }
 }
 return parts
}

export function brickTiles(id,rects){
 const tiles=[]
 for(const [l,t,r,b] of rects){
  const w=r-l,d=b-t,x=(l+r)/2,z=(t+b)/2
  // Recessed grout below the original zero plane.
  tiles.push(['b',x,z,w,d,5,'b5a48e',-7],
   ['b',x,z,w,d,1.2,'947c63',-2])
  const nx=Math.max(1,Math.round(w/34)),nz=Math.max(1,Math.round(d/34))
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   const tx=l+(i+.5)*w/nx,tz=t+(j+.5)*d/nz
   tiles.push(['b',tx,tz,w/nx-.34,d/nz-.34,1,brickFloor(id),-1])
  }
 }
 return tiles
}

// Sweep the expanded footprint in horizontal strips. Interior walls and
// adjacent room rectangles never create an extra rim or clickable area.
export function baseplate(rooms){
 const rects=Object.values(rooms).flatMap(([,,r])=>r)
 const parts=[],edge=18
 const cuts=[...new Set(rects.flatMap(([,t,,b])=>[t-edge,b+edge]))].sort((a,b)=>a-b)
 for(let i=1;i<cuts.length;i++){
  const top=cuts[i-1],bottom=cuts[i],z=(top+bottom)/2
  const spans=rects.filter(([,t,,b])=>t-edge<z&&b+edge>z).sort(([l],[r])=>l-r)
  const runs=[]
  for(const [l,,r] of spans){
   const last=runs[runs.length-1]
   if(last&&last[1]>=l-edge)last[1]=Math.max(last[1],r+edge)
   else runs.push([l-edge,r+edge])
  }
  for(const [l,r] of runs){
   parts.push(['b',(l+r)/2,z,r-l,bottom-top,7,'78695a',-16],
    ['b',(l+r)/2,z,r-l,bottom-top,5,'a38f79',-9])
  }
 }
 const near=(x,z,k)=>rects.some(([l,t,r,b])=>x>=l-k&&x<=r+k&&z>=t-k&&z<=b+k)
 const studs=[]
 function add(x,z){
  if(near(x,z,10)||studs.some(([px,pz])=>Math.hypot(x-px,z-pz)<10))return
  studs.push([x,z])
  parts.push(['o',x,z,7.4,7.4,2.5,'c6b6a2',-4])
 }
 for(const [l,t,r,b] of rects){
  for(let x=l-12;x<=r+12;x+=pitch){add(x,t-12);add(x,b+12)}
  for(let z=t;z<=b;z+=pitch){add(l-12,z);add(r+12,z)}
 }
 return parts
}

// Indexed rings give the rim a highlight and darken contact edges without
// adding a mesh per stud. Coordinates are baked for the projected light map.
export function brickGeometry(parts,originX,originZ){
 // Four rings, three side bands and a top fan. Studs sit flush against
 // another part so their underside is never visible.
 let vertices=0,triangles=0
 for(const [type] of parts){
  const n=type==='b'?8:12
  vertices+=4*n
  triangles+=6*n+(n-2)*(type==='o'?1:2)
 }
 const pos=new Float32Array(vertices*3),rgb=new Float32Array(vertices*3)
 const indices=vertices>=65535?new Uint32Array(triangles*3):new Uint16Array(triangles*3)
 let v=0,t=0
 function triangle(a,b,c){indices[t++]=a;indices[t++]=b;indices[t++]=c}
 const circle=Array.from({length:12},(_,i)=>[Math.cos(i*Math.PI/6),Math.sin(i*Math.PI/6)])
 const color=new T.Color()
 for(const [type,x,z,w,d,h,c,y,a=0] of parts){
  color.set('#'+c)
  const round=type!=='b',peg=type==='o',n=round?12:8
  const cos=Math.cos(a),sin=Math.sin(a)
  const bevel=Math.min(peg?.5:1.05,w*.14,d*.14,h*.28)
  let prev
  function ring(offset,height,shade){
   const base=v/3
   const u=w/2-offset,r=d/2-offset,k=bevel*.72
   const corners=round?null:[[u-k,-r],[u,-r+k],[u,r-k],[u-k,r],[-u+k,r],[-u,r-k],[-u,-r+k],[-u+k,-r]]
   for(let i=0;i<n;i++){
    const p=round?u*circle[i][0]:corners[i][0],q=round?r*circle[i][1]:corners[i][1]
    pos[v]=x-originX+p*cos+q*sin;pos[v+1]=y+height;pos[v+2]=z-originZ-p*sin+q*cos
    rgb[v]=color.r*shade;rgb[v+1]=color.g*shade;rgb[v+2]=color.b*shade
    v+=3
    if(prev!==undefined){
     const j=(i+1)%n
     triangle(prev+i,base+i,base+j)
     triangle(prev+i,base+j,prev+j)
    }
   }
   prev=base
   return base
  }
  const bottom=ring(peg?-.45:bevel,0,peg?.38:.65)
  ring(0,bevel,peg?.72:.92)
  ring(0,h-bevel,1)
  const top=ring(bevel*.85,h,1.02)
  for(let i=1;i<n-1;i++){
   triangle(top,top+i+1,top+i)
   if(!peg)triangle(bottom,bottom+i,bottom+i+1)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(pos,3))
 g.setAttribute('color',new T.BufferAttribute(rgb,3))
 g.setIndex(new T.BufferAttribute(indices,1))
 g.computeVertexNormals()
 return g
}

export function drawBrickPlan(ctx,parts){
 for(const [type,x,z,w,d,,c,,angle] of parts){
  ctx.save()
  ctx.translate(x,z);ctx.rotate(-angle)
  ctx.fillStyle='#'+c;ctx.beginPath()
  if(type==='b')ctx.rect(-w/2,-d/2,w,d)
  else ctx.ellipse(0,0,w/2,d/2,0,0,Math.PI*2)
  if(type==='o'){ctx.shadowColor='#13264488';ctx.shadowOffsetY=1.5}
  ctx.fill();ctx.strokeStyle=type==='o'?'#ffffff85':'#152b4c50'
  ctx.lineWidth=.8;ctx.stroke();ctx.restore()
 }
}
