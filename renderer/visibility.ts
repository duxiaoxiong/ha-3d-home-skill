import type {Item} from './model'

export type Segment = [number,number,number,number]
export type Positions = Record<string,number|null>
export const panelWidth = (width:number, position:number) =>
 width*.5*(1-.89*Math.max(0,Math.min(1,position)))

export const singleCoverage = (mainLen:number, cornerLen:number, position:number) => {
 const p=Math.max(0,Math.min(1,position))
 const total=mainLen+cornerLen
 const covered=total*(1-.89*p)
 return {
  main:Math.min(mainLen,covered),
  corner:Math.max(0,Math.min(cornerLen,covered-mainLen))
 }
}

export function fabric(items:Item[],positions:Positions) {
 const cloth:Segment[]=[],sheer:Segment[]=[]
 for(const item of items){
  if(!item.track)continue
  const [x,z,width]=item.track
  // Do not assume a full opening if a device stops reporting.
  const pos=positions[item.id]??0
  const target=item.sheer?sheer:cloth
  if(item.single==='left'){
   const cornerLen=item.corner?item.corner[2]:0
   const cov=singleCoverage(width,cornerLen,pos)
   const left=x-width/2
   target.push([left,z,left+cov.main,z])
   if(item.corner&&cov.corner>0.5){
    const [cx,cz,depth]=item.corner
    const outerZ=cz+depth/2
    target.push([cx,outerZ-cov.corner,cx,outerZ])
   }
   continue
  }
  const span=panelWidth(width,pos)
  target.push([x-width/2,z,x-width/2+span,z],[x+width/2-span,z,x+width/2,z])
 }
 return {cloth,sheer}
}

// All interior partitions and sliding curtains in this plan are axis-aligned.
// Return distance to the first opaque surface along a unit ray.
export function cast(x:number,z:number,dx:number,dz:number,limit:number,walls:Segment[]){
 let end=limit
 for(let i=0;i<walls.length;i++){
  const edge=walls[i],vertical=edge[0]===edge[2]
  const direction=vertical?dx:dz
  if(Math.abs(direction)<1e-8)continue
  const t=(vertical?edge[0]-x:edge[1]-z)/direction
  if(t<=0||t>=end)continue
  const at=vertical?z+t*dz:x+t*dx
  const j=vertical?1:0
  if((at-edge[j])*(at-edge[j+2])<=1e-6)end=t
 }
 return end
}

export function nearby(x:number,z:number,r:number,edges:Segment[]){
 return edges.filter(([a,b,c,d])=>Math.max(a,c)>=x-r&&Math.min(a,c)<=x+r&&Math.max(b,d)>=z-r&&Math.min(b,d)<=z+r)
}

// Include both sides of every end point so narrow gaps survive at any zoom.
export function visibility(x:number,z:number,r:number,edges:Segment[]){
 const angles=Array.from({length:48},(_,i)=>Math.PI*(i/24-1))
 for(const edge of edges){
  for(const j of [0,2]){
   const dx=edge[j]-x,dz=edge[j+1]-z
   if(dx*dx+dz*dz>r*r)continue
   const a=Math.atan2(dz,dx)
   angles.push(a-.00005,a+.00005)
  }
 }
 angles.sort((a,b)=>a-b)
 const path=new Path2D()
 for(const a of angles){
  const dx=Math.cos(a),dz=Math.sin(a)
  const t=cast(x,z,dx,dz,r,edges)
  path.lineTo(x+t*dx,z+t*dz)
 }
 path.closePath()
 return path
}
