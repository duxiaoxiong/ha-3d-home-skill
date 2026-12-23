import * as T from 'three'

// Target a front panel in plan units. The eye stays on its room side.
// Span includes the adjoining countertop, TV niche or tall cabinet.
export function focusTarget(item,plan){
 return item?.pin ? plan.views?.[item.id] : undefined
}

const {lerp,clamp,smoothstep}=T.MathUtils
const logMix=(a,b,t)=>Math.exp(lerp(Math.log(a),Math.log(b),t))
export function focusCamera(){
 const lens=new T.PerspectiveCamera(30,1,1,12000)
 const center=new T.Vector3()
 let active,progress=0,previous,zoom=1,turn=0,rise=0,moving=false
 return {
  get active(){return active},
  get moving(){return moving},
  get zoom(){return zoom},
  rotate(dx,dy){turn=clamp(turn-dx*.004,-.26,.26);rise=clamp(rise+dy*.004,-.1,.21)},
  zoomBy(f){zoom=clamp(zoom*f,.78,1.35)},
  update(next,now,reduced){
   if(next!==active&&next&&(!progress||reduced)){
    active=next;zoom=1;turn=rise=0
   }
   const target=next&&next===active?1:0
   const dt=previous==null?0:clamp(now-previous,0,48)
   previous=now
   progress=reduced?target:clamp(progress+(target?dt/600:-dt/460),0,1)
   if(progress===0&&!target)active=undefined
   moving=progress!==target||active!==next
   return smoothstep(progress,0,1)
  },
  // Blend orbit parameters instead of flying through walls in a straight line.
  // Rotate high over the room first, lower the eye only on final approach.
  apply(base,tx,tz,aimHeight,yaw,pitch,distance,baseScale,w,h,insets){
   if(!active||!progress)return base
   const {front,span,clear}=active
   const [l,r,t,b]=insets
   const orbit=smoothstep(progress,0,.73),dolly=smoothstep(progress,0,1)
   const descend=smoothstep(progress,.37,1)
   const delta=active.yaw+turn-yaw
   const a=yaw+orbit*Math.atan2(Math.sin(delta),Math.cos(delta))
   const elevation=lerp(pitch,active.pitch+rise,descend)
   const d=logMix(base.isOrthographicCamera?5000:distance,active.distance,dolly)
   const fit=Math.min(Math.max(80,w-l-r)/span[0],Math.max(80,h-t-b)/span[1])*zoom
   const scale=logMix(baseScale,fit,dolly)
   center.set(lerp(tx,front[0],dolly)-374,lerp(aimHeight,front[1],dolly),lerp(tz,front[2],dolly)-240)
   lens.position.setFromSphericalCoords(d,Math.PI/2-elevation,a).add(center)
   lens.lookAt(center)
   lens.near=Math.max(1,lerp(24,d-clear,descend))
   lens.fov=T.MathUtils.radToDeg(2*Math.atan(h/(2*d*scale)))
   const offset=base.view
   lens.setViewOffset(w,h,lerp(offset?.offsetX??(r-l)/2,(r-l)/2,dolly),
    lerp(offset?.offsetY??(b-t)/2,(b-t)/2,dolly),w,h)
   lens.updateMatrixWorld()
   return lens
  }
 }
}
