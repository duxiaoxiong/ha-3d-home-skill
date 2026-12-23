import * as T from 'three'

// Trace from a wall fragment down the viewing ray to the floor. Only reveal
// the wall if that ray enters the selected room (any room in the overview).
// The opaque and frosted passes share the original wall geometry and shadow.
export function cutaway(plan){
 const ceiling=plan.ceiling??135
 const canvas=document.createElement('canvas')
 canvas.width=384;canvas.height=256
 const ctx=canvas.getContext('2d')
 const mask=new T.CanvasTexture(canvas)
 mask.generateMipmaps=false
 mask.minFilter=T.LinearFilter
 const direction={value:new T.Vector3()}
 const opaque={value:0}
 let last
 function select(room,camera){
  camera.getWorldDirection(direction.value)
  if(last===room)return
  last=room
  ctx.clearRect(0,0,384,256)
  ctx.fillStyle='#fff'
  for(const [id,[,,areas]] of Object.entries(plan.rooms)){
   if(room&&id!==room)continue
   for(const [l,t,r,b] of areas)ctx.fillRect(l*.5,t*.5,(r-l)*.5,(b-t)*.5)
  }
  mask.needsUpdate=true
 }
 function apply(mat,ghost){
  const shade=mat.onBeforeCompile
  mat.customProgramCacheKey=()=>ghost?'front-glass':'solid-wall'
  mat.onBeforeCompile=(shader,renderer)=>{
   shade(shader,renderer)
   shader.uniforms.visibleFloor={value:mask}
   shader.uniforms.sight=direction
   shader.uniforms.keepSolid=opaque
   shader.fragmentShader=`uniform sampler2D visibleFloor;
    uniform vec3 sight;
    uniform float keepSolid;
    float roomBehind(vec2 p){
     return texture2D(visibleFloor,vec2(p.x/768.,1.-p.y/512.)).a;
    }
   `+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 ray=isOrthographic?sight:normalize(housePoint-vec3(374.,0.,240.)-cameraPosition);
    float slope=length(ray.xz);
    vec2 stepDir=ray.xz/max(slope,.001);
    float depth=min(175.,housePoint.y*slope/max(-ray.y,.12));
    vec2 base=housePoint.xz;
    float covered=max(roomBehind(base+stepDir*min(depth,16.)),roomBehind(base+stepDir*depth));
    vec3 surface=inverseTransformDirection(normal,viewMatrix);
    float crossing=abs(dot(surface.xz,stepDir));
    // Preserve the outline on grazing faces and keep a milky top edge.
    float facing=mix(.35,.97,smoothstep(.06,.55,crossing));
    float fade=facing*covered*smoothstep(2.,11.,depth)*smoothstep(5.,22.,housePoint.y)
     *smoothstep(.04,.19,slope)*(1.-keepSolid);
    ${ghost?`
    if(fade<.008)discard;
    float rim=smoothstep(${(ceiling-4).toFixed(2)},${(ceiling-1).toFixed(2)},housePoint.y);
    vec3 frost=mix(vec3(.47,.55,.53),vec3(.065,.11,.13),ambientNight);
    outgoingLight=mix(outgoingLight,frost,.6*fade);
    diffuseColor.a=mix(1.,.115+.15*rim,fade);
    `:`if(fade>=.008)discard;`}
    #include <opaque_fragment>`)
  }
 }
 return {apply,select,solid(value){opaque.value=value},dispose:()=>mask.dispose()}
}
