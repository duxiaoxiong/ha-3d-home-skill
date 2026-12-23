import {LitElement,html,nothing,unsafeCSS} from 'lit'
import {repeat} from 'lit/directives/repeat.js'
import {keyed} from 'lit/directives/keyed.js'
import {live} from 'lit/directives/live.js'
import css from './style.css?inline'
import markerCss from './markers.css?inline'
import {deviceIcon} from './marker-icons'
import {focusTarget} from './device-view.js'
import {glyph} from './controls'
import {scene} from './scene.js'
import {arrangePins,type PinOffset} from './pin-layout'
import {sunlight,vent} from './atmosphere.js'
import type {Lamp} from './projection'
import {defaults,readPins,shortName,limit} from './favorites'
import {renderDetailPanel,type DetailHost} from './detail'
import {
 Item,Config,Entity,Hass,Layer,Theme,themes,isTheme,
 applianceAlertInfo,applianceSummary,bathHeaterActive,bathHeaterModes,brightness,defaultRoborockSegments,dishwasherActive,dishwasherRemainingMinutes,display,friendlyName,known,layers,matches,
 position,rgb,roborockRoomToKey,washerActive,washerRemainingMinutes
} from './model'
import {
 BEDROOM_AMBIENT_LIGHTS,CurtainPreset,HomeSceneId,
 inspectAway,inspectHomeCounts,inspectRoomPower,isSafeFan,isTvActive,sceneIcon
} from './scenes'

const overview={x:374,z:240,width:750,depth:480}
// Sibling filter passes see the same scene; controls stay outside the filters.
const frost=html`<div class="frost" aria-hidden="true"><i></i></div>`
type View=typeof overview
type LayoutMode='wide'|'tablet-portrait'|'mobile'|'landscape-compact'
type SheetSnap='peek'|'half'|'full'
type MapScene={
 setTheme:(theme:Theme)=>void
 flat?:boolean;running?:boolean;focusing?:boolean;zoom?:number;
 tick?:(dt:number)=>void;draw:Function;project:Function;pick:Function;
 reset?:()=>void;resetTransform?:()=>void;top?:()=>void;
 rotate?:(x:number,y:number)=>void;zoomBy?:(f:number)=>void;panBy?:(dx:number,dy:number)=>void;
 dispose:()=>void
}

function frame(plan:Config['plan'],room:string):View{
 const rects=plan.rooms[room][2]
 const [l,t,r,b]=[0,1,2,3].map(n=>(n<2?Math.min:Math.max)(...rects.map(a=>a[n])))
 return {x:(l+r)/2,z:(t+b)/2,width:Math.max(195,(r-l)*1.18),depth:Math.max(159,(b-t)*1.16)}
}

interface RowSliderGesture {
 pointerId:number|null
 dirty:boolean
 committed:boolean
 val:number
}

class Space extends LitElement {
 static styles=[unsafeCSS(css),unsafeCSS(markerCss)]
 private theme:Theme='classic'
 private cfg!:Config
 private ha?:Hass
 private model?:MapScene
 private room=''
 private layer:Layer='全屋'
 private sunMode='自动'
 private get solar(){return sunlight(this.sunMode,this.ha?.states['sun.sun'])}
 private get night(){return this.solar.night>=.5}
 private dark=0
 private full=true
 private drawer=false
 private sidebarCollapsed=false
 private sheetSnap:SheetSnap='half'
 private landscapeMode:'split'|'map'|'panel'='split'
 private mainW=1024
 private mainH=768
 private flatView=false
 private tags=true
 private optionsOpen=false
 private feedback:{kind:'info'|'ok'|'warn'|'err';text:string}|null=null
 private feedbackTimer=0
 private detail?:Item
 private snapBeforeDetail:SheetSnap='half'
 private showCloseup=false
 private get closeup(){return this.detail&&!this.model?.flat?focusTarget(this.detail,this.cfg.plan):undefined}
 private get inspecting(){return this.showCloseup&&!!this.closeup}
 private tab:'quick'|'all'|'edit'='quick'
 private pins:string[]=[]
 private draft:string[]=[]
 private beforeEdit:'quick'|'all'='quick'
 private onlyLitLights=false
 private onlyActiveEnv=false
 private awayConfirm=false
 private batchBusy=false
 private collapsedGroups=new Set<string>()
 private linkedCurtains=new Set<string>()
 private lampHintDismissed=false
 private focusReturnId=''
 private get pinKey(){
  const user=(this.ha as Hass & {user?:{id:string}})?.user?.id??'preview'
  return 'atlas.pins.v1.'+user+'.'+this.room
 }
 private get roomItems(){return this.cfg.items.filter(i=>i.room===this.room&&!i.ac)}
 private get layoutMode():LayoutMode{
  if(this.mainH>0&&this.mainH<500&&this.mainW>this.mainH)return 'landscape-compact'
  if(this.mainW>0&&this.mainW<600&&this.mainH>=this.mainW)return 'mobile'
  if(this.mainW>=600&&this.mainW<900&&this.mainH>this.mainW)return 'tablet-portrait'
  return 'wide'
 }
 private get isBottomSheet(){return this.layoutMode==='mobile'||(this.layoutMode==='tablet-portrait'&&this.mainW<720)}
 private get isMobileHome(){return (this.isBottomSheet||this.layoutMode==='tablet-portrait')&&!this.drawer&&!this.room&&this.layer==='全屋'}
 private scrollBeforeDetail=0
 private dragValues=new Map<string,number>()
 private preview3dValues=new Map<string,number>()
 private rowSliderDrags=new Map<string,RowSliderGesture>()
 private confirmKey=''
 private confirmTimer=0
 private cameraBust=Date.now()
 private roborockSegs:Record<string,number>={...defaultRoborockSegments}
 private roborockFetched=false
 private vacTrail:{robot?:[number,number];path:[number,number][][]}|null=null
 private showVacTrail=false
 private vacWasRunning=false
 private vacTimer=0
 private vacBusy=false
 private cleanSelection:string[]=[]
 private activeCleanRoomsList:string[]=[]
 private mapZoom=false
 private progDrawers=new Set<string>()
 private held?:{pointer:number;x:number;y:number;timer:number;cancelled:boolean;item:Item}
 private stagePointers=new Map<number,{x:number;y:number}>()
 private multiTouchLock=false
 private pinchPrev?:{dist:number;midX:number;midY:number}
 private lastTap?:{time:number;x:number;y:number}
 private sheetDrag?:{pointerId:number;startY:number;startH:number;moved:boolean}
 private pinOffsets=new WeakMap<HTMLElement,PinOffset>()
 private pinBounds=''
 private pinLayoutKey=''
 private roomTap=false
 private stamp=0
 private lastLamp=''
 private lost=false
 private life?:AbortController
 private observer?:ResizeObserver
 private visible?:IntersectionObserver
 private inView=true
 private redraw=false
 private lastFrame=0
 private raf=0
 private motion?:{start:number;from:View;to:View}
 private view={...overview}
 private drag?:{x:number;y:number;distance:number;pointer:number}
 private curtainValues:Record<string,number|null>={}
 private targetValues:Record<string,number|null>={}
 private lampValues:Lamp[]=[]
 private lampFade?:{start:number;from:Lamp[]}
 private lit=new Set<string>()
 private get offline(){return !this.ha||this.ha.connected===false}
 private state(i:Item){return this.ha?.states[i.id]}

 private notify(kind:'info'|'ok'|'warn'|'err',text:string,autoClearMs=0){
  clearTimeout(this.feedbackTimer)
  this.feedback=text?{kind,text}:null
  if(text&&autoClearMs>0){
   this.feedbackTimer=window.setTimeout(()=>{
    if(this.feedback?.text===text){this.feedback=null;this.requestUpdate()}
   },autoClearMs)
  }
  this.requestUpdate()
 }

 setConfig(c:Config){
  if(!c?.plan?.rooms||!Array.isArray(c.items))throw new Error('缺少房间数据')
  const reset=this.cfg&&this.cfg!==c
  if(!this.cfg||this.cfg.styleMode!==c.styleMode||this.cfg.demo!==c.demo){
   this.theme=isTheme(c.styleMode)?c.styleMode:'classic'
   if(!c.demo){
    try{
     const saved=localStorage.getItem('atlas.style.v1')
     if(isTheme(saved))this.theme=saved
    }catch{/* Storage is optional in embedded views. */}
   }
  }
  this.cfg=c
  this.vacTrail=null;this.roborockFetched=false
  this.roborockSegs=c.demo?Object.fromEntries(Object.keys(c.names).map((k,n)=>[k,n+1])):{}
  this.view={...(c.plan.view??overview)}
  try{this.lampHintDismissed=localStorage.getItem('atlas.lampHint.v1')==='1'}catch{/* ignore */}
  if(reset){this.dispose();this.room=''}
  this.requestUpdate()
 }
 private changeTheme(ev:Event){
  const next=(ev.currentTarget as HTMLSelectElement).value
  if(!isTheme(next)||next===this.theme)return
  this.model?.setTheme(next)
  this.theme=next
  if(!this.cfg.demo){
   try{localStorage.setItem('atlas.style.v1',next)}catch{/* Session only. */}
  }
  this.requestUpdate()
 }
 set hass(h:Hass){
  const prev=this.ha;this.ha=h
  for(const [id,p] of this.pending){
   const e=h.states[id]
   if(h.connected===false||!known(e)||p.matches(e)){
    clearTimeout(p.timer);this.pending.delete(id)
    if(known(e)&&h.connected!==false&&p.matches(e))this.notify('ok',p.label+' 已更新',2000)
   }
  }
  if(this.cfg&&!this.roborockFetched&&!this.cfg.demo&&h.connected!==false&&h.callWS){
   this.roborockFetched=true
   void this.syncRoborockMaps(h)
   void this.fetchVacPath(false)
  }
  const nowRunning=this.vacRunning()
  if(nowRunning!==this.vacWasRunning){
   this.vacWasRunning=nowRunning
   if(nowRunning)this.vacTrail=null
   if(!nowRunning)this.activeCleanRoomsList=[]
   if(!this.cfg?.demo&&h.connected!==false&&h.callWS)void this.fetchVacPath(true)
  }
  const changed=this.cfg?.items.some(i=>h.states[i.id]!==prev?.states[i.id]||(i.aux&&Object.values(i.aux).some(id=>h.states[id]!==prev?.states[id])))||Object.values(BEDROOM_AMBIENT_LIGHTS).some(id=>h.states[id]!==prev?.states[id])
  if(!prev||h.connected!==prev.connected||h.states['sun.sun']!==prev.states['sun.sun']||changed)this.requestUpdate()
 }
 private vacRunning(){
  const vac=this.cfg?.items.find(i=>i.appliance==='vacuum')
  if(!vac||!this.ha?.states)return false
  const e=this.ha.states[vac.id],c=vac.aux?this.ha.states[vac.aux.cleaning]:undefined
  return c?.state==='on'||e?.state==='cleaning'||e?.state==='returning'
 }
 private async fetchVacPath(refresh:boolean){
  const cfg=this.cfg
  if(!cfg||cfg.demo||this.vacBusy||this.offline||!this.ha?.callWS)return
  const vac=cfg.items.find(i=>i.appliance==='vacuum')
  if(!vac?.mapTransform||vac.id.startsWith('sample.'))return
  if(!refresh&&this.vacTrail?.robot)return
  this.vacBusy=true
  try{
   const res=await this.ha.callWS<{response?:Record<string,{x:number;y:number}>}>({
    type:'call_service',domain:'roborock',service:'get_vacuum_current_position',target:{entity_id:vac.id},return_response:true
   })
   const pt=res.response?.[vac.id]
   if(!pt||cfg!==this.cfg)return
   const [a,b,c,d,e,f]=vac.mapTransform
   const robot:[number,number]=[a*pt.x+b*pt.y+c,d*pt.x+e*pt.y+f]
   if(!robot.every(Number.isFinite)||!Object.values(cfg.plan.rooms).some(r=>r[2].some(([l,t,x,z])=>
    robot[0]>=l&&robot[0]<=x&&robot[1]>=t&&robot[1]<=z)))return
   const path=this.vacTrail?.path[0]?.slice(-499)??[]
   const last=path[path.length-1]
   if(!last||Math.hypot(last[0]-robot[0],last[1]-robot[1])>1)path.push(robot)
   this.vacTrail={robot,path:[path]};this.schedule()
  }catch{if(refresh&&this.detail===vac)this.notify('warn','无法获取位置，请检查地图与服务',2400)}
  finally{this.vacBusy=false}
 }
 private vacDrawInfo(){
  const active=this.vacRunning()
  const inspecting=this.detail?.appliance==='vacuum'
  const showTrail=active||inspecting||this.showVacTrail
  if(this.cfg?.demo){
   const path=this.cfg.plan.route??[]
   return {active,showTrail,docked:!active,robot:active?path[path.length-1]:this.cfg.plan.dock,path:[path]}
  }
  return {
   active,
   showTrail,
   docked:!active,
   robot:this.vacTrail?.robot,
   path:this.vacTrail?.path??[]
  }
 }
 private async syncRoborockMaps(h:Hass){
  const vac=this.cfg?.items.find(i=>i.appliance==='vacuum')
  if(!vac?.mapTransform||!h.callWS)return
  try{
   const res=await h.callWS<{response?:Record<string,{maps?:{rooms?:Record<string,string>}[]}>}>({
    type:'call_service',domain:'roborock',service:'get_maps',target:{entity_id:vac.id},return_response:true
   })
   const rooms=res?.response?.[vac.id]?.maps?.[0]?.rooms
   if(!rooms)return
   const next:Record<string,number>={...defaultRoborockSegments}
   for(const [idStr,name] of Object.entries(rooms)){
    const key=roborockRoomToKey(name),num=Number(idStr)
    if(key&&Number.isFinite(num))next[key]=num
   }
   this.roborockSegs=next
   this.requestUpdate()
  }catch{/* keep verified default segments */}
 }
 connectedCallback(){super.connectedCallback();this.requestUpdate()}
 disconnectedCallback(){super.disconnectedCallback();this.dispose()}
 private dispose(){
  this.optionsOpen=false
  this.cancelHold()
  clearTimeout(this.confirmTimer);this.confirmKey=''
  clearTimeout(this.feedbackTimer);this.feedback=null
  clearInterval(this.vacTimer);this.vacTimer=0
  this.dragValues.clear();this.preview3dValues.clear();this.rowSliderDrags.clear()
  this.stagePointers.clear();this.multiTouchLock=false;this.pinchPrev=undefined
  for(const p of this.pending.values())clearTimeout(p.timer)
  this.pending.clear()
  cancelAnimationFrame(this.raf);this.raf=0;this.life?.abort();this.observer?.disconnect()
  this.visible?.disconnect();this.lastFrame=0
  this.model?.dispose();this.model=undefined;this.motion=undefined
 }
 private attachScene(){
  const main=this.renderRoot.querySelector<HTMLElement>('main')!
  const stage=this.renderRoot.querySelector<HTMLElement>('.stage')!
  const canvas=this.renderRoot.querySelector('canvas')!
  this.mainW=main.clientWidth||window.innerWidth
  this.mainH=main.clientHeight||window.innerHeight
  this.model=scene(canvas,this.cfg.plan,this.cfg.items,this.theme) as MapScene
  this.life=new AbortController()
  const options={signal:this.life.signal}
  const wake=()=>this.requestUpdate()
  this.visible=new IntersectionObserver(([entry])=>{this.inView=entry.isIntersecting;if(this.inView)wake()})
  this.visible.observe(canvas)
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',wake,options)
  const clock=window.setInterval(()=>{if(!document.hidden&&!known(this.ha?.states['sun.sun']))wake()},60000)
  this.life.signal.addEventListener('abort',()=>clearInterval(clock))
  this.vacTimer=window.setInterval(()=>{
   if(!document.hidden&&this.inView&&this.vacRunning())void this.fetchVacPath(true)
  },6000)
  this.life.signal.addEventListener('abort',()=>{clearInterval(this.vacTimer);this.vacTimer=0})

  // Capture-phase multi-touch coordinator across canvas + all 3D pins:
  // Any second finger IMMEDIATELY cancels lamp tap/long-press/room pick and switches to pinch-zoom & pan.
  stage.addEventListener('pointerdown',(ev:PointerEvent)=>{
   this.roomTap=false
   this.stagePointers.set(ev.pointerId,{x:ev.clientX,y:ev.clientY})
   if(this.stagePointers.size>=2){
    this.multiTouchLock=true
    this.cancelHold()
    this.drag=undefined
    const pts=Array.from(this.stagePointers.values())
    this.pinchPrev={
     dist:Math.max(10,Math.hypot(pts[1].x-pts[0].x,pts[1].y-pts[0].y)),
     midX:(pts[0].x+pts[1].x)/2,
     midY:(pts[0].y+pts[1].y)/2
    }
   }
  },{capture:true,signal:this.life.signal})

  stage.addEventListener('pointermove',(ev:PointerEvent)=>{
   if(!this.stagePointers.has(ev.pointerId))return
   this.stagePointers.set(ev.pointerId,{x:ev.clientX,y:ev.clientY})
   if(this.stagePointers.size>=2){
    this.multiTouchLock=true
    this.cancelHold()
    const pts=Array.from(this.stagePointers.values())
    const dist=Math.max(10,Math.hypot(pts[1].x-pts[0].x,pts[1].y-pts[0].y))
    const midX=(pts[0].x+pts[1].x)/2,midY=(pts[0].y+pts[1].y)/2
    if(this.pinchPrev){
     const factor=dist/this.pinchPrev.dist
     if(Math.abs(factor-1)>0.002)this.model?.zoomBy?.(factor)
     const dx=midX-this.pinchPrev.midX,dy=midY-this.pinchPrev.midY
     if(Math.abs(dx)+Math.abs(dy)>0.5)this.model?.panBy?.(dx,dy)
     this.schedule()
    }
    this.pinchPrev={dist,midX,midY}
   }
  },{capture:true,signal:this.life.signal})

  const releaseStagePointer=(ev:PointerEvent)=>{
   this.stagePointers.delete(ev.pointerId)
   if(this.stagePointers.size<2)this.pinchPrev=undefined
   if(this.stagePointers.size===0&&this.multiTouchLock){
    // Keep multiTouchLock true through the current event dispatch so final pointerup/click cannot fire a lamp toggle
    queueMicrotask(()=>{if(this.stagePointers.size===0)this.multiTouchLock=false})
   }
  }
  stage.addEventListener('pointerup',releaseStagePointer,{capture:true,signal:this.life.signal})
  stage.addEventListener('pointercancel',releaseStagePointer,{capture:true,signal:this.life.signal})

  // Mouse wheel zoom on desktop/tablet
  canvas.addEventListener('wheel',(ev:WheelEvent)=>{
   if(!this.model?.zoomBy)return
   ev.preventDefault()
   const factor=Math.exp(-ev.deltaY*0.0014)
   this.model.zoomBy(factor)
   this.schedule()
  },{passive:false,signal:this.life.signal})

  window.addEventListener('keydown',e=>{
   if(e.key!=='Escape'||document.querySelector('ha-more-info-dialog'))return
   if(this.optionsOpen){this.closeOptions();return}
   if(!this.full)return
   if(this.awayConfirm){this.awayConfirm=false;this.requestUpdate()}
   else if(this.tab==='edit')this.switchTab(this.beforeEdit)
   else if(this.detail)this.leaveDetail()
   else if(this.drawer)this.choose('','全屋')
   else{this.full=false;this.requestUpdate()}
  },options)
  document.addEventListener('visibilitychange',wake,options)
  for(const name of ['pageshow','focus','online'])window.addEventListener(name,wake,options)
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;wake()},options)
  canvas.addEventListener('webglcontextrestored',()=>{this.lost=false;this.dispose();wake()},options)
  this.observer=new ResizeObserver(()=>{
   const w=main.clientWidth,h=main.clientHeight
   if(w&&h&&(Math.abs(w-this.mainW)>1||Math.abs(h-this.mainH)>1)){
    if((w>h)!==(this.mainW>this.mainH)){
     this.drag=undefined;this.sheetDrag=undefined;this.roomTap=false
     this.cancelHold()
    }
    this.mainW=w;this.mainH=h
    if(this.layoutMode!=='wide')this.sidebarCollapsed=false
    if(this.layoutMode!=='landscape-compact')this.landscapeMode='split'
    this.requestUpdate()
   }
   this.schedule()
  })
  this.observer.observe(main)
  this.observer.observe(this.renderRoot.querySelector('aside')!)
  if(this.model.flat)this.requestUpdate()
 }
 protected updated(){
  if(!this.cfg||!this.isConnected)return
  if(!this.model)this.attachScene()
  const old=this.lampValues
  this.lit.clear();this.lampValues=[]
  for(const i of this.cfg.items){
   const e=this.state(i)
   if(i.track||i.appliance==='airer'){
    const preview=this.preview3dValues.get(i.id)
    const target=preview!==undefined?preview:position(e)
    this.targetValues[i.id]=target
    if(preview!==undefined)this.curtainValues[i.id]=preview
    else if(this.curtainValues[i.id]==null||target==null)this.curtainValues[i.id]=target
   }
   if(!i.bulb)continue
   const level=brightness(e)
   if(level)this.lit.add(i.room)
   this.lampValues.push({room:i.room,bulb:i.bulb,level,rgb:rgb(e),spot:i.spot})
  }
  if(old.length===this.lampValues.length&&old.some((v,i)=>v.level!==this.lampValues[i].level||v.rgb.join()!==this.lampValues[i].rgb.join())){
   this.lampFade={start:performance.now(),from:old}
  }
  this.schedule()
 }
 private schedule(redraw=true){
  this.redraw ||= redraw
  if(!this.raf&&this.model&&this.inView&&!document.hidden&&!this.lost)this.raf=requestAnimationFrame(t=>this.draw(t))
 }

 // Measure exact unobstructed map insets [padL, padR, padT, padB] inside .stage
 private visibleInsets():[number,number,number,number]{
  const stage=this.renderRoot.querySelector<HTMLElement>('.stage')
  if(!stage)return [0,0,76,80]
  const sr=stage.getBoundingClientRect()
  if(sr.width<=0||sr.height<=0)return [0,0,76,80]
  let padL=8,padR=8,padT=64,padB=64
  const header=this.renderRoot.querySelector<HTMLElement>('header')
  if(header){
   const r=header.getBoundingClientRect()
   padT=Math.max(padT,r.bottom-sr.top+8)
  }
  const bar=this.renderRoot.querySelector<HTMLElement>('.bar')
  if(bar&&bar.offsetHeight>0){
   const r=bar.getBoundingClientRect()
   padB=Math.max(padB,sr.bottom-r.top+8)
  }
  const homeTray=this.renderRoot.querySelector<HTMLElement>('.home-tray')
  if(homeTray&&homeTray.offsetHeight>0){
   const r=homeTray.getBoundingClientRect()
   padB=Math.max(padB,sr.bottom-r.top+8)
  }
  const sceneDock=this.renderRoot.querySelector<HTMLElement>('.scene-dock')
  if(sceneDock&&sceneDock.offsetHeight>0){
   const r=sceneDock.getBoundingClientRect()
   padB=Math.max(padB,sr.bottom-r.top+8)
  }
  const side=this.renderRoot.querySelector<HTMLElement>('aside')
  const sideVisible=this.drawer&&!this.sidebarCollapsed&&!(this.layoutMode==='landscape-compact'&&this.landscapeMode==='map')
  if(side&&sideVisible){
   if(this.isBottomSheet){
    // Sliding the sheet past half height covers the map instead of shrinking
    // it into the narrow gap behind the header.
    const half=stage.clientHeight*.44+44
    padB=Math.max(padB,Math.min(half,stage.clientHeight-side.offsetTop)+8)
   }else{
    padR=Math.max(padR,stage.clientWidth-side.offsetLeft+8)
   }
  }
  return [padL,padR,padT,padB]
 }

 private draw(now:number){
  this.raf=0
  const m=this.model
  if(!m||this.lost||!this.inView||document.hidden)return
  if(!this.redraw){
   if(this.reduced||!m.running)return
   const elapsed=now-this.lastFrame
   if(elapsed>=32){m.tick?.(Math.min(.08,elapsed/1000));this.lastFrame=now}
   this.schedule(false);return
  }
  this.redraw=false
  let again=false
  if(this.motion){
   const {start,from,to}=this.motion
   const u=1-(1-Math.min(1,Math.max(0,now-start)/360))**3
   for(const k of Object.keys(to) as (keyof View)[])this.view[k]=from[k]+(to[k]-from[k])*u
   if(u<1)again=true;else this.motion=undefined
  }
  for(const [id,v] of Object.entries(this.targetValues)){
   const old=this.curtainValues[id]
   if(old==null||v==null||old===v)continue
   if(this.preview3dValues.has(id)||Math.abs(old-v)<.005||this.reduced)this.curtainValues[id]=v
   else{this.curtainValues[id]=old+.22*(v-old);again=true}
  }
  const solar=this.solar
  const delta=solar.night-this.dark
  if(Math.abs(delta)<.005||this.reduced)this.dark=solar.night
  else {this.dark+=delta*.17;again=true}
  let lamps=this.lampValues
  if(this.lampFade){
   const {start,from}=this.lampFade
   const t=Math.max(0,(now-start)/260)
   if(t>=1||this.reduced||from.length!==lamps.length)this.lampFade=undefined
   else{
    const u=t*t*(3-2*t)
    lamps=lamps.map((lamp,i)=>({...lamp,level:from[i].level*(1-u)+lamp.level*u,
     rgb:lamp.rgb.map((c,j)=>Math.round(from[i].rgb[j]*(1-u)+c*u))}))
    again=true
   }
  }
  const insets=this.visibleInsets()
  m.draw(this.room,this.lit,this.dark,lamps,this.curtainValues,this.view,insets,
   this.offline?undefined:this.ha?.states,solar,this.vacDrawInfo(),this.showCloseup?this.closeup:undefined,now,this.reduced)
  const stage=this.renderRoot.querySelector('.stage')!
  stage.classList.toggle('in-flight',!!m.focusing)
  if(!m.focusing)this.placePins(m,insets)
  if(again||m.focusing)this.schedule()
  else if(m.running&&!this.reduced)this.schedule(false)
 }
 private placePins(m:MapScene,insets:[number,number,number,number]){
  const stage=this.renderRoot.querySelector<HTMLElement>('.stage')!
  const width=stage.clientWidth,height=stage.clientHeight
  const [padL,padR,padT,padB]=insets
  const safeL=Math.max(4,padL),safeR=Math.max(safeL+40,width-padR)
  const safeT=Math.max(4,padT),safeB=Math.max(safeT+40,height-padB)
  const boxes=Array.from(this.renderRoot.querySelectorAll<HTMLElement>('[data-xyz]'),el=>{
   const [x,y]=m.project(...el.dataset.xyz!.split(',').map(Number))
   return {el,ox:x,oy:y,x,y,w:el.offsetWidth/2+2,h:el.offsetHeight/2+2}
  })
  const leaders:{x1:number;y1:number;x2:number;y2:number}[]=[]
  const key=[this.room,this.layer,this.layoutMode,this.sheetSnap,this.drawer,this.tags,this.flatView].join('/')
  if(key!==this.pinLayoutKey){
   this.pinOffsets=new WeakMap()
   this.pinLayoutKey=key
  }
  // An HA update with unchanged anchors must not slowly relax the labels.
  const bounds=[safeL,safeR,safeT,safeB,boxes.length].join('/')
  if(bounds===this.pinBounds&&boxes.every(p=>{
   const last=this.pinOffsets.get(p.el)
   return last&&last.ox===p.ox&&last.oy===p.oy&&last.w===p.w&&last.h===p.h
  }))return
  this.pinBounds=bounds
  arrangePins(boxes,{left:safeL,right:safeR,top:safeT,bottom:safeB},this.pinOffsets)
  for(const p of boxes){
   p.el.style.left=p.x+'px';p.el.style.top=p.y+'px'
   const dist=Math.hypot(p.x-p.ox,p.y-p.oy)
   if(dist>22&&p.ox>=safeL-12&&p.ox<=safeR+12&&p.oy>=safeT-12&&p.oy<=safeB+12){
    leaders.push({x1:p.ox,y1:p.oy,x2:p.x,y2:p.y})
   }
  }
  const svg=this.renderRoot.querySelector<SVGSVGElement>('.pin-leaders')
  if(svg){
   svg.innerHTML=leaders.map(l=>`<line x1="${l.x1.toFixed(1)}" y1="${l.y1.toFixed(1)}" x2="${l.x2.toFixed(1)}" y2="${l.y2.toFixed(1)}"/><circle cx="${l.x1.toFixed(1)}" cy="${l.y1.toFixed(1)}" r="2.6"/>`).join('')
  }
 }
 private get reduced(){return matchMedia('(prefers-reduced-motion: reduce)').matches}

 // Preserves active category layer unless explicitly overridden!
 private choose(room='',layer?:Layer,roomsList=false){
  this.cancelHold();this.detail=undefined;this.focusReturnId=''
  this.feedback=null
  if(layer!==undefined)this.layer=layer
  this.room=room
  this.drawer=!!room||this.layer!=='全屋'||roomsList
  this.sidebarCollapsed=false
  if(this.layoutMode==='landscape-compact')this.landscapeMode='split'
  this.sheetSnap=roomsList&&this.isBottomSheet?'full':'half'
  this.tab='quick'
  this.pins=room?readPins(this.pinKey,room,this.roomItems):[]
  this.model?.resetTransform?.()
  const to=room?frame(this.cfg.plan,room):{...(this.cfg.plan.view??overview)}
  if(this.reduced||this.model?.flat){this.view={...to};this.motion=undefined}
  else this.motion={start:performance.now(),from:{...this.view},to}
  this.requestUpdate()
  const list=this.renderRoot.querySelector('.list')
  if(list)list.scrollTop=0
 }
 private down(e:PointerEvent){
  if(!e.isPrimary||this.multiTouchLock||this.stagePointers.size>=2)return
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  this.drag={x:e.clientX,y:e.clientY,distance:0,pointer:e.pointerId}
 }
 private move(e:PointerEvent){
  if(this.multiTouchLock||this.stagePointers.size>=2){this.drag=undefined;return}
  const d=this.drag
  if(!d||d.pointer!==e.pointerId)return
  const x=e.clientX-d.x,y=e.clientY-d.y
  d.distance+=Math.abs(x)+Math.abs(y);d.x=e.clientX;d.y=e.clientY
  if(d.distance>7&&this.model?.rotate){
   this.model.rotate(x,y);this.schedule()
   if(this.flatView&&!this.inspecting&&!this.model?.focusing){this.flatView=false;this.requestUpdate()}
  }
 }
 private up(e:PointerEvent){
  if(this.drag?.pointer!==e.pointerId)return
  const dist=this.drag.distance
  this.drag=undefined
  if(this.multiTouchLock||dist>7||this.inspecting||this.model?.focusing)return
  const hit=this.model?.pick(e.offsetX,e.offsetY)
  if(!hit){
   // Double-tap blank area resets camera angle/zoom/pan
   const now=performance.now()
   if(this.lastTap&&now-this.lastTap.time<320&&Math.hypot(e.clientX-this.lastTap.x,e.clientY-this.lastTap.y)<28){
    this.lastTap=undefined
    this.flatView=false;this.model?.reset?.();this.schedule();this.requestUpdate()
    return
   }
   this.lastTap={time:now,x:e.clientX,y:e.clientY}
  }else{
   this.lastTap=undefined
  }
  if(this.drawer&&hit!==this.room&&(!hit||this.room))this.choose('',this.layer)
  else if(hit&&!this.room)this.choose(hit)
 }
 private open(i:Item,fromRoom?:string){
  if(fromRoom&&this.room!==fromRoom){
   this.choose(fromRoom,'全屋')
  }
  if(!this.detail){
   this.snapBeforeDetail=this.sheetSnap
   this.scrollBeforeDetail=this.renderRoot.querySelector('.list')?.scrollTop||0
   this.focusReturnId=i.id
  }
  clearTimeout(this.confirmTimer);this.confirmKey='';this.dragValues.clear();this.preview3dValues.clear();this.mapZoom=false;this.cleanSelection=[]
  if(i.kind==='camera'||i.appliance==='vacuum')this.cameraBust=Date.now()
  if(i.appliance==='vacuum'&&!this.vacTrail?.path?.length)void this.fetchVacPath(false)
  this.feedback=null;this.detail=i;this.drawer=true;this.sidebarCollapsed=false
  this.showCloseup=!!this.closeup
  if(this.isBottomSheet){
   if(this.inspecting)this.sheetSnap='half'
   else if(i.appliance||i.track||i.kind==='climate')this.sheetSnap='full'
  }
  this.requestUpdate()
  this.updateComplete.then(()=>{
   this.renderRoot.querySelector('.list')?.scrollTo(0,0)
   const h3=this.renderRoot.querySelector<HTMLElement>('.mi-title h3')
   h3?.focus({preventScroll:true})
  })
 }
 private leaveDetail(){
  const returnId=this.focusReturnId
  clearTimeout(this.confirmTimer);this.confirmKey='';this.dragValues.clear();this.preview3dValues.clear();this.mapZoom=false;this.cleanSelection=[]
  this.detail=undefined;this.feedback=null
  this.sheetSnap=this.snapBeforeDetail
  this.requestUpdate()
  this.updateComplete.then(()=>{
   this.renderRoot.querySelector('.list')?.scrollTo(0,this.scrollBeforeDetail)
   if(returnId){
    const btn=this.renderRoot.querySelector<HTMLElement>(`[data-item-id="${CSS.escape(returnId)}"]`)
    btn?.focus({preventScroll:true})
   }
  })
 }
 private cancelHold(){
  if(this.held)clearTimeout(this.held.timer)
  this.held=undefined
 }
 private pressLamp(e:PointerEvent,i:Item){
  if(!i.lamp||!e.isPrimary||e.button!==0||this.multiTouchLock||this.stagePointers.size>=2)return
  this.cancelHold()
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  const timer=window.setTimeout(()=>{
   if(!this.held||this.held.cancelled||this.multiTouchLock)return
   this.held.cancelled=true;this.open(i)
  },480)
  this.held={pointer:e.pointerId,x:e.clientX,y:e.clientY,timer,cancelled:false,item:i}
 }
 private moveLamp(e:PointerEvent){
  if(this.multiTouchLock||this.stagePointers.size>=2){this.cancelHold();return}
  const a=this.held
  if(a&&a.pointer===e.pointerId&&Math.hypot(a.x-e.clientX,a.y-e.clientY)>9)this.cancelHold()
 }
 private releaseLamp(e:PointerEvent){
  this.moveLamp(e)
  const a=this.held
  if(!a||a.pointer!==e.pointerId)return
  this.cancelHold()
  if(a.cancelled||this.multiTouchLock||document.hidden)return
  if(a.item.id===this.lastLamp&&performance.now()-this.stamp<500)return
  this.lastLamp=a.item.id;this.stamp=performance.now()
  void this.control(a.item)
 }

 // Bottom-sheet drag handle (strictly limited to .sheet-handle so .list scrolls freely)
 private onSheetDown(ev:PointerEvent){
  if(!this.isBottomSheet||!ev.isPrimary)return
  const aside=this.renderRoot.querySelector<HTMLElement>('aside')
  if(!aside)return
  ;(ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId)
  this.sheetDrag={pointerId:ev.pointerId,startY:ev.clientY,startH:aside.getBoundingClientRect().height,moved:false}
 }
 private onSheetMove(ev:PointerEvent){
  const d=this.sheetDrag
  if(!d||d.pointerId!==ev.pointerId)return
  if(Math.abs(ev.clientY-d.startY)>6)d.moved=true
 }
 private onSheetUp(ev:PointerEvent){
  const d=this.sheetDrag
  if(!d||d.pointerId!==ev.pointerId)return
  this.sheetDrag=undefined
  const dy=ev.clientY-d.startY
  if(!d.moved){
   // Tap handle cycles half -> full -> peek -> half
   this.cycleSheetSnap()
   return
  }
  const order:SheetSnap[]=['peek','half','full']
  const idx=order.indexOf(this.sheetSnap)
  if(dy<-36&&idx<2)this.sheetSnap=order[idx+1]
  else if(dy>36&&idx>0)this.sheetSnap=order[idx-1]
  this.requestUpdate()
 }
 private cycleSheetSnap(){
  this.sheetSnap=this.sheetSnap==='half'?'full':this.sheetSnap==='full'?'peek':'half'
  this.requestUpdate()
 }

 private pending=new Map<string,{timer:number;label:string;matches:(e:Entity)=>boolean}>()
 private async control(i:Item,pct?:number){
  const e=this.state(i)
  if(!e||this.offline||!known(e)||this.pending.has(i.id)||this.tab==='edit')return
  const on=pct!=null?pct>0:e.state!=='on'
  const matches=(s:Entity)=>{
   if(i.track)return position(s)!==null&&Math.abs(position(s)!*100-pct!)<=1
   if(s.state!==(on?'on':'off'))return false
   return !on||pct==null||s.attributes.brightness==null||Math.abs(brightness(s)*100-pct)<=2
  }
  if(pct!=null&&matches(e)&&(!i.lamp||e.attributes.brightness!=null))return
  const label=friendlyName(i)
  if(this.cfg.demo){
   if(i.track&&pct!=null){e.attributes.current_position=pct;e.state=pct?'open':'closed'}
   else {
    const group=this.roomLights(i)
    for(const s of [e,...group]){
     s.state=on?'on':'off'
     if(pct)s.attributes.brightness=Math.round(pct*2.55)
    }
    for(const g of this.cfg.items.filter(j=>j.lamp&&j.room===i.room&&!j.bulb)){
     const members=this.roomLights(g),state=this.state(g)
     if(state&&members.length)state.state=members.some(m=>m.state==='on')?'on':'off'
    }
   }
   this.notify('ok',label+(pct!=null?` 已设为 ${pct}%`:(on?' 已开启':' 已关闭')),1800)
   return
  }
  if(!this.ha?.callService||!(i.track||i.lamp))return
  const release=(kind:'warn'|'err',reason:string)=>{
   if(this.pending.get(i.id)!==op)return
   clearTimeout(op.timer);this.pending.delete(i.id)
   this.notify(kind,label+reason)
  }
  const op={label,matches,timer:window.setTimeout(()=>release('warn',' 回报超时，请核对设备状态'),i.track?25000:8000)}
  this.pending.set(i.id,op);this.notify('info',label+' 执行中…')
  try{
   const data:Record<string,unknown>={entity_id:i.id}
   if(i.track&&pct!=null)await this.ha.callService('cover','set_cover_position',{...data,position:pct})
   else if(i.lamp){
    if(pct&&i.kind==='light')data.brightness_pct=pct
    await this.ha.callService(i.kind,on?'turn_on':'turn_off',data)
   }
  }catch{release('err',' 操作失败，请检查设备')}
 }
 private roomLights(i:Item){
  if(i.bulb||!i.lamp)return []
  if(i.room==='living')return this.cfg.items.filter(j=>j.room==='living'&&j.bulb&&(i.name==='客厅灯组'||j.spot!=null)).map(j=>this.state(j)!).filter(Boolean)
  if(i.room==='hall')return this.cfg.items.filter(j=>j.room==='hall'&&j.bulb).map(j=>this.state(j)!).filter(Boolean)
  return []
 }
 private syncDemoLampGroups(){
  for(const g of this.cfg.items.filter(j=>j.lamp&&!j.bulb)){
   const members=this.roomLights(g),st=this.state(g)
   if(st&&members.length)st.state=members.some(m=>m.state==='on')?'on':'off'
  }
 }
 private missingScript(key:string){
  return !this.cfg.demo&&!this.cfg.scripts?.[key]
 }
 private async callScene(key:string,params:Record<string,unknown>){
  const service=this.cfg.scripts?.[key]
  if(!service||!/^script\.[a-z0-9_]+$/.test(service)||!this.ha?.callService)throw Error('未配置场景')
  await this.ha.callService('script',service.slice(7),params)
 }
 private async runHomeScene(sceneId:HomeSceneId){
  if(this.offline||this.batchBusy)return
  if(sceneId==='away'&&!this.awayConfirm){
   this.awayConfirm=true;this.requestUpdate();return
  }
  this.awayConfirm=false
  const labels:Record<HomeSceneId,string>={away:'一键离家',home:'回家模式',sleep:'晚安睡眠',movie:'客厅观影'}
  if(this.cfg.demo){
   const states=this.ha?.states
   if(!states)return
   if(sceneId==='away'){
    const snap=inspectAway(this.cfg.items,states,this.cfg.names)
    for(const l of snap.lights)if(states[l.id])states[l.id].state='off'
    for(const c of snap.climates)if(states[c.id])states[c.id].state='off'
    for(const b of snap.bathHeaters){
     if(b.aux){
      if(states[b.aux.heat_level])states[b.aux.heat_level].state='Off'
      for(const k of ['my','cs','ventilation','blow'])if(states[b.aux[k]])states[b.aux[k]].state='off'
     }
    }
    for(const f of snap.fans)if(states[f.id])states[f.id].state='off'
    for(const h of snap.humidifiers)if(states[h.id])states[h.id].state='off'
    if(snap.tv&&states[snap.tv.id]){
     states[snap.tv.id].state='off'
     if(snap.tv.aux?.power&&states[snap.tv.aux.power])states[snap.tv.aux.power].state='1.2'
    }
    this.syncDemoLampGroups()
    this.notify('ok',snap.total?`已执行离家（关闭 ${snap.chips.join(' · ')}）`:'已执行离家检查，全屋无耗电开启项',2800)
   }else if(sceneId==='home'){
    if(this.night){
     for(const i of this.cfg.items){
      if((i.room==='entry'||i.room==='living')&&i.bulb&&known(states[i.id])){
       states[i.id].state='on'
       if(i.spot!=null){states[i.id].attributes.brightness=166;states[i.id].attributes.color_temp_kelvin=3800}
      }
     }
     this.syncDemoLampGroups()
     this.notify('ok','已执行回家模式（夜归点亮玄关与客厅）',2400)
    }else{
     const lc=this.cfg.items.find(i=>i.room==='living'&&i.track&&!i.sheer)
     if(lc&&states[lc.id]&&(states[lc.id].attributes.current_position??100)<18){
      states[lc.id].attributes.current_position=20;states[lc.id].state='open'
     }
     this.notify('ok','已执行回家模式（日间模式）',2200)
    }
   }else if(sceneId==='sleep'){
    for(const i of this.cfg.items){
     if(i.bulb&&known(states[i.id]))states[i.id].state='off'
     if(i.track&&known(states[i.id])){states[i.id].attributes.current_position=0;states[i.id].state='closed'}
     if(i.kind==='climate'&&(i.room==='living'||i.room==='study')&&states[i.id])states[i.id].state='off'
     if(isSafeFan(i)&&states[i.id])states[i.id].state='off'
     if(i.appliance==='bath_heater'&&i.aux){
      if(states[i.aux.heat_level])states[i.aux.heat_level].state='Off'
      for(const k of ['my','cs','ventilation','blow'])if(states[i.aux[k]])states[i.aux[k]].state='off'
     }
     if(isTvActive(i,states)&&states[i.id]){
      states[i.id].state='off'
      if(i.aux?.power&&states[i.aux.power])states[i.aux.power].state='1.2'
     }
    }
    this.syncDemoLampGroups()
    this.notify('ok','已执行晚安睡眠（全屋关灯合帘，保留卧室空调）',2600)
   }else if(sceneId==='movie'){
    for(const i of this.cfg.items){
     if(i.bulb&&((i.room==='living'&&i.spot==null)||i.room==='dining'||i.room==='hall')&&states[i.id])states[i.id].state='off'
     if(i.room==='living'&&i.spot!=null&&known(states[i.id])){
      states[i.id].state='on';states[i.id].attributes.brightness=64;states[i.id].attributes.color_temp_kelvin=3000
     }
     if(i.room==='living'&&i.track&&states[i.id]){states[i.id].attributes.current_position=0;states[i.id].state='closed'}
    }
    this.syncDemoLampGroups()
    this.notify('ok','已切换客厅观影（射灯 25% 暖光 · 客厅窗帘闭合）',2400)
   }
   this.requestUpdate()
   return
  }
  if(!this.ha?.callService)return
  this.batchBusy=true
  this.notify('info',labels[sceneId]+' 执行中…')
  try{
   await this.callScene('home_scene_'+sceneId,{})
   this.notify('ok',labels[sceneId]+' 已执行',2400)
  }catch{
   this.notify('err',labels[sceneId]+' 执行失败，请检查 HA 连接')
  }finally{
   this.batchBusy=false;this.requestUpdate()
  }
 }
 private async runAllLightsOff(){
  const counts=inspectHomeCounts(this.cfg.items,this.ha?.states)
  if(this.offline||this.batchBusy||counts.litLights===0)return
  if(this.cfg.demo){
   const states=this.ha?.states
   if(states){
    for(const i of this.cfg.items)if(i.bulb&&known(states[i.id]))states[i.id].state='off'
    this.syncDemoLampGroups()
   }
   this.notify('ok',`已关闭全屋 ${counts.litLights} 盏灯`,2200)
   this.requestUpdate();return
  }
  if(!this.ha?.callService)return
  this.batchBusy=true
  this.notify('info',`正在关闭全屋 ${counts.litLights} 盏灯…`)
  try{
   await this.callScene('home_all_lights_off',{})
   this.notify('ok',`已关闭全屋 ${counts.litLights} 盏灯`,2200)
  }catch{
   this.notify('err','全屋关灯执行失败，请检查设备')
  }finally{this.batchBusy=false;this.requestUpdate()}
 }
 private async runAllClimateOff(){
  const counts=inspectHomeCounts(this.cfg.items,this.ha?.states)
  if(this.offline||this.batchBusy||counts.onClimates===0)return
  if(this.cfg.demo){
   const states=this.ha?.states
   if(states)for(const i of this.cfg.items)if(i.kind==='climate'&&states[i.id])states[i.id].state='off'
   this.notify('ok',`已关闭全屋 ${counts.onClimates} 台空调`,2200)
   this.requestUpdate();return
  }
  if(!this.ha?.callService)return
  this.batchBusy=true
  this.notify('info',`正在关闭 ${counts.onClimates} 台空调…`)
  try{
   await this.callScene('home_all_climate_off',{})
   this.notify('ok',`已关闭全屋 ${counts.onClimates} 台空调`,2200)
  }catch{
   this.notify('err','全屋关空调执行失败，请检查设备')
  }finally{this.batchBusy=false;this.requestUpdate()}
 }
 private async runAllEnvAuxOff(){
  const counts=inspectHomeCounts(this.cfg.items,this.ha?.states)
  if(this.offline||this.batchBusy||counts.onEnvAux===0)return
  if(this.cfg.demo){
   const states=this.ha?.states
   if(states){
    for(const i of this.cfg.items){
     if(isSafeFan(i)&&states[i.id])states[i.id].state='off'
     if(i.kind==='humidifier'&&states[i.id])states[i.id].state='off'
     if(i.appliance==='bath_heater'&&i.aux){
      if(states[i.aux.heat_level])states[i.aux.heat_level].state='Off'
      for(const k of ['my','cs','ventilation','blow'])if(states[i.aux[k]])states[i.aux[k]].state='off'
     }
    }
   }
   this.notify('ok','已关闭风扇、加湿器与浴霸（保留新风）',2200)
   this.requestUpdate();return
  }
  if(!this.ha?.callService)return
  this.batchBusy=true
  this.notify('info','正在关闭风扇、加湿器与浴霸…')
  try{
   await this.callScene('home_all_env_aux_off',{})
   this.notify('ok','已关闭风扇、加湿器与浴霸（保留新风）',2200)
  }catch{
   this.notify('err','批量关闭失败，请检查设备')
  }finally{this.batchBusy=false;this.requestUpdate()}
 }
 private async runCurtainsPreset(mode:CurtainPreset){
  if(this.offline||this.batchBusy)return
  const label=mode==='open'?'全部打开':mode==='close'?'全部关闭':'柔光/过道模式'
  if(this.cfg.demo){
   const states=this.ha?.states
   if(states){
    for(const i of this.cfg.items){
     if(!i.track||!states[i.id])continue
     let pos=mode==='open'?100:0
     if(mode==='daylight'){
      if(i.room==='living')pos=i.sheer?100:20
      else if(i.room==='master')pos=i.sheer?0:100
      else pos=50
     }
     states[i.id].attributes.current_position=pos
     states[i.id].state=pos>0?'open':'closed'
    }
   }
   this.notify('ok',`全屋窗帘已切换：${label}`,2200)
   this.requestUpdate();return
  }
  if(!this.ha?.callService)return
  this.batchBusy=true
  this.notify('info',`全屋窗帘正在切换：${label}…`)
  try{
   await this.callScene('home_curtains_preset',{mode})
   this.notify('ok',`全屋窗帘已切换：${label}`,2200)
  }catch{
   this.notify('err','全屋窗帘批控失败，请检查电机')
  }finally{this.batchBusy=false;this.requestUpdate()}
 }
 private async runRoomOff(room:string,scope:'all'|'lights'|'env'='all'){
  if(!room||this.offline||this.batchBusy)return
  const snap=inspectRoomPower(room,this.cfg.items,this.ha?.states)
  const roomName=this.cfg.names[room]??room
  const doLights=scope==='all'||scope==='lights'
  const doEnv=scope==='all'||scope==='env'
  const doTv=scope==='all'

  const lights=doLights?snap.lights:[]
  const ambientIds=doLights?snap.ambientIds:[]
  const climates=doEnv?snap.climates:[]
  const bathHeaters=doEnv?snap.bathHeaters:[]
  const fans=doEnv?snap.fans:[]
  const humidifiers=doEnv?snap.humidifiers:[]
  const tv=doTv?snap.tv:null

  const parts:string[]=[]
  if(lights.length+ambientIds.length)parts.push(`${lights.length+ambientIds.length}灯`)
  if(climates.length)parts.push(`${climates.length}空调`)
  if(bathHeaters.length)parts.push('浴霸')
  if(fans.length)parts.push(`${fans.length}风扇`)
  if(humidifiers.length)parts.push('加湿器')
  if(tv)parts.push('电视')
  if(!parts.length)return

  if(this.cfg.demo){
   const states=this.ha?.states
   if(states){
    for(const l of lights)if(states[l.id])states[l.id].state='off'
    for(const c of climates)if(states[c.id])states[c.id].state='off'
    for(const b of bathHeaters){
     if(b.aux){
      if(states[b.aux.heat_level])states[b.aux.heat_level].state='Off'
      for(const k of ['my','cs','ventilation','blow'])if(states[b.aux[k]])states[b.aux[k]].state='off'
     }
    }
    for(const f of fans)if(states[f.id])states[f.id].state='off'
    for(const h of humidifiers)if(states[h.id])states[h.id].state='off'
    if(tv&&states[tv.id]){
     states[tv.id].state='off'
     if(tv.aux?.power&&states[tv.aux.power])states[tv.aux.power].state='1.2'
    }
    this.syncDemoLampGroups()
   }
   this.notify('ok',`${roomName}已关闭：${parts.join(' · ')}`,2200)
   this.requestUpdate();return
  }
  if(!this.ha?.callService)return
  this.batchBusy=true
  this.notify('info',`正在关闭${roomName}（${parts.join(' · ')}）…`)
  try{
   const tasks:Promise<unknown>[]=[]
   const lightIds=[...lights.filter(l=>l.kind==='light').map(l=>l.id),...ambientIds]
   const switchLightIds=lights.filter(l=>l.kind==='switch').map(l=>l.id)
   if(lightIds.length)tasks.push(this.ha.callService('light','turn_off',{entity_id:lightIds}))
   if(switchLightIds.length)tasks.push(this.ha.callService('switch','turn_off',{entity_id:switchLightIds}))
   if(climates.length)tasks.push(this.ha.callService('climate','turn_off',{entity_id:climates.map(c=>c.id)}))
   for(const b of bathHeaters){
    if(b.aux?.stop)tasks.push(this.ha.callService('button','press',{entity_id:b.aux.stop}))
   }
   if(fans.length)tasks.push(this.ha.callService('fan','turn_off',{entity_id:fans.map(f=>f.id)}))
   if(humidifiers.length)tasks.push(this.ha.callService('humidifier','turn_off',{entity_id:humidifiers.map(h=>h.id)}))
   if(tv)tasks.push(this.ha.callService('media_player','turn_off',{entity_id:tv.id}).catch(()=>{}))
   await Promise.allSettled(tasks)
   this.notify('ok',`${roomName}已关闭：${parts.join(' · ')}`,2200)
  }catch{
   this.notify('err',`${roomName}批量关闭失败，请核对设备`)
  }finally{this.batchBusy=false;this.requestUpdate()}
 }

 // Touch-safe device row with live target preview & consumable notice line
 private device(i:Item,compact=false){
  const e=this.state(i),a=e?.attributes
  const enabled=known(e)&&!this.offline&&!this.pending.has(i.id)
  const adjust=this.cfg.demo||!!a?.supported_color_modes?.some(m=>!['onoff','unknown'].includes(m))
  const range=(i.track&&((a?.supported_features??0)&4||this.cfg.demo)&&position(e)!=null)||(i.kind==='light'&&i.lamp&&adjust)
  const curVal=Math.round((i.track?position(e)??0:brightness(e))*100)
  const dragVal=this.dragValues.get(i.id+':row')
  const value=dragVal??curVal
  const isDragging=dragVal!==undefined&&dragVal!==curVal
  const states=this.ha?.states
  const on=i.appliance==='washer'?washerActive(i,states)
   :i.appliance==='dishwasher'?dishwasherActive(i,states)
   :i.appliance==='vacuum'?states?.[i.aux?.cleaning??'']?.state==='on'||e?.state==='cleaning'
   :i.appliance==='tv'?isTvActive(i,states)
   :i.appliance==='bath_heater'?bathHeaterActive(i,states)
   :i.kind==='climate'?known(e)&&e?.state!=='off'
   :i.track?curVal>0:e?.state==='on'||e?.state==='playing'
  const alertInfo=applianceAlertInfo(i,this.ha?.states)
  const tvWatts=i.name==='电视'&&i.aux?.power?Number(this.ha?.states[i.aux.power]?.state):NaN
  const baseDesc=i.appliance?applianceSummary(i,this.ha?.states,this.cfg.names):Number.isFinite(tvWatts)?(tvWatts>18?`开机 · ${Math.round(tvWatts)}W`:'待机'):display(i,e)+(compact&&i.kind==='climate'&&known(e)&&e?.state!=='off'&&a?.temperature!=null?' · '+a.temperature+'°':'')
  const desc=this.pending.has(i.id)?'执行中…':isDragging?`当前 ${curVal}% · 目标 ${value}%`:baseDesc
  const label=compact?shortName(i):friendlyName(i)
  const gKey=i.id+':row'

  const commitRow=(v:number)=>{
   const g=this.rowSliderDrags.get(gKey)
   if(g?.committed)return
   if(g)g.committed=true
   this.rowSliderDrags.delete(gKey)
   this.dragValues.delete(gKey)
   this.preview3dValues.delete(i.id)
   void this.control(i,v)
   this.requestUpdate()
  }
  const onRangeDown=(ev:PointerEvent)=>{
   if(!enabled)return
   this.rowSliderDrags.set(gKey,{pointerId:ev.pointerId,dirty:false,committed:false,val:value})
  }
  const onRangeInput=(ev:Event)=>{
   const s=ev.target as HTMLInputElement
   const v=Number(s.value)
   s.style.setProperty('--p',v+'%')
   const g=this.rowSliderDrags.get(gKey)
   if(g){g.dirty=true;g.val=v;g.committed=false}
   else this.rowSliderDrags.set(gKey,{pointerId:null,dirty:true,committed:false,val:v})
   this.dragValues.set(gKey,v)
   if(i.track)this.preview3dValues.set(i.id,v/100)
   this.requestUpdate()
  }
  const onRangeUp=(ev:PointerEvent|TouchEvent)=>{
   const g=this.rowSliderDrags.get(gKey)
   if(!g)return
   if('pointerId' in ev&&g.pointerId!=null&&ev.pointerId!==g.pointerId)return
   if(g.dirty&&!g.committed)commitRow(g.val)
   else if(!g.dirty){
    window.setTimeout(()=>{
     const cur=this.rowSliderDrags.get(gKey)
     if(cur===g&&!cur.dirty){
      this.rowSliderDrags.delete(gKey);this.dragValues.delete(gKey);this.preview3dValues.delete(i.id);this.requestUpdate()
     }
    },60)
   }
  }
  const onRangeCancel=()=>{
   this.rowSliderDrags.delete(gKey);this.dragValues.delete(gKey);this.preview3dValues.delete(i.id);this.requestUpdate()
  }

  return html`<div class="device-wrap ${on?'lit':''} ${alertInfo?`has-${alertInfo.level}`:''} ${this.detail===i?'selected':''}">
    <div class="device">
     <button class="detail" data-item-id=${i.id} title=${friendlyName(i)} @click=${()=>this.open(i)}>
      <span>${deviceIcon(i)}</span><b>${label}</b><small>${desc}</small>
      ${i.lamp?nothing:html`<em>${glyph('right')}</em>`}
     </button>
     ${i.lamp?html`<button class="power" aria-label=${label+(on?' 关灯':' 开灯')} aria-pressed=${on} ?disabled=${!enabled}
      @click=${()=>this.control(i)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v10 M6 5a9 9 0 1 0 12 0"/></svg></button>`:nothing}
    </div>
    ${alertInfo?html`<div class="device-alert ${alertInfo.level}">${alertInfo.level==='urgent'?'⚠ ':'提醒：'}${alertInfo.text}</div>`:nothing}
    ${range?html`<input type="range" aria-label=${label+(i.track?' 开度':' 亮度')} min="0" max="100" step="1"
      data-id=${i.id} ?disabled=${!enabled} .value=${live(String(value))} style=${live('--p:'+value+'%;--fill:'+(i.track?'#59967f':'#e7ad48'))}
      @pointerdown=${onRangeDown}
      @input=${onRangeInput}
      @pointerup=${onRangeUp}
      @touchend=${onRangeUp}
      @pointercancel=${onRangeCancel}
      @change=${(ev:Event)=>commitRow(Number((ev.target as HTMLInputElement).value))}>`:nothing}
   </div>`
 }
 private climate(ac:Item,items:Item[]){
  const e=this.state(ac),attr=e?.attributes
  const degree=(v?:number)=>known(e)&&typeof v==='number'?v+'°':'—'
  return html`<div class="ac">
   <button class="unit ${known(e)&&e?.state!=='off'?'active':''}" data-item-id=${ac.id} @click=${()=>this.open(ac)}>
    <span class="row">空调　·　${display(ac,e)}</span><strong>${degree(attr?.temperature)}</strong>
    <small>设定温度　 /　 空调回风 ${degree(attr?.current_temperature)}</small><span class="go">调节${glyph('right')}</span>
   </button>
   ${items.length?html`<div class="modes">${items.map(i=>html`<button data-item-id=${i.id} class=${this.state(i)?.state==='on'?'enabled':''}
    ?disabled=${!known(this.state(i))||this.offline} @click=${()=>this.open(i)}>${i.name}</button>`)}</div>`:nothing}
  </div>`
 }
 private roomState(room:string){
  const all=this.cfg.items.filter(i=>i.room===room)
  const info=all.filter(i=>['温度','湿度'].includes(i.name)&&known(this.state(i))).slice(0,2).map(i=>display(i,this.state(i)))
  const count=all.filter(i=>i.bulb&&this.state(i)?.state==='on').length
  if(count)info.push(count+' 处亮灯')
  for(const app of all.filter(i=>i.appliance)){
   if(app.appliance==='washer'&&washerRemainingMinutes(app,this.ha?.states)>0)info.push('洗衣 '+washerRemainingMinutes(app,this.ha?.states)+'分')
   else if(app.appliance==='dishwasher'&&dishwasherRemainingMinutes(app,this.ha?.states)>0)info.push('洗碗 '+dishwasherRemainingMinutes(app,this.ha?.states)+'分')
   else if(app.appliance==='fridge')info.push(applianceSummary(app,this.ha?.states,this.cfg.names))
   else if(app.appliance==='bath_heater'){
    const bm=bathHeaterModes(app,this.ha?.states)
    if(bm.length)info.push('浴霸 '+bm[0])
   }
   const al=applianceAlertInfo(app,this.ha?.states)
   if(al)info.push(al.text)
  }
  const vac=this.cfg.items.find(i=>i.appliance==='vacuum')
  if(vac&&this.vacuumActiveRoom(vac)===room)info.push('扫地机清扫中')
  return info.join(' · ')||`${all.filter(i=>!i.ac).length} 项设备`
 }
 private vacuumActiveRoom(vac:Item){
  if(!vac.aux||!this.ha?.states)return ''
  const cleaning=this.ha.states[vac.aux.cleaning]?.state==='on'||this.ha.states[vac.id]?.state==='cleaning'
  return cleaning?roborockRoomToKey(this.ha.states[vac.aux.room]?.state):''
 }
 private async callAux(
  entityId:string,domain:string,service:string,data:Record<string,unknown>,
  mock?:(e:Entity)=>void,opts?:{fireAndForget?:boolean}
 ){
  const e=this.ha?.states[entityId]
  if(this.offline||(!opts?.fireAndForget&&this.pending.has(entityId)))return
  clearTimeout(this.confirmTimer);this.confirmKey=''
  if(this.cfg.demo){
   if(e)mock?.(e)
   this.notify('ok',opts?.fireAndForget?'按键已发送':'设置已更新',1600)
   return
  }
  if(!this.ha?.callService)return
  if(opts?.fireAndForget){
   this.notify('info','指令已发送',1200)
   try{
    await this.ha.callService(domain,service,data)
   }catch{
    this.notify('err','指令发送失败，请检查设备')
   }
   return
  }
  const prevState=e?.state,prevAttr=JSON.stringify(e?.attributes)
  const op={
   label:'设备',
   matches:(s:Entity)=>s.state!==prevState||JSON.stringify(s.attributes)!==prevAttr,
   timer:window.setTimeout(()=>{
    if(this.pending.get(entityId)!==op)return
    this.pending.delete(entityId)
    this.notify('warn','设备回报超时，请核对状态')
   },5000)
  }
  this.pending.set(entityId,op);this.notify('info','指令执行中…')
  try{
   await this.ha.callService(domain,service,data)
  }catch{
   if(this.pending.get(entityId)===op){clearTimeout(op.timer);this.pending.delete(entityId)}
   this.notify('err','指令发送失败，请检查设备')
  }
 }
 private roomVacuumCta(){
  const vac=this.cfg.items.find(i=>i.appliance==='vacuum')
  const seg=this.room?this.roborockSegs[this.room]:undefined
  if(!vac||seg==null||this.tab==='edit')return nothing
  const ve=this.state(vac),cleaning=this.ha?.states[vac.aux?.cleaning??'']?.state==='on'||ve?.state==='cleaning'
  if(cleaning){
   return html`<button class="room-vacuum-cta active" @click=${()=>this.open(vac)}>
    ${deviceIcon(vac)}
    <span>${applianceSummary(vac,this.ha?.states,this.cfg.names)} · 查看</span><em>${glyph('right')}</em></button>`
  }
  const key='vac:'+this.room,armed=this.confirmKey===key
  const dis=this.offline||!known(ve)||this.pending.has(vac.id)
  const trigger=()=>{
   if(!armed){
    clearTimeout(this.confirmTimer);this.confirmKey=key
    this.confirmTimer=window.setTimeout(()=>{this.confirmKey='';this.requestUpdate()},3500)
    this.requestUpdate();return
   }
   this.activeCleanRoomsList=[this.room]
   void this.callAux(vac.id,'vacuum','send_command',{entity_id:vac.id,command:'app_segment_clean',params:[seg]},s=>{
    s.state='cleaning'
    if(vac.aux&&this.ha?.states[vac.aux.cleaning])this.ha.states[vac.aux.cleaning].state='on'
    if(vac.aux&&this.ha?.states[vac.aux.charging])this.ha.states[vac.aux.charging].state='off'
    if(vac.aux&&this.ha?.states[vac.aux.status])this.ha.states[vac.aux.status].state='segment_cleaning'
    if(vac.aux&&this.ha?.states[vac.aux.room])this.ha.states[vac.aux.room].state=this.cfg.names[this.room]
   })
  }
  return html`<button class="room-vacuum-cta ${armed?'armed':''}" ?disabled=${dis} @click=${trigger}>
   ${deviceIcon(vac)}
   <span>${armed?`再次点击确认派扫地机扫${this.cfg.names[this.room]}`:`派扫地机清扫${this.cfg.names[this.room]}`}</span>
  </button>`
 }
 private async invoke(i:Item,domain:string,service:string,data:Record<string,unknown>,mock?:(e:Entity)=>void){
  const e=this.state(i)
  if(!e||this.offline||!known(e)||this.pending.has(i.id))return
  clearTimeout(this.confirmTimer);this.confirmKey=''
  const label=friendlyName(i)
  if(this.cfg.demo){
   mock?.(e)
   if(i.lamp){
    const on=e.state==='on'
    for(const s of this.roomLights(i)){
     s.state=on?'on':'off'
     if(e.attributes.brightness!=null)s.attributes.brightness=e.attributes.brightness
     if(e.attributes.color_temp_kelvin!=null)s.attributes.color_temp_kelvin=e.attributes.color_temp_kelvin
    }
    for(const g of this.cfg.items.filter(j=>j.lamp&&j.room===i.room&&!j.bulb)){
     const members=this.roomLights(g),st=this.state(g)
     if(st&&members.length)st.state=members.some(m=>m.state==='on')?'on':'off'
    }
   }
   this.notify('ok',label+' 已更新',1600)
   return
  }
  if(!this.ha?.callService)return
  const prevState=e.state,prevAttr=JSON.stringify(e.attributes)
  const op={
   label,
   matches:(s:Entity)=>s.state!==prevState||JSON.stringify(s.attributes)!==prevAttr,
   timer:window.setTimeout(()=>{
    if(this.pending.get(i.id)!==op)return
    this.pending.delete(i.id)
    this.notify('warn',label+' 回报超时，请核对状态')
   },i.track?18000:5000)
  }
  this.pending.set(i.id,op);this.notify('info',label+' 执行中…')
  try{
   await this.ha.callService(domain,service,data)
  }catch{
   if(this.pending.get(i.id)===op){clearTimeout(op.timer);this.pending.delete(i.id)}
   this.notify('err',label+' 操作失败，请检查设备')
  }
 }
 private nativeMoreInfo(entityId:string){
  this.dispatchEvent(new CustomEvent('hass-more-info',{bubbles:true,composed:true,detail:{entityId}}))
 }
 private detailHost():DetailHost{
  return {
   demo:!!this.cfg.demo,
   offline:this.offline,
   roomName:r=>this.cfg.names[r]??r,
   roomNames:()=>this.cfg.names,
   state:i=>this.state(i),
   stateById:id=>this.ha?.states[id],
   allStates:()=>this.ha?.states??{},
   itemsInRoom:r=>this.cfg.items.filter(j=>j.room===r),
   pending:id=>this.pending.has(id),
   invoke:(i,d,s,data,m)=>{void this.invoke(i,d,s,data,m)},
   callAux:(id,d,s,data,m,opts)=>{void this.callAux(id,d,s,data,m,opts)},
   openItem:i=>this.open(i),
   nativeMoreInfo:id=>this.nativeMoreInfo(id),
   renderDevice:i=>this.device(i),
   dragVal:(id,k)=>this.dragValues.get(id+':'+k),
   setDrag:(id,k,v,opts)=>{
    const key=id+':'+k
    if(v==null){
     this.dragValues.delete(key)
     if(opts?.entityIds)opts.entityIds.forEach(eid=>this.preview3dValues.delete(eid))
     else this.preview3dValues.delete(id)
     // Also clear paired curtain preview if any
     for(const cid of this.preview3dValues.keys()){
      const item=this.cfg.items.find(x=>x.id===cid)
      if(item&&(item.id===id||(this.detail&&item.room===this.detail.room&&item.track)))this.preview3dValues.delete(cid)
     }
    }else{
     this.dragValues.set(key,v)
     if(opts?.preview3d!=null){
      const targets=opts.entityIds??[id]
      for(const eid of targets)this.preview3dValues.set(eid,opts.preview3d)
     }
    }
    this.requestUpdate()
   },
   curtainLinked:room=>this.linkedCurtains.has(room),
   toggleCurtainLinked:room=>{
    if(this.linkedCurtains.has(room))this.linkedCurtains.delete(room)
    else this.linkedCurtains.add(room)
    this.requestUpdate()
   },
   confirmKey:this.confirmKey,
   armConfirm:key=>{
    clearTimeout(this.confirmTimer);this.confirmKey=key
    this.confirmTimer=window.setTimeout(()=>{this.confirmKey='';this.requestUpdate()},3500)
    this.requestUpdate()
   },
   cameraBust:this.cameraBust,
   bumpCamera:()=>{this.cameraBust=Date.now();this.requestUpdate()},
   roborockSegments:()=>this.roborockSegs,
   selectedRooms:()=>this.cleanSelection,
   activeCleanRooms:()=>this.activeCleanRoomsList,
   setActiveCleanRooms:rooms=>{this.activeCleanRoomsList=rooms;this.requestUpdate()},
   toggleSelectRoom:r=>{
    this.cleanSelection=this.cleanSelection.includes(r)?this.cleanSelection.filter(x=>x!==r):[...this.cleanSelection,r]
    this.requestUpdate()
   },
   clearSelectedRooms:()=>{this.cleanSelection=[];this.requestUpdate()},
   mapZoom:this.mapZoom,
   toggleMapZoom:()=>{this.mapZoom=!this.mapZoom;this.requestUpdate()},
   showVacTrail:this.showVacTrail,
   toggleVacTrail:()=>{this.showVacTrail=!this.showVacTrail;this.schedule();this.requestUpdate()},
   refreshVacPath:()=>{void this.fetchVacPath(true)},
   progOpen:id=>this.progDrawers.has(id),
   toggleProgOpen:(id,force)=>{
    const open=force!=null?force:!this.progDrawers.has(id)
    if(open)this.progDrawers.add(id);else this.progDrawers.delete(id)
    this.requestUpdate()
   }
  }
 }
 private details(i:Item){
  return keyed(i.id,renderDetailPanel(i,this.detailHost()))
 }
 private switchTab(tab:'quick'|'all'|'edit'){
  if(tab==='edit'&&this.tab!=='edit'){
   this.beforeEdit=this.tab;this.draft=[...this.pins]
   if(this.isBottomSheet)this.sheetSnap='full'
  }
  this.tab=tab;this.feedback=null;this.requestUpdate()
  this.renderRoot.querySelector('.list')?.scrollTo(0,0)
 }
 private savePins(){
  try{localStorage.setItem(this.pinKey,JSON.stringify(this.draft))}
  catch{this.notify('err','无法保存，请允许本地存储');return}
  this.pins=[...this.draft];this.switchTab('quick')
  this.notify('ok','常用设备已保存',1800)
 }
 private moveDraft(idx:number,delta:number){
  const next=idx+delta
  if(next<0||next>=this.draft.length)return
  const arr=[...this.draft]
  ;[arr[idx],arr[next]]=[arr[next],arr[idx]]
  this.draft=arr;this.requestUpdate()
 }
 private replaceDraftLast(id:string){
  if(this.draft.includes(id))return
  const arr=[...this.draft]
  if(arr.length>=limit)arr[arr.length-1]=id
  else arr.push(id)
  this.draft=arr;this.requestUpdate()
 }
 private tabs(){
  if(this.tab==='edit')return html`<div class="tabs">
   <button @click=${()=>this.switchTab(this.beforeEdit)}>取消</button>
   <button @click=${()=>{this.draft=defaults(this.room,this.roomItems);this.requestUpdate()}}>恢复默认</button>
   <button class="on" ?disabled=${!this.draft.length} @click=${this.savePins}>完成 ${this.draft.length}/${limit}</button>
  </div>`
  return html`<div class="tabs" role="tablist">
   <button role="tab" aria-selected=${this.tab==='quick'} class=${this.tab==='quick'?'on':''} @click=${()=>this.switchTab('quick')}>常用</button>
   <button role="tab" aria-selected=${this.tab==='all'} class=${this.tab==='all'?'on':''} @click=${()=>this.switchTab('all')}>全部 · ${this.roomItems.length}</button>
   <button @click=${()=>this.switchTab('edit')}>编辑常用</button>
  </div>`
 }

 // Active/Attention highlights for Mobile Portrait Overview Home (and Tablet Portrait strip)
 private liveCards(){
  const cards:{key:string;kind:'urgent'|'notice'|'active'|'info';title:string;sub:string;badge:string;action:()=>void}[]=[]
  const states=this.ha?.states
  if(!states)return cards

  // 1. Urgent & notice alerts across all items (deduplicated with running cards below)
  const seenIds=new Set<string>()
  for(const i of this.cfg.items){
   const al=applianceAlertInfo(i,states)
   if(!al)continue
   seenIds.add(i.id)
   const washRunning=i.appliance==='washer'&&washerActive(i,states)
   const washRem=washRunning?washerRemainingMinutes(i,states):0
   const dishRunning=i.appliance==='dishwasher'&&dishwasherActive(i,states)
   const dishRem=dishRunning?dishwasherRemainingMinutes(i,states):0
   const runRem=washRunning?washRem:dishRunning?dishRem:0
   cards.push({
    key:'al:'+i.id,kind:al.level,
    title:`${this.cfg.names[i.room]} · ${shortName(i)}`,
    sub:(washRunning||dishRunning)?`${applianceSummary(i,states,this.cfg.names)} · ${al.text}`:al.text,
    badge:al.level==='urgent'?'告警':runRem>0?`剩 ${runRem}分 · 提醒`:'提醒',
    action:()=>this.open(i,i.room)
   })
  }
  // 2. Running appliances & active climate
  for(const i of this.cfg.items){
   if(seenIds.has(i.id))continue
   const e=this.state(i)
   if(i.appliance==='washer'&&washerActive(i,states)){
    const rem=washerRemainingMinutes(i,states)
    cards.push({
     key:'run:'+i.id,kind:'active',title:'滚筒洗衣机',
     sub:`${applianceSummary(i,states,this.cfg.names)}`,badge:rem>0?`剩 ${rem}分`:'运行中',
     action:()=>this.open(i,i.room)
    })
   }else if(i.appliance==='dishwasher'&&dishwasherActive(i,states)){
    const rem=dishwasherRemainingMinutes(i,states)
    cards.push({
     key:'run:'+i.id,kind:'active',title:'洗碗机',
     sub:`${applianceSummary(i,states,this.cfg.names)}`,badge:rem>0?`剩 ${rem}分`:'洗涤中',
     action:()=>this.open(i,i.room)
    })
   }else if(i.appliance==='vacuum'&&this.vacRunning()){
    cards.push({
     key:'run:'+i.id,kind:'active',title:'扫地机',
     sub:applianceSummary(i,states,this.cfg.names),badge:'清扫中',
     action:()=>this.open(i,i.room)
    })
   }else if(i.kind==='climate'&&known(e)&&e?.state!=='off'){
    cards.push({
     key:'run:'+i.id,kind:'active',title:`${this.cfg.names[i.room]}空调`,
     sub:`${display(i,e)} · 设定 ${e?.attributes.temperature??'—'}°C`,badge:'运行中',
     action:()=>this.open(i,i.room)
    })
   }else if(i.appliance==='tv'&&(e?.state==='on'||Number(states[i.aux?.power??'']?.state)>18)){
    cards.push({
     key:'run:'+i.id,kind:'active',title:'客厅电视',
     sub:applianceSummary(i,states,this.cfg.names),badge:'已开机',
     action:()=>this.open(i,i.room)
    })
   }else if(i.appliance==='bath_heater'&&bathHeaterModes(i,states).length>0){
    const bm=bathHeaterModes(i,states)
    cards.push({
     key:'run:'+i.id,kind:'active',title:i.name,
     sub:applianceSummary(i,states,this.cfg.names),badge:bm[0]+'中',
     action:()=>this.open(i,i.room)
    })
   }
  }
  // 3. Lit lamps summary chip
  const litCount=this.cfg.items.filter(i=>i.bulb&&this.state(i)?.state==='on').length
  cards.push({
   key:'summary:lights',kind:'info',
   title:`全屋照明 · ${litCount} 处亮灯`,
   sub:litCount>0?'点击查看并快速关闭':'当前全部关闭',
   badge:'照明',
   action:()=>{this.onlyLitLights=litCount>0;this.choose('','照明')}
  })
  return cards
 }

 private renderScenePills(compact=false){
  const counts=inspectHomeCounts(this.cfg.items,this.ha?.states)
  const dis=this.offline||this.batchBusy
  return html`
   <button class="sc-pill sc-away" ?disabled=${dis||this.missingScript('home_scene_away')} @click=${()=>this.runHomeScene('away')}>
    ${sceneIcon('away')}<span>${compact?'离家':'一键离家'}</span>
   </button>
   <button class="sc-pill sc-home" ?disabled=${dis||this.missingScript('home_scene_home')} @click=${()=>this.runHomeScene('home')}>
    ${sceneIcon('home')}<span>回家</span>
   </button>
   <button class="sc-pill sc-sleep" ?disabled=${dis||this.missingScript('home_scene_sleep')} @click=${()=>this.runHomeScene('sleep')}>
    ${sceneIcon('sleep')}<span>晚安</span>
   </button>
   <button class="sc-pill sc-movie" ?disabled=${dis||this.missingScript('home_scene_movie')} @click=${()=>this.runHomeScene('movie')}>
    ${sceneIcon('movie')}<span>观影</span>
   </button>
   ${counts.litLights>0?html`<button class="sc-pill sc-off" ?disabled=${dis||this.missingScript('home_all_lights_off')} @click=${()=>this.runAllLightsOff()}>
    ${sceneIcon('lights_off')}<span>关灯 ${counts.litLights}</span>
   </button>`:nothing}
  `
 }

 private renderSceneDock(){
  if(this.isMobileHome||this.drawer||this.room||this.layer!=='全屋')return nothing
  return html`<div class="scene-dock" role="toolbar" aria-label="全屋快捷场景">${this.renderScenePills(false)}</div>`
 }

 private renderAwayModal(){
  if(!this.awayConfirm)return nothing
  const snap=inspectAway(this.cfg.items,this.ha?.states,this.cfg.names)
  const dis=this.offline||this.batchBusy
  return html`<div class="away-backdrop" role="dialog" aria-modal="true" aria-labelledby="away-title"
    @click=${(e:MouseEvent)=>{if(e.target===e.currentTarget){this.awayConfirm=false;this.requestUpdate()}}}>
   ${frost}
   <div class="away-sheet">
    <div class="away-head">
     <div class="away-title-wrap">
      <span class="away-ico">${sceneIcon('away')}</span>
      <div><h3 id="away-title">离家前确认</h3><small>仅关闭下列开启中的设备</small></div>
     </div>
     <button class="close" aria-label="关闭预检" @click=${()=>{this.awayConfirm=false;this.requestUpdate()}}>${glyph('close')}</button>
    </div>
    ${snap.alerts.length?html`<div class="away-alerts">${snap.alerts.map(a=>html`
     <div class="mi-warn-bar">⚠ 出门前请检查：${a.text}</div>
    `)}</div>`:nothing}
    <div class="away-block">
     <span class="away-sec">${snap.total?`即将关闭（${snap.total} 项）`:'当前状态'}</span>
     ${snap.total?html`<div class="away-chips">${snap.chips.map(c=>html`<span class="away-chip">${c}</span>`)}</div>
      ${snap.lightRooms.length||snap.climateRooms.length?html`<p class="away-detail">
       ${snap.lightRooms.length?`亮灯房间：${snap.lightRooms.join('、')}`:''}
       ${snap.lightRooms.length&&snap.climateRooms.length?' · ':''}
       ${snap.climateRooms.length?`运行空调：${snap.climateRooms.join('、')}`:''}
      </p>`:nothing}`
     :html`<p class="away-clean">全屋灯光、空调、浴霸、风扇及电视均已关闭</p>`}
    </div>
    ${snap.keeping.length?html`<div class="away-keep">
     <span class="away-keep-tag">${sceneIcon('shield')} 自动保护 · 保持运行</span>
     ${snap.keeping.map(k=>html`<small>${k.name}（${k.detail}）</small>`)}
    </div>`:nothing}
    <p class="away-note">窗帘、冰箱、网络设备和离线设备不参与离家关闭。</p>
    <div class="away-actions">
     <button class="mi-pill" @click=${()=>{this.awayConfirm=false;this.requestUpdate()}}>取消</button>
     <button class="mi-primary-btn away-go" ?disabled=${dis||this.missingScript('home_scene_away')} @click=${()=>this.runHomeScene('away')}>
      ${snap.total?`确认离家（关 ${snap.total} 项）`:'确认执行离家检查'}
     </button>
    </div>
   </div>
  </div>`
 }

 private renderHomeTray(){
  if(!this.isMobileHome)return nothing
  const cards=this.liveCards()
  const isTabletP=this.layoutMode==='tablet-portrait'
  return html`<section class="home-tray ${isTabletP?'compact':''}" aria-label="家中动态与快捷场景">
   ${frost}
   <div class="scene-strip">${this.renderScenePills(true)}</div>
   <div class="tray-head">正在运行与提醒</div>
   <div class="live-grid">${cards.slice(0,isTabletP?4:6).map(c=>html`<button class="live-card ${c.kind}" @click=${c.action}>
    <span class="live-badge">${c.badge}</span><b>${c.title}</b><small>${c.sub}</small>
   </button>`)}</div>
  </section>`
 }

 private renderRoomPowerBar(scope:'all'|'lights'|'env'='all'){
  if(!this.room||this.detail||this.tab==='edit')return nothing
  const snap=inspectRoomPower(this.room,this.cfg.items,this.ha?.states)
  let summary=''
  let activeCount=0
  if(scope==='lights'){
   activeCount=snap.lights.length+snap.ambientIds.length
   summary=activeCount?`${activeCount} 盏照明开启`:''
  }else if(scope==='env'){
   const parts:string[]=[]
   if(snap.climates.length)parts.push(`${snap.climates.length}空调`)
   if(snap.bathHeaters.length)parts.push('浴霸')
   if(snap.fans.length)parts.push(`${snap.fans.length}风扇`)
   if(snap.humidifiers.length)parts.push('加湿器')
   activeCount=snap.climates.length+snap.bathHeaters.length+snap.fans.length+snap.humidifiers.length
   summary=parts.join(' · ')
  }else{
   activeCount=snap.count
   summary=snap.summary
  }
  if(!activeCount)return nothing
  const dis=this.offline||this.batchBusy
  const btnText=scope==='lights'?'关本房灯':scope==='env'?'关本房环境':'一键关闭'
  return html`<div class="room-power-bar">
   <div class="rpb-meta"><i class="rpb-dot" aria-hidden="true"></i><span>开启中：<b>${summary}</b></span></div>
   <button class="rpb-btn" ?disabled=${dis} @click=${()=>this.runRoomOff(this.room,scope)}>
    ${sceneIcon('power')}<span>${btnText}</span>
   </button>
  </div>`
 }

 private panel(){
  if(this.detail)return this.details(this.detail)

  // When a category filter is active INSIDE a room (e.g., 遮阳 -> 客厅), honor the category filter!
  if(this.room&&this.layer!=='全屋'){
   const filtered=this.cfg.items.filter(i=>i.room===this.room&&matches(i,this.layer)&&!i.ac)
   const roomScope=this.layer==='照明'?'lights':this.layer==='环境'?'env':null
   return html`${roomScope?this.renderRoomPowerBar(roomScope):nothing}
   <div class="filter-banner">
    <span>当前筛选：<b>${this.layer}</b>（${filtered.length} 项）</span>
    <button class="mi-mini-pill" @click=${()=>{this.layer='全屋';this.requestUpdate()}}>查看全部设备</button>
   </div>
   ${filtered.length?repeat(filtered,i=>i.id,i=>this.device(i))
    :html`<div class="empty-note">${this.cfg.names[this.room]}暂无「${this.layer}」类设备</div>`}`
  }

  if(this.room&&this.tab==='quick'){
   const items=this.roomItems
   const hasLamps=items.some(i=>i.lamp)
   return html`
    ${this.renderRoomPowerBar('all')}
    ${hasLamps&&!this.lampHintDismissed?html`<div class="lamp-tip">
     <span>轻点灯标开关，长按调光</span>
     <button type="button" @click=${()=>{
      this.lampHintDismissed=true
      try{localStorage.setItem('atlas.lampHint.v1','1')}catch{/* ignore */}
      this.requestUpdate()
     }}>知道了</button>
    </div>`:nothing}
    <div class="quick">${this.pins.map(id=>{
     const i=items.find(d=>d.id===id)
     return i?keyed(id,this.device(i,true)):nothing
    })}</div>${this.roomVacuumCta()}`
  }

  if(this.room&&this.tab==='edit'){
   const selectedItems=this.draft.map(id=>this.roomItems.find(i=>i.id===id)).filter((i):i is Item=>!!i)
   const restItems=this.roomItems.filter(i=>!this.draft.includes(i.id))
   const full=this.draft.length>=limit
   return html`<small class="edit-help">可上移、下移排序或直接替换末项，仅保存在本机。</small>
    <div class="caption">已选常用（${selectedItems.length}/${limit}）</div>
    ${selectedItems.map((i,idx)=>html`<div class="edit-row chosen">
     <span class="edit-num">${idx+1}</span>
     <div class="edit-meta"><b>${friendlyName(i)}</b><small>${i.group}</small></div>
     <div class="edit-ops">
      <button aria-label="上移" ?disabled=${idx===0} @click=${()=>this.moveDraft(idx,-1)}>${glyph('arrow-up')}</button>
      <button aria-label="下移" ?disabled=${idx===selectedItems.length-1} @click=${()=>this.moveDraft(idx,1)}>${glyph('arrow-down')}</button>
      <button class="rm" aria-label="移除" @click=${()=>{this.draft=this.draft.filter(id=>id!==i.id);this.requestUpdate()}}>${glyph('close')}</button>
     </div>
    </div>`)}
    ${restItems.length?html`<div class="caption">其余设备（${restItems.length}）</div>
     ${restItems.map(i=>html`<div class="edit-row">
      <div class="edit-meta"><b>${friendlyName(i)}</b><small>${i.group}</small></div>
      <button class="edit-add ${full?'replace':''}" @click=${()=>full?this.replaceDraftLast(i.id):(this.draft=[...this.draft,i.id],this.requestUpdate())}>
       ${full?'替换末项':'+ 添加'}
      </button>
     </div>`)}`:nothing}`
  }

  const overviewMode=!this.room&&this.layer==='全屋'
  const homeCounts=inspectHomeCounts(this.cfg.items,this.ha?.states)
  const batchDis=this.offline||this.batchBusy
  if(overviewMode)return html`
   <div class="roomList">${Object.entries(this.cfg.names).map(([k,name])=>html`
    <button class="roomRow" @click=${()=>this.choose(k)}><b>${name}</b><small>${this.roomState(k)}</small><em>${glyph('right')}</em></button>`)}</div>
   <div class="scene-card">
    <div class="scene-card-head"><span>全屋场景</span><small>${homeCounts.litLights} 灯 · ${homeCounts.onClimates} 空调</small></div>
    <div class="scene-grid">
     <button class="sc-tile sc-away" ?disabled=${batchDis||this.missingScript('home_scene_away')} @click=${()=>this.runHomeScene('away')}>${sceneIcon('away')}<b>一键离家</b><small>预检后全关</small></button>
     <button class="sc-tile sc-home" ?disabled=${batchDis||this.missingScript('home_scene_home')} @click=${()=>this.runHomeScene('home')}>${sceneIcon('home')}<b>回家模式</b><small>${this.night?'夜归迎宾灯':'日间采光'}</small></button>
     <button class="sc-tile sc-sleep" ?disabled=${batchDis||this.missingScript('home_scene_sleep')} @click=${()=>this.runHomeScene('sleep')}>${sceneIcon('sleep')}<b>晚安睡眠</b><small>留卧室空调</small></button>
     <button class="sc-tile sc-movie" ?disabled=${batchDis||this.missingScript('home_scene_movie')} @click=${()=>this.runHomeScene('movie')}>${sceneIcon('movie')}<b>客厅观影</b><small>暖光+合帘</small></button>
    </div>
    <div class="scene-quick-off">
     <button class="batch-mini ${homeCounts.litLights?'active':''}" ?disabled=${batchDis||!homeCounts.litLights||this.missingScript('home_all_lights_off')} @click=${()=>this.runAllLightsOff()}>
      ${sceneIcon('lights_off')}<span>${homeCounts.litLights?`全屋关灯 (${homeCounts.litLights})`:'全屋灯已关'}</span>
     </button>
     <button class="batch-mini ${homeCounts.onClimates?'active':''}" ?disabled=${batchDis||!homeCounts.onClimates||this.missingScript('home_all_climate_off')} @click=${()=>this.runAllClimateOff()}>
      ${sceneIcon('climate_off')}<span>${homeCounts.onClimates?`全屋关空调 (${homeCounts.onClimates})`:'空调已全关'}</span>
     </button>
    </div>
   </div>`

  let rows=this.cfg.items.filter(i=>(!this.room||i.room===this.room)&&matches(i,this.layer))
  const isEnvRowActive=(i:Item)=>{
   const e=this.state(i)
   if(i.kind==='climate')return known(e)&&e?.state!=='off'
   if(i.kind==='fan'||i.kind==='humidifier')return e?.state==='on'
   return false
  }
  const activeEnvCount=!this.room&&this.layer==='环境'?rows.filter(isEnvRowActive).length:0
  if(!this.room&&this.layer==='照明'&&this.onlyLitLights){
   rows=rows.filter(i=>this.state(i)?.state==='on')
  }
  if(!this.room&&this.layer==='环境'&&this.onlyActiveEnv){
   rows=rows.filter(isEnvRowActive)
  }
  // Security overview prioritizes urgent alerts, presence & cameras
  if(!this.room&&this.layer==='安防'){
   const score=(i:Item)=>{
    const e=this.state(i)
    if(i.kind==='binary_sensor'&&e?.state==='on')return 0
    if(i.name==='人体存在'&&e?.state==='someone')return 1
    if(i.kind==='camera')return 2
    if(i.kind==='binary_sensor')return 3
    return 4
   }
   rows=[...rows].sort((a,b)=>score(a)-score(b))
  }

  const ac=this.room?rows.find(i=>i.kind==='climate'):undefined
  const groups=new Map<string,Item[]>()
  for(const i of rows){
   if(i.ac||ac===i)continue
   const title=this.room?(i.track?'窗帘':i.group):this.cfg.names[i.room]
   if(!groups.has(title))groups.set(title,[])
   groups.get(title)!.push(i)
  }
  const litTotal=homeCounts.litLights
  const collapsible=!this.room&&this.layer==='照明'
  const allCollapsed=collapsible&&groups.size>0&&[...groups.keys()].every(k=>this.collapsedGroups.has(k))
  const roomKeyByName=new Map(Object.entries(this.cfg.names).map(([k,n])=>[n,k]))
  const fridgeItem=this.cfg.items.find(i=>i.appliance==='fridge')
  const dishItem=this.cfg.items.find(i=>i.appliance==='dishwasher')
  const floodItem=this.cfg.items.find(i=>i.kind==='binary_sensor')
  const floodAlert=floodItem&&this.state(floodItem)?.state==='on'
  const fridgeOpen=fridgeItem&&this.ha?.states[fridgeItem.aux?.door??'']?.state==='on'
  const dishOpen=dishItem&&this.ha?.states[dishItem.aux?.door_closed??'']?.state==='off'

  return html`
   ${this.room&&this.tab==='all'?this.renderRoomPowerBar('all'):nothing}
   ${!this.room&&this.layer==='照明'?html`
    <button class="batch-hero ${litTotal?'active':''}" ?disabled=${batchDis||!litTotal||this.missingScript('home_all_lights_off')} @click=${()=>this.runAllLightsOff()}>
     <span class="bh-ico">${sceneIcon('lights_off')}</span>
     <div class="bh-txt"><b>${litTotal?'一键关闭全屋灯光':'全屋灯光已关闭'}</b><small>${litTotal?`当前 ${litTotal} 盏开启，点击立即差分关闭`:'含 22 路主照明与 4 路卧室氛围灯'}</small></div>
     ${litTotal?html`<span class="bh-badge">${litTotal} 亮</span>`:nothing}
    </button>
    <div class="layer-tools">
     <button class="mi-mini-pill ${this.onlyLitLights?'on':''}" aria-pressed=${this.onlyLitLights}
      @click=${()=>{this.onlyLitLights=!this.onlyLitLights;this.requestUpdate()}}>只看亮灯 (${litTotal})</button>
     <button class="mi-mini-pill" @click=${()=>{
      if(allCollapsed)this.collapsedGroups.clear()
      else for(const k of groups.keys())this.collapsedGroups.add(k)
      this.requestUpdate()
     }}>${allCollapsed?'展开各房':'折叠各房'}</button>
    </div>`:nothing}
   ${!this.room&&this.layer==='环境'?html`
    <button class="batch-hero cool ${homeCounts.onClimates?'active':''}" ?disabled=${batchDis||!homeCounts.onClimates||this.missingScript('home_all_climate_off')} @click=${()=>this.runAllClimateOff()}>
     <span class="bh-ico">${sceneIcon('climate_off')}</span>
     <div class="bh-txt"><b>${homeCounts.onClimates?'一键关闭全屋空调':'全屋空调已关闭'}</b><small>${homeCounts.onClimates?`当前 ${homeCounts.onClimates} 台运行中，点击立即关闭`:'全屋 5 台空调均已待机'}</small></div>
     ${homeCounts.onClimates?html`<span class="bh-badge">${homeCounts.onClimates} 台</span>`:nothing}
    </button>
    <div class="layer-tools">
     <button class="mi-mini-pill ${this.onlyActiveEnv?'on':''}" aria-pressed=${this.onlyActiveEnv}
      @click=${()=>{this.onlyActiveEnv=!this.onlyActiveEnv;this.requestUpdate()}}>只看运行中 (${activeEnvCount})</button>
     <button class="mi-mini-pill ${homeCounts.onEnvAux?'warn-pill':''}" ?disabled=${batchDis||!homeCounts.onEnvAux||this.missingScript('home_all_env_aux_off')}
      @click=${()=>this.runAllEnvAuxOff()}>${homeCounts.onEnvAux?`关风扇/加湿/浴霸 (${homeCounts.onEnvAux})`:'风扇浴霸已关'}</button>
    </div>
    ${homeCounts.airFreshOn?html`<div class="env-note">客厅新风机运行中，批量关闭默认保持开启</div>`:nothing}`:nothing}
   ${!this.room&&this.layer==='遮阳'?html`
    <div class="batch-curtain-card">
     <div class="bc-head"><span>全屋窗帘批控</span><small>${homeCounts.openCurtains} / ${homeCounts.totalCurtains} 幅开启</small></div>
     <div class="mi-seg">
      <button ?disabled=${batchDis||this.missingScript('home_curtains_preset')} @click=${()=>this.runCurtainsPreset('open')}>全开 100%</button>
      <button ?disabled=${batchDis||this.missingScript('home_curtains_preset')} @click=${()=>this.runCurtainsPreset('daylight')}>柔光 / 过道</button>
      <button ?disabled=${batchDis||this.missingScript('home_curtains_preset')} @click=${()=>this.runCurtainsPreset('close')}>全关 0%</button>
     </div>
    </div>`:nothing}
   ${!this.room&&this.layer==='安防'?html`
    <div class="sec-patrol">
     <span class="sp-chip ${floodAlert?'warn':'ok'}">${floodAlert?'⚠ 厨房水浸':'✓ 水浸正常'}</span>
     <span class="sp-chip ${fridgeOpen?'warn':'ok'}">${fridgeOpen?'⚠ 冰箱门未关':'✓ 冰箱门已关'}</span>
     <span class="sp-chip ${dishOpen?'notice':'ok'}">${dishOpen?'洗碗机门开启':'✓ 洗碗机门已关'}</span>
    </div>`:nothing}
   ${ac?this.climate(ac,rows.filter(i=>i.ac)):nothing}
   ${groups.size?[...groups].map(([title,items])=>{
    const isCollapsed=collapsible&&this.collapsedGroups.has(title)
    const rKey=roomKeyByName.get(title)
    const onBulbs=items.filter(i=>i.bulb&&this.state(i)?.state==='on').length+(rKey&&BEDROOM_AMBIENT_LIGHTS[rKey]&&this.ha?.states[BEDROOM_AMBIENT_LIGHTS[rKey]]?.state==='on'?1:0)
    const onCount=items.filter(i=>this.state(i)?.state==='on').length
    return html`${collapsible?html`<div class="caption-row">
      <button class="caption-btn" aria-expanded=${!isCollapsed}
       @click=${()=>{if(isCollapsed)this.collapsedGroups.delete(title);else this.collapsedGroups.add(title);this.requestUpdate()}}>
       <span>${title}</span><small>${onCount?`${onCount} 亮 / `:''}${items.length} 项${glyph(isCollapsed?'right':'down')}</small>
      </button>
      ${onBulbs>0&&rKey?html`<button class="room-lite-off" ?disabled=${batchDis}
       @click=${(ev:Event)=>{ev.stopPropagation();void this.runRoomOff(rKey,'lights')}}>关本房</button>`:nothing}
     </div>`:html`<div class="caption">${title}</div>`}
     ${isCollapsed?nothing:repeat(items,i=>i.id,i=>this.device(i))}`
   }):html`<div class="empty-note">${this.onlyLitLights?'当前没有开启的灯具':this.onlyActiveEnv?'当前没有运行中的空调或环境设备':'暂无匹配设备'}</div>`}
   ${this.room?this.roomVacuumCta():nothing}`
 }

 private roomSignal(room:string){
  const all=this.cfg.items.filter(i=>i.room===room)
  const lit=all.some(i=>i.bulb&&this.state(i)?.state==='on')
  const alerts=all.map(i=>applianceAlertInfo(i,this.ha?.states)).filter(a=>a!=null)
  const urgent=alerts.find(a=>a.level==='urgent')
  const alert=urgent??alerts[0]
  const classes=[lit?'lit':'',alert?'attention':'',urgent?'alert':''].filter(Boolean).join(' ')
  return {classes,urgent,alert,description:(lit?'，有灯开启':'')+(alert?'，'+alert.text:'')}
 }
 private markers(){
  if(this.inspecting||!this.tags||this.tab==='edit'||(this.drawer&&this.isBottomSheet&&this.sheetSnap==='full'))return nothing
  if(!this.room)return Object.entries(this.cfg.names).map(([k,name])=>{
   const items=this.cfg.items.filter(i=>i.room===k&&matches(i,this.layer))
   if(!items.length)return nothing
   const {classes,urgent,alert,description}=this.roomSignal(k)
   const vac=this.cfg.items.find(i=>i.appliance==='vacuum')
   const vacHere=vac&&this.vacuumActiveRoom(vac)===k
   const washer=items.find(i=>i.appliance==='washer')
   const washMin=washer?washerRemainingMinutes(washer,this.ha?.states):0
   const dishwasher=items.find(i=>i.appliance==='dishwasher')
   const dishMin=dishwasher?dishwasherRemainingMinutes(dishwasher,this.ha?.states):0
   const someone=items.some(i=>i.name==='人体存在'&&this.state(i)?.state==='someone')
   const hasCam=items.some(i=>i.kind==='camera')
   let note=''
   if(urgent)note=urgent.text.length>7?'设备告警':urgent.text
   else if(this.layer==='遮阳')note=items.map(i=>position(this.state(i))==null?'—':Math.round(position(this.state(i))!*100)+'%').join(' / ')
   else if(this.layer==='环境')note=items.filter(i=>i.name==='温度').slice(0,1).map(i=>display(i,this.state(i))).join('')
   else if(this.layer==='安防'){
    // Security layer only shows security-relevant status (never vacuum cleaning or washer)
    if(someone)note='有人'
    else if(hasCam)note='监控中'
   }else if(vacHere)note='清扫中'
   else if(washMin>0)note=`洗衣 ${washMin}分`
   else if(dishMin>0)note=`洗碗 ${dishMin}分`
   else if(alert&&this.layer==='全屋')note=alert.text.length<=5?alert.text:/盐|耗材|漂洗剂/.test(alert.text)?'耗材提醒':'设备提醒'
   const ariaLabel=name+description+(note&&!urgent&&note!==alert?.text&&!note.endsWith('提醒')?'，'+note:'')
   return html`<button class="pin ${classes}" aria-label=${ariaLabel} title=${ariaLabel}
     data-xyz=${this.cfg.plan.rooms[k].slice(0,2).join(',')}
     @pointerdown=${this.down} @pointermove=${this.move}
     @pointercancel=${()=>{this.drag=undefined;this.roomTap=false}}
     @pointerup=${(e:PointerEvent)=>{
      this.roomTap=!this.multiTouchLock&&this.drag?.pointer===e.pointerId&&this.drag.distance<=7
      this.drag=undefined
     }}
     @click=${(e:MouseEvent)=>{if(!e.detail||this.roomTap)this.choose(k)}}>
     ${name}${note?html`<small>${note}</small>`:nothing}</button>`
  })
  const eq=this.cfg.items.filter(i=>(i.mapRoom??i.room)===this.room)
  const vac=this.cfg.items.find(i=>i.appliance==='vacuum')
  const extraVac=vac&&this.vacuumActiveRoom(vac)===this.room&&vac.room!==this.room?[vac]:[]
  let list=[...eq.filter(i=>i.track||i.bulb||i.appliance||i.pin||i.kind==='climate'||i.kind==='camera'||i.kind==='binary_sensor'),...extraVac]
  // On ultra-narrow viewports (<=340px), merge crowded individual spots into the spot group so pins never collide
  if(this.mainW<=340){
   const spotGroup=eq.find(i=>i.name==='射灯灯组')
   if(spotGroup&&list.filter(i=>i.spot!=null).length>=2){
    list=list.filter(i=>i.spot==null)
    list.push({...spotGroup,bulb:eq.find(j=>j.spot!=null)?.bulb})
   }
  }
  return list.map(i=>{
   const [cx,cz]=this.cfg.plan.rooms[this.room]
   const isMovingVac=i.appliance==='vacuum'&&this.vacRunning()
   const liveVacPos=isMovingVac?this.vacTrail?.robot:undefined
   const [x,z,w]=liveVacPos?[liveVacPos[0],liveVacPos[1],18]:isMovingVac?[cx,cz,18]:i.pin??i.track??i.bulb??(i.kind==='climate'?vent(this.cfg.plan,i.room):[cx+(i.kind==='camera'?-36:32),cz-46,0])
   const double=eq.filter(j=>j.track).length===2
   const offset=i.track&&double?(i.sheer?1:-1)*w*.24:0
   const tvWatts=i.appliance==='tv'&&i.aux?.power?Number(this.ha?.states[i.aux.power]?.state):NaN
   const tvOn=i.appliance==='tv'&&(this.state(i)?.state==='on'||(Number.isFinite(tvWatts)&&tvWatts>18))
   const lit=i.appliance==='washer'?washerActive(i,this.ha?.states):i.appliance==='dishwasher'?dishwasherActive(i,this.ha?.states):i.appliance==='vacuum'?(this.ha?.states[i.aux?.cleaning??'']?.state==='on'||this.state(i)?.state==='cleaning'):i.appliance==='airer'?this.ha?.states[i.aux?.light??'']?.state==='on':i.appliance==='tv'?tvOn:i.appliance==='bath_heater'?bathHeaterActive(i,this.ha?.states):this.state(i)?.state==='on'
   const alertInfo=applianceAlertInfo(i,this.ha?.states)
   const quickTapLight=!!i.lamp&&i.appliance!=='bath_heater'
   let title=''
   if(i.track)title=(double?(i.sheer?'纱帘':'布帘'):'窗帘')+' '+display(i,this.state(i)).replace('开度 ','')
   else if(i.kind==='climate')title='空调'
   else if(i.kind==='water_heater')title='管线机 '+display(i,this.state(i)).replace(' °C','°')
   else if(i.appliance==='tv')title=tvOn?'电视 开':'电视'
   else if(i.appliance==='bath_heater'){
    const bm=bathHeaterModes(i,this.ha?.states)
    title=bm.length?`浴霸 ${bm[0]}`:(this.state(i)?.state==='on'?'浴霸 照明':'浴霸')
   } else if(i.appliance==='airer'){
    const p=position(this.state(i));title=p!=null?`晾衣机 ${Math.round(p*100)}%`:'晾衣机'
   } else if(i.appliance==='fridge'){
    const ft=this.ha?.states[i.aux?.fridge_temp??'']?.state,fz=this.ha?.states[i.aux?.freezer_temp??'']?.state
    title=this.ha?.states[i.aux?.door??'']?.state==='on'?'冰箱 门未关!':`冰箱 ${ft??'—'}°/${fz??'—'}°`
   } else if(i.appliance==='washer'){
    const m=washerRemainingMinutes(i,this.ha?.states)
    title=m>0?`洗衣 ${m}分`:'洗衣机'
   } else if(i.appliance==='dishwasher'){
    const m=dishwasherRemainingMinutes(i,this.ha?.states)
    title=m>0?`洗碗 ${m}分`:'洗碗机'
   } else if(i.appliance==='vacuum'){
    const bat=this.ha?.states[i.aux?.battery??'']?.state
    title=lit?'扫地机 清扫中':`扫地机 ${bat&&bat!=='unavailable'?Math.round(Number(bat))+'%':''}`.trim()
   } else if(i.kind==='camera'){
    title=shortName(i)
   }
   const label=friendlyName(i)
   return html`<button class="pin marker ${title?'':'icon-only'} ${lit?'lit':''} ${alertInfo?`attention alert-${alertInfo.level}`:''} ${this.detail===i?'selected':''}"
     title=${alertInfo?label+' · '+alertInfo.text:label}
     aria-label=${label+(lit?'，已开启':'')+(alertInfo?'，'+alertInfo.text:'')+(quickTapLight?'，轻点开关，长按详情':'，点击查看详情')}
     aria-pressed=${quickTapLight?lit:this.detail===i}
     @pointerdown=${(e:PointerEvent)=>quickTapLight&&this.pressLamp(e,i)}
     @pointermove=${this.moveLamp} @pointerup=${this.releaseLamp}
     @lostpointercapture=${this.cancelHold} @pointercancel=${this.cancelHold}
     @contextmenu=${(e:Event)=>e.preventDefault()}
     data-xyz=${[x+offset,z,i.pin?i.pin[2]:i.track?65:i.kind==='climate'?118:i.bulb?(i.name.includes('挂灯')?75:(this.cfg.plan.ceiling??135)-6):38].join(',')}
     @click=${(e:MouseEvent)=>{if(this.multiTouchLock)return;if(!quickTapLight||e.detail===0)this.open(i)}}>${deviceIcon(i)}${title}</button>`
  })
 }
 private closeOptions(restoreFocus=true){
  this.optionsOpen=false
  this.requestUpdate()
  if(restoreFocus)this.renderRoot.querySelector<HTMLButtonElement>('.more-trigger')?.focus({preventScroll:true})
 }
 private viewOptions(){
  const auto=this.sunMode==='自动'
  return html`<div class="options-wrap" @focusout=${(e:FocusEvent)=>{
   if(this.optionsOpen&&e.relatedTarget instanceof Node&&!(e.currentTarget as HTMLElement).contains(e.relatedTarget))this.closeOptions(false)
  }}>
   <button class="more-trigger" aria-label="更多视图设置" title="更多视图设置"
    aria-expanded=${this.optionsOpen} aria-controls="view-options"
    @click=${()=>{this.optionsOpen=!this.optionsOpen;this.requestUpdate()}}>${glyph('more')}</button>
   ${this.optionsOpen?html`<section id="view-options" aria-label="视图设置">
    <label>${glyph('palette')}模型主题
     <select class="theme-picker" aria-label="模型主题" @change=${this.changeTheme}>
      ${Object.entries(themes).map(([id,label])=>html`<option value=${id} .selected=${id===this.theme}>${label}</option>`)}
     </select>
    </label>
    <button role="switch" aria-checked=${this.tags} @click=${()=>{this.tags=!this.tags;this.requestUpdate()}}>
     ${glyph('tags')}显示标记<span class="mi-switch" aria-hidden="true"></span>
    </button>
    <button role="switch" aria-checked=${auto} @click=${()=>{
     this.sunMode=auto?(this.night?'夜景':'日间'):'自动';this.requestUpdate()
    }}>${glyph('auto')}自动日照<span class="mi-switch" aria-hidden="true"></span></button>
    <button class="reset-view" @click=${()=>{
     this.closeOptions();this.flatView=false;this.model?.reset?.();this.choose('','全屋')
    }}>${glyph('reset')}复位到全屋</button>
    <button @click=${()=>{this.full=!this.full;this.closeOptions()}}>
     ${glyph(this.full?'restore':'fullscreen')}${this.full?'退出全屏':'全屏'}
    </button>
   </section>`:nothing}
  </div>`
 }
 render(){
  if(!this.cfg)return nothing
  const mode=this.layoutMode
  const title=this.room?this.cfg.names[this.room]:this.layer
  const total=this.cfg.items.filter(i=>i.bulb&&this.state(i)?.state==='on').length
  const opened=this.cfg.items.filter(i=>i.track&&(position(this.state(i))??0)>0).length
  const compact=mode==='mobile'&&this.mainW<460
  const status=this.offline?'连接中断 · 上次状态':this.room?this.roomState(this.room):
   compact?`${total}灯亮 · ${opened}帘开`:`${total} 处亮灯 · ${opened} 幅窗帘打开`
  const wideDetail=!!this.detail&&(!!this.detail.appliance||!!this.detail.track||this.detail.kind==='climate')
  const mainClasses=[
   this.night?'night':'',
   this.full?'immersive':'',
   this.drawer&&!this.sidebarCollapsed?'expanded':'',
   `mode-${mode}`,
   this.isBottomSheet?'bottom-sheet':'',
   this.isBottomSheet?`snap-${this.sheetSnap}`:'',
   this.isMobileHome?'mobile-home':'',
   mode==='landscape-compact'?`ls-${this.landscapeMode}`:'',
   wideDetail?'rich-detail':''
  ].filter(Boolean).join(' ')
  const listing=this.drawer&&!this.room&&this.layer==='全屋'
  const backLayer=this.room&&this.layer!=='全屋'?this.layer:'全屋'
  const locationAction=this.drawer?'返回'+backLayer:'打开房间列表'
  const viewAction=this.flatView?'切换到立体':'切换到俯视'
  const lightAction=this.night?'切换到日间':'切换到夜景'
  const panelHidden=this.sidebarCollapsed||this.landscapeMode==='map'
  const panelAction=panelHidden?'显示面板':this.inspecting?'仅看设备':'仅看地图'

  return html`<main class=${mainClasses}>
   ${this.optionsOpen?html`<div class="options-dismiss" aria-hidden="true" @click=${()=>this.closeOptions()}></div>`:nothing}
   <header ?inert=${this.awayConfirm}>${frost}
    <button class="identity" aria-label=${locationAction} aria-describedby="home-status" title=${locationAction}
      @click=${()=>this.choose('',backLayer,!this.drawer)}>
     <span class="location-title">
      ${this.drawer?glyph('left'):nothing}${this.drawer&&backLayer!=='全屋'?backLayer:'全屋空间'}${this.drawer?nothing:glyph('down')}
     </span>
     <small id="home-status">${this.cfg.demo?(compact?'模拟·':'模拟预览 · '):''}${status}</small>
    </button>
    <nav aria-label="视图工具">
     ${this.drawer&&(mode==='landscape-compact'||this.sidebarCollapsed)?html`
      <button aria-label=${panelAction} title=${panelAction} @click=${()=>{
       this.sidebarCollapsed=false;this.landscapeMode=panelHidden?'split':'map';this.requestUpdate()
      }}>${glyph('panel')}</button>`:nothing}
     ${this.model?.flat||this.inspecting?nothing:html`
      <button title=${viewAction} aria-label=${viewAction} @click=${()=>{
       this.flatView=!this.flatView
       if(this.flatView)this.model?.top?.()
       else this.model?.reset?.()
       this.requestUpdate()
      }}>${glyph(this.flatView?'plan':'cube')}</button>`}
     <button aria-label=${lightAction} title=${this.sunMode+' · '+lightAction}
       @click=${()=>{this.sunMode=this.night?'日间':'夜景';this.requestUpdate()}}>
      ${glyph(this.night?'moon':'sun')}
     </button>
     ${this.viewOptions()}
    </nav>
   </header>
   <div class="body" ?inert=${this.optionsOpen}>
    <figure ?inert=${this.awayConfirm}>
     <div class="stage"><canvas @pointerdown=${this.down} @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${()=>this.drag=undefined}></canvas>
      <svg class="pin-leaders" aria-hidden="true"></svg>
      ${this.markers()}
     </div>
     ${frost}
     ${this.renderHomeTray()}
     ${this.renderSceneDock()}
     <div class="bar" role="tablist" aria-label="功能分类">${layers.map(l=>html`<button role="tab" aria-selected=${l===this.layer}
      class=${l===this.layer?'on':''} @click=${()=>this.choose('',l)}>${l}</button>`)}</div>
    </figure>
    ${this.feedback&&(!this.drawer||this.sidebarCollapsed)?html`<div class="stage-toast ${this.feedback.kind}" role="status">${this.feedback.text}</div>`:nothing}
    ${this.renderAwayModal()}
    <aside ?inert=${this.awayConfirm||!this.drawer||this.sidebarCollapsed||(mode==='landscape-compact'&&this.landscapeMode==='map')}>
     ${frost}
     ${this.isBottomSheet?html`<div class="sheet-handle" role="button" tabindex="0"
       aria-label=${`面板高度：${this.sheetSnap==='peek'?'收起':this.sheetSnap==='half'?'半展开':'完全展开'}，点击或上下拖动切换`}
       @pointerdown=${this.onSheetDown} @pointermove=${this.onSheetMove} @pointerup=${this.onSheetUp}
       @keydown=${(e:KeyboardEvent)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();this.cycleSheetSnap()}}}>
       <span></span>
      </div>`:nothing}
     <div class="row">
      ${this.detail?html`<button class="return" @click=${this.leaveDetail}>${glyph('left')}返回${title}</button>`
       :listing?html`<h2 class="rooms-heading">全部房间<small>${Object.keys(this.cfg.names).length}</small></h2>`
       :html`<select class="room-picker" aria-label="切换房间" @change=${(ev:Event)=>{
         const val=(ev.target as HTMLSelectElement).value
         this.choose(val,this.layer)
        }}>
        <option value="" .selected=${!this.room}>${this.layer==='全屋'?'全屋房间':`全屋 · ${this.layer}`}</option>
        ${Object.entries(this.cfg.names).map(([k,n])=>html`<option .selected=${k===this.room} value=${k}>${n}${this.layer!=='全屋'?' · '+this.layer:''}</option>`)}
       </select>`}
      ${this.closeup?html`<button class="focus-toggle" @click=${()=>{
       this.showCloseup=!this.showCloseup
       if(this.isBottomSheet&&this.sheetSnap==='full')this.sheetSnap='half'
       this.requestUpdate()
      }}>${glyph(this.inspecting?'plan':'cube')}${this.inspecting?'查看户型':'原位特写'}</button>`:nothing}
      ${this.isBottomSheet?html`<button class="sheet-toggle" aria-label=${this.sheetSnap==='full'?'收起面板':'展开面板'} title=${this.sheetSnap==='full'?'半展开/收起':'完全展开'}
       @click=${this.cycleSheetSnap}>${glyph(this.sheetSnap==='full'?'down':this.sheetSnap==='peek'?'up':'expand')}</button>`:nothing}
      ${mode==='wide'?html`<button class="collapse-btn" aria-label="收起侧栏" title=${this.inspecting?'收起侧栏看设备':'收起侧栏看完整户型'}
       @click=${()=>{this.sidebarCollapsed=true;this.requestUpdate()}}>${glyph('right')}</button>`:nothing}
      <button class="close" aria-label="关闭面板返回全屋" title="关闭面板返回全屋" @click=${()=>this.choose('','全屋')}>${glyph('close')}</button>
     </div>
     ${this.room&&!this.detail&&this.layer==='全屋'?this.tabs():nothing}
     <div class="list">${this.panel()}</div>
     ${this.feedback?html`<div class="footer ${this.feedback.kind}" role="status">${this.feedback.text}</div>`:nothing}
    </aside>
   </div></main>`
 }
}
if(!customElements.get('room-atlas-card'))customElements.define('room-atlas-card',Space)
