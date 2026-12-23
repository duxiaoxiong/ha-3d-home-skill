import {fabric,nearby,visibility, type Segment,type Positions} from './visibility'
import type {Item,Point} from './model'

export type Lamp={room:string;bulb:Point;rgb:number[];level:number;spot?:number}
type Geometry={walls:Segment[];rooms:Record<string,[number,number,number[][]]>}

export function projector(ctx:CanvasRenderingContext2D,plan:Geometry,items:Item[]){
 const cache=new Map<string,{key:string;passes:[Path2D,number][]}>()
 function passes(x:number,z:number,r:number,shade:ReturnType<typeof fabric>){
  const cloth=nearby(x,z,r,shade.cloth),sheer=nearby(x,z,r,shade.sheer)
  const name=[x,z,r].join(','),key=JSON.stringify([cloth,sheer])
  const hit=cache.get(name)
  if(hit?.key===key)return hit.passes
  const staticEdges=nearby(x,z,r,plan.walls??[])
  const opaque=staticEdges.concat(cloth)
  const result:[Path2D,number][]=[]
  // The cloth blocks direct light. Sheer panels pass a fraction of the flux.
  // A small distributed source softens the two edges of each projected beam.
  for(const [sx,sz,weight] of [[0,0,.5],[-4,3,.25],[4,-3,.25]]){
   if(sheer.length){
    result.push([visibility(x+sx,z+sz,r+6,opaque),weight*.38])
    result.push([visibility(x+sx,z+sz,r+6,opaque.concat(sheer)),weight*.62])
   }else result.push([visibility(x+sx,z+sz,r+6,opaque),weight])
  }
  cache.set(name,{key,passes:result})
  return result
 }
 return (lamps:Lamp[],positions:Positions,focus:string)=>{
  const shade=fabric(items,positions)
  ctx.fillStyle='#000'
  ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height)
  for(const {bulb:[x,z,radius],rgb,level,spot} of lamps){
   if(level<=0)continue
   const reach=radius*(spot!=null?1.95:2.35)
   const intensity=level*(spot!=null ? .56 : 1)
   const g=ctx.createRadialGradient(x,z,0,x,z,reach)
   // Keep near-field levels proportional, but extend the weak tail into adjacent spaces.
   for(const [at,f] of [[0,.94],[.12,.84],[.29,.52],[.48,.27],[.68,.105],[.88,.025],[1,0]]){
    g.addColorStop(at,'rgba('+rgb.join(',')+','+f*intensity+')')
   }
   // The three recessed lights angle toward the picture wall.
   const wash=spot!=null?ctx.createRadialGradient(x-18,z,0,x-18,z,26):null
   if(wash){
    wash.addColorStop(0,'rgba('+rgb.join(',')+','+level*.87+')')
    wash.addColorStop(.52,'rgba('+rgb.join(',')+','+level*.39+')')
    wash.addColorStop(1,'rgba('+rgb.join(',')+',0)')
   }
   for(const [path,amount] of passes(x,z,reach,shade)){
    ctx.save()
    ctx.clip(path)
    ctx.globalCompositeOperation='lighter'
    ctx.globalAlpha=amount
    ctx.fillStyle=g
    ctx.fillRect(x-reach,z-reach,reach*2,reach*2)
    if(wash){ctx.fillStyle=wash;ctx.fillRect(x-44,z-26,52,52)}
    ctx.restore()
   }
  }
  if(focus){
   ctx.save()
   ctx.globalCompositeOperation='destination-out'
   ctx.fillStyle='rgba(0,0,0,.65)'
   for(const [id,[,,rects]] of Object.entries(plan.rooms)){
    if(id===focus)continue
    for(const [x,z,r,b] of rects)ctx.fillRect(x,z,r-x,b-z)
   }
   ctx.restore()
  }
 }
}
