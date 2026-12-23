type Pin={
 el:HTMLElement
 ox:number;oy:number
 x:number;y:number
 w:number;h:number
}
export type PinOffset={dx:number;dy:number;ox:number;oy:number;w:number;h:number}
type Bounds={left:number;right:number;top:number;bottom:number}

// Start at the previous screen offset from the *current* projected anchor.
// This follows the camera without a one-frame delay or a new spiral search.
export function arrangePins(pins:Pin[],bounds:Bounds,previous:WeakMap<HTMLElement,PinOffset>){
 const clamp=(value:number,lo:number,hi:number)=>lo>hi?(lo+hi)/2:Math.max(lo,Math.min(hi,value))
 function constrain(p:Pin){
  p.x=clamp(p.x,bounds.left+p.w,bounds.right-p.w)
  p.y=clamp(p.y,bounds.top+p.h,bounds.bottom-p.h)
 }
 for(const p of pins){
  const old=previous.get(p.el)
  if(old){
   p.x+=old.dx*.86
   p.y+=old.dy*.86
  }
  constrain(p)
 }
 // Separate both neighbours along their line of centres. Using the greater
 // normalised axis keeps the separation continuous as that axis changes.
 for(let pass=0;pass<14;pass++){
  let crowded=false
  for(let i=0;i<pins.length;i++)for(let j=0;j<i;j++){
   const a=pins[i],b=pins[j]
   let dx=a.x-b.x,dy=a.y-b.y
   const w=a.w+b.w,h=a.h+b.h
   if(Math.abs(dx)>=w-.25||Math.abs(dy)>=h-.25)continue
   if(Math.abs(dx)+Math.abs(dy)<.1){
    dx=a.ox-b.ox||.5;dy=a.oy-b.oy||.5
    const len=Math.hypot(dx,dy)
    dx/=len;dy/=len
   }
   const shift=(1/Math.max(Math.abs(dx)/w,Math.abs(dy)/h)-1)/2
   a.x+=dx*shift;a.y+=dy*shift
   b.x-=dx*shift;b.y-=dy*shift
   constrain(a);constrain(b)
   crowded=true
  }
  if(!crowded)break
 }
 for(const {el,x,y,ox,oy,w,h} of pins)previous.set(el,{dx:x-ox,dy:y-oy,ox,oy,w,h})
}
