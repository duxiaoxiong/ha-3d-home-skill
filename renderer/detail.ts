import {glyph,type GlyphName} from './controls'
import {html,nothing,type TemplateResult} from 'lit'
import {live} from 'lit/directives/live.js'
import {brightness,display,friendlyName,known,position,type Entity,type Item} from './model'
import {renderAirer,renderBathHeater,renderDishwasher,renderFridge,renderTv,renderVacuum,renderWasher} from './appliances'

export interface DetailHost {
 demo:boolean
 offline:boolean
 roomName:(room:string)=>string
 roomNames:()=>Record<string,string>
 state:(item:Item)=>Entity|undefined
 stateById:(id:string)=>Entity|undefined
 allStates:()=>Record<string,Entity>
 itemsInRoom:(room:string)=>Item[]
 pending:(id:string)=>boolean
 invoke:(item:Item,domain:string,service:string,data:Record<string,unknown>,mock?:(e:Entity)=>void)=>void
 callAux:(entityId:string,domain:string,service:string,data:Record<string,unknown>,mock?:(e:Entity)=>void,opts?:{fireAndForget?:boolean})=>void
 openItem:(item:Item)=>void
 nativeMoreInfo:(id:string)=>void
 renderDevice:(item:Item)=>TemplateResult
 dragVal:(id:string,key:string)=>number|undefined
 setDrag:(id:string,key:string,v:number|undefined,opts?:{preview3d?:number;entityIds?:string[]})=>void
 curtainLinked:(room:string)=>boolean
 toggleCurtainLinked:(room:string)=>void
 confirmKey:string
 armConfirm:(key:string)=>void
 cameraBust:number
 bumpCamera:()=>void
 roborockSegments:()=>Record<string,number>
 selectedRooms:()=>string[]
 activeCleanRooms:()=>string[]
 setActiveCleanRooms:(rooms:string[])=>void
 toggleSelectRoom:(room:string)=>void
 clearSelectedRooms:()=>void
 mapZoom:boolean
 toggleMapZoom:()=>void
 showVacTrail:boolean
 toggleVacTrail:()=>void
 refreshVacPath:()=>void
 progOpen:(id:string)=>boolean
 toggleProgOpen:(id:string,force?:boolean)=>void
}

const powerSvg = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v10 M6 5a9 9 0 1 0 12 0"/></svg>`

const hvacNames:Record<string,string> = {
 off:'关闭',cool:'制冷',heat:'制热',dry:'除湿',fan_only:'送风',auto:'自动',heat_cool:'恒温'
}
const hvacIcons:Record<string,GlyphName> = {
 cool:'cool',heat:'sun',dry:'dry',fan_only:'fan',auto:'auto',heat_cool:'auto'
}
const fanNames:Record<string,string> = {
 auto:'自动',low:'低风',medium:'中风',mid:'中风',high:'高风',quiet:'静音',silent:'静音',strong:'强力',turbo:'强力',
 'straight wind':'直吹风','natural wind':'自然风',in:'内循环',out:'外循环',sleep:'睡眠',constant:'恒湿',humidity:'恒湿'
}
const effectNames:Record<string,string> = {
 reading:'阅读',night:'夜灯','night light':'夜灯',warmth:'温馨',tv:'影院',computer:'电脑',
 hospitality:'会客',lighting:'明亮',day:'日光',sleep:'睡眠',leisure:'休闲',
 'eye protection':'护眼',auto:'自动',office:'办公',entertainment:'娱乐',baby:'母婴',
 winter:'暖冬',summer:'清凉',absorbed:'专注',wakeup:'唤醒',dusk:'黄昏',breath:'呼吸'
}

export function fanLabel(v:string){
 const low=v.toLowerCase()
 if(fanNames[low])return fanNames[low]
 const m=/level\s*(\d+)/i.exec(v)
 if(m)return m[1]+'档'
 return v
}
function effectLabel(v:string){
 const low=v.toLowerCase()
 if(effectNames[low])return effectNames[low]
 if(/^\d+$/.test(v))return v==='0'?'默认':'氛围 '+v
 return v
}
function isGuardedPlug(i:Item){
 return i.kind==='switch'&&(i.name.includes('插座')||i.name.includes('无线模式'))
}

// Unified touch-safe slider state so mobile touch release commits reliably without bounce-back,
// while pointercancel (e.g. vertical list scroll takeover) reverts cleanly without sending commands.
interface SliderGesture {
 pointerId:number|null
 dirty:boolean
 committed:boolean
 val:number
}
const sliderGestures=new Map<string,SliderGesture>()

export interface SliderTick {
 value:number
 label:string
}

export function renderSlider(opts:{
 host:DetailHost;id:string;key:string;label:string;min:number;max:number;step:number;
 value:number;unit?:string;format?:(v:number)=>string;
 fill:string;gradient?:string;disabled:boolean;
 ticks?:SliderTick[];
 preview3d?:(v:number)=>{preview3d:number;entityIds:string[]}|undefined;
 stepper?:{decLabel:string;incLabel:string;decDisabled?:boolean;incDisabled?:boolean;onStep:(delta:number)=>void};
 onCommit:(v:number)=>void
}){
 const {host,id,key,label,min,max,step,value,unit='',format,fill,gradient,disabled,ticks,preview3d,stepper,onCommit}=opts
 const gKey=id+':'+key
 const active=host.dragVal(id,key)
 const shown=active??value
 const fmt=(v:number)=>format?format(v):(Number.isInteger(step)?Math.round(v):Math.round(v*10)/10)+unit
 const pct=max>min?Math.max(0,Math.min(100,((shown-min)/(max-min))*100)):0
 const trackStyle=gradient?`--p:${pct}%;--fill:${fill};--track:${gradient}`:`--p:${pct}%;--fill:${fill}`
 const isDragging=active!==undefined&&Math.abs(active-value)>1e-6

 const commitOnce=(v:number)=>{
  const g=sliderGestures.get(gKey)
  if(g?.committed)return
  if(g)g.committed=true
  sliderGestures.delete(gKey)
  host.setDrag(id,key,undefined)
  onCommit(v)
 }

 const onDown=(ev:PointerEvent)=>{
  if(disabled)return
  sliderGestures.set(gKey,{pointerId:ev.pointerId,dirty:false,committed:false,val:shown})
 }
 const onInput=(ev:Event)=>{
  const s=ev.target as HTMLInputElement
  const v=Number(s.value)
  s.style.setProperty('--p',(max>min?Math.max(0,Math.min(100,((v-min)/(max-min))*100)):0)+'%')
  const g=sliderGestures.get(gKey)
  if(g){g.dirty=true;g.val=v;g.committed=false}
  else sliderGestures.set(gKey,{pointerId:null,dirty:true,committed:false,val:v})
  host.setDrag(id,key,v,preview3d?.(v))
 }
 const onUp=(ev:PointerEvent|TouchEvent)=>{
  const g=sliderGestures.get(gKey)
  if(!g)return
  if('pointerId' in ev&&g.pointerId!=null&&ev.pointerId!==g.pointerId)return
  if(g.dirty&&!g.committed){
   commitOnce(g.val)
  }else if(!g.dirty){
   // Defer cleanup slightly in case a tap fires change right after pointerup
   window.setTimeout(()=>{
    const cur=sliderGestures.get(gKey)
    if(cur===g&&!cur.dirty){sliderGestures.delete(gKey);host.setDrag(id,key,undefined)}
   },60)
  }
 }
 const onCancel=()=>{
  sliderGestures.delete(gKey)
  host.setDrag(id,key,undefined)
 }
 const onChange=(ev:Event)=>{
  const v=Number((ev.target as HTMLInputElement).value)
  commitOnce(v)
 }

 return html`<div class="mi-slider-card ${isDragging?'dragging':''}">
  <div class="mi-slider-head">
   <span>${label}</span>
   <strong>${isDragging?html`<em class="mi-drag-from">当前 ${fmt(value)} · </em>目标 ${fmt(shown)}`:fmt(shown)}</strong>
  </div>
  <div class="mi-slider-row">
   ${stepper?html`<button class="mi-step sm" aria-label=${stepper.decLabel} ?disabled=${disabled||stepper.decDisabled||shown<=min}
    @click=${()=>stepper.onStep(-step)}>−</button>`:nothing}
   <input class="mi-range ${gradient?'grad':''}" type="range" aria-label=${label}
    min=${min} max=${max} step=${step} ?disabled=${disabled}
    .value=${live(String(shown))} style=${live(trackStyle)}
    @pointerdown=${onDown}
    @input=${onInput}
    @pointerup=${onUp}
    @touchend=${onUp}
    @pointercancel=${onCancel}
    @change=${onChange}>
   ${stepper?html`<button class="mi-step sm" aria-label=${stepper.incLabel} ?disabled=${disabled||stepper.incDisabled||shown>=max}
    @click=${()=>stepper.onStep(step)}>+</button>`:nothing}
  </div>
  ${ticks?.length?html`<div class="mi-ticks">${ticks.map(tk=>html`<button class="mi-tick ${Math.abs(shown-tk.value)<=step/2?'on':''}"
   type="button" ?disabled=${disabled} @click=${()=>onCommit(tk.value)}>${tk.label}</button>`)}</div>`:nothing}
 </div>`
}

// Direct manipulation state for curtain graphic dragging
interface CurtainDrag {
 pointerId:number
 rect:DOMRect
 startPct:number
 curPct:number
 dirty:boolean
}
const curtainDrags=new Map<string,CurtainDrag>()

function renderLight(i:Item,e:Entity,h:DetailHost){
 const a=e.attributes
 const on=e.state==='on'
 const dis=!known(e)||h.offline||h.pending(i.id)
 const modes=a.supported_color_modes??[]
 const canDim=i.kind==='light'&&(h.demo||modes.some(m=>!['onoff','unknown'].includes(m))||a.brightness!=null)
 const canTemp=i.kind==='light'&&(modes.includes('color_temp')||a.color_temp_kelvin!=null||a.min_color_temp_kelvin!=null)
 const minK=a.min_color_temp_kelvin??2700
 const maxK=a.max_color_temp_kelvin??6500
 const curK=Math.max(minK,Math.min(maxK,a.color_temp_kelvin??(a.color_temp?Math.round(1e6/a.color_temp):Math.round((minK+maxK)/2))))
 const pct=Math.round(brightness(e)*100)
 const presets=canTemp?[
  {name:'明亮',k:Math.min(maxK,5600),b:100},
  {name:'温馨',k:Math.max(minK,Math.min(maxK,3500)),b:72},
  {name:'影院',k:Math.max(minK,3000),b:35},
  {name:'夜灯',k:minK,b:10}
 ]:[]
 const effects=(a.effect_list??[]).filter(x=>x&&x.toLowerCase()!=='none'&&!/^My Mode-/i.test(x)).slice(0,8)
 return html`
  <div class="mi-hero ${on?'mi-on mi-warm':''}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${on?'已开启':'已关闭'}</span>
    <strong>${on?(canDim?pct+'%':'开启'):'关'}</strong>
    <small>${on&&canTemp?curK+'K':h.roomName(i.room)}</small>
   </div>
   <button class="mi-power ${on?'on':''}" aria-label=${friendlyName(i)+(on?'关闭':'开启')} ?disabled=${dis}
    @click=${()=>h.invoke(i,i.kind,on?'turn_off':'turn_on',{entity_id:i.id},s=>{
     s.state=on?'off':'on'
     if(!on&&canDim&&!s.attributes.brightness)s.attributes.brightness=204
    })}>${powerSvg}</button>
  </div>
  ${canDim?renderSlider({
   host:h,id:i.id,key:'bri',label:'亮度',min:1,max:100,step:1,
   value:on?Math.max(1,pct):0,unit:'%',fill:'#e7ad48',disabled:dis,
   ticks:[{value:10,label:'10%'},{value:40,label:'40%'},{value:70,label:'70%'},{value:100,label:'100%'}],
   onCommit:v=>h.invoke(i,'light','turn_on',{entity_id:i.id,brightness_pct:v},s=>{
    s.state='on';s.attributes.brightness=Math.round(v*2.55)
   })
  }):nothing}
  ${canTemp?renderSlider({
   host:h,id:i.id,key:'ct',label:'色温',min:minK,max:maxK,step:50,
   value:curK,unit:'K',fill:'#f0a854',
   gradient:'linear-gradient(to right,#ffb463,#fff3dc 52%,#bcdbff)',disabled:dis,
   ticks:[{value:minK,label:'暖光'},{value:Math.round((minK+maxK)/2),label:'自然'},{value:maxK,label:'冷白'}],
   onCommit:v=>h.invoke(i,'light','turn_on',{entity_id:i.id,color_temp_kelvin:v},s=>{
    s.state='on';s.attributes.color_temp_kelvin=v
   })
  }):nothing}
  ${presets.length?html`<div class="mi-sec">快捷光效</div>
   <div class="mi-grid4">${presets.map(p=>html`<button class="mi-pill ${on&&Math.abs(pct-p.b)<=6&&Math.abs(curK-p.k)<=260?'on':''}" ?disabled=${dis}
    @click=${()=>h.invoke(i,'light','turn_on',{entity_id:i.id,brightness_pct:p.b,color_temp_kelvin:p.k},s=>{
     s.state='on';s.attributes.brightness=Math.round(p.b*2.55);s.attributes.color_temp_kelvin=p.k
    })}>${p.name}</button>`)}</div>`:nothing}
  ${effects.length&&!canTemp?html`<div class="mi-sec">场景模式</div>
   <div class="mi-grid3">${effects.map(ef=>html`<button class="mi-pill ${on&&a.effect===ef?'on':''}" ?disabled=${dis}
    @click=${()=>h.invoke(i,'light','turn_on',{entity_id:i.id,effect:ef},s=>{
     s.state='on';s.attributes.effect=ef
    })}>${effectLabel(ef)}</button>`)}</div>`:nothing}
 `
}

function renderClimate(i:Item,e:Entity,h:DetailHost,acSwitches:Item[]){
 const a=e.attributes
 const on=known(e)&&e.state!=='off'
 const dis=!known(e)||h.offline||h.pending(i.id)
 const minT=a.min_temp??16,maxT=a.max_temp??30,step=a.target_temp_step??1
 const target=typeof a.temperature==='number'?a.temperature:26
 const dragT=h.dragVal(i.id,'temp')
 const shownT=dragT??target
 const curT=typeof a.current_temperature==='number'?a.current_temperature+'°C':'—'
 const curH=typeof a.current_humidity==='number'?' · '+a.current_humidity+'%':''
 // Room sensor temperature/humidity for source distinction
 const roomSensors=h.itemsInRoom(i.room).filter(j=>j.group==='环境'&&['温度','湿度'].includes(j.name))
 const roomTempItem=roomSensors.find(j=>j.name==='温度')
 const roomHumItem=roomSensors.find(j=>j.name==='湿度')
 const roomTempText=roomTempItem&&known(h.state(roomTempItem))?display(roomTempItem,h.state(roomTempItem)):''
 const roomHumText=roomHumItem&&known(h.state(roomHumItem))?display(roomHumItem,h.state(roomHumItem)):''

 const modes=(a.hvac_modes??['cool','heat','dry','fan_only']).filter(m=>m!=='off')
 const fanModes=a.fan_modes??[]
 const swingModes=acSwitches.length?[]:(a.swing_modes??[])
 const defaultOnMode=modes.includes('cool')?'cool':modes[0]??'auto'
 const setTemp=(next:number)=>{
  const clamped=Math.max(minT,Math.min(maxT,Math.round(next*10)/10))
  h.invoke(i,'climate','set_temperature',{entity_id:i.id,temperature:clamped},s=>{
   if(s.state==='off')s.state=defaultOnMode
   s.attributes.temperature=clamped
  })
 }
 const tempTicks:SliderTick[]=[minT,20,24,26,maxT]
  .filter((v,idx,arr)=>v>=minT&&v<=maxT&&arr.indexOf(v)===idx)
  .map(v=>({value:v,label:v+'°'}))

 // Detect numeric fan levels (e.g. level1..level7) for stepped slider vs named low/med/high buttons
 const numericFan=fanModes.filter(fm=>/^level\s*\d+$/i.test(fm))
 const hasAutoFan=fanModes.some(fm=>fm.toLowerCase()==='auto')
 const useFanSlider=numericFan.length>=4
 const curFanIdx=a.fan_mode?numericFan.indexOf(a.fan_mode):-1
 const isAutoFan=a.fan_mode?.toLowerCase()==='auto'

 return html`
  <div class="mi-hero mi-ac-hero ${on?(e.state==='heat'?'mi-on mi-warm':'mi-on mi-cool'):''}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${hvacNames[e.state]??e.state} · 设定温度</span>
    <strong>${shownT}<span>℃</span></strong>
    <small>空调回风 ${curT}${curH}</small>
    ${roomTempText?html`<small>房间传感器 ${roomTempText}${roomHumText?' · '+roomHumText:''}</small>`:nothing}
   </div>
   <button class="mi-power ${on?'on':''}" aria-label=${on?'关闭空调':'开启空调'} ?disabled=${dis}
    @click=${()=>h.invoke(i,'climate','set_hvac_mode',{entity_id:i.id,hvac_mode:on?'off':defaultOnMode},s=>{
     s.state=on?'off':defaultOnMode
    })}>${powerSvg}</button>
  </div>
  ${renderSlider({
   host:h,id:i.id,key:'temp',label:'目标温度',min:minT,max:maxT,step,
   value:target,unit:'℃',fill:e.state==='heat'?'#e69347':'#3d9986',disabled:dis,
   ticks:tempTicks,
   stepper:{decLabel:'降温',incLabel:'升温',onStep:d=>setTemp(target+d)},
   onCommit:v=>setTemp(v)
  })}
  ${modes.length?html`<div class="mi-sec">运行模式</div>
   <div class="mi-grid4">${modes.map(m=>html`<button class="mi-tile ${e.state===m?'on':''}" aria-pressed=${e.state===m} ?disabled=${dis}
    @click=${()=>h.invoke(i,'climate','set_hvac_mode',{entity_id:i.id,hvac_mode:m},s=>{s.state=m})}>
    ${glyph(hvacIcons[m]??'auto')}
    <span>${hvacNames[m]??m}</span></button>`)}</div>`:nothing}
  ${fanModes.length?(useFanSlider?html`
   <div class="mi-sec-row">
    <div class="mi-sec">风速档位</div>
    ${hasAutoFan?html`<button class="mi-mini-pill ${on&&isAutoFan?'on':''}" aria-pressed=${on&&isAutoFan} ?disabled=${dis}
     @click=${()=>h.invoke(i,'climate','set_fan_mode',{entity_id:i.id,fan_mode:'auto'},s=>{s.attributes.fan_mode='auto'})}>自动风速</button>`:nothing}
   </div>
   ${renderSlider({
    host:h,id:i.id,key:'fanlvl',label:isAutoFan?'当前自动（拖动切换手动档）':'手动风档',
    min:0,max:numericFan.length-1,step:1,
    value:curFanIdx>=0?curFanIdx:0,
    format:idx=>isAutoFan&&h.dragVal(i.id,'fanlvl')===undefined?'自动':fanLabel(numericFan[Math.round(idx)]??numericFan[0]),
    fill:'#3d9986',disabled:dis,
    ticks:numericFan.map((fm,idx)=>({value:idx,label:fanLabel(fm).replace('档','')})),
    onCommit:idx=>{
     const fm=numericFan[Math.round(idx)]
     if(fm)h.invoke(i,'climate','set_fan_mode',{entity_id:i.id,fan_mode:fm},s=>{s.attributes.fan_mode=fm})
    }
   })}
  `:html`<div class="mi-sec">风速</div>
   <div class="mi-grid4">${fanModes.map(fm=>html`<button class="mi-pill ${on&&a.fan_mode===fm?'on':''}" aria-pressed=${on&&a.fan_mode===fm} ?disabled=${dis}
    @click=${()=>h.invoke(i,'climate','set_fan_mode',{entity_id:i.id,fan_mode:fm},s=>{s.attributes.fan_mode=fm})}>${fanLabel(fm)}</button>`)}</div>`):nothing}
  ${swingModes.length?html`<div class="mi-sec">扫风</div>
   <div class="mi-grid3">${swingModes.map(sm=>html`<button class="mi-pill ${on&&a.swing_mode===sm?'on':''}" ?disabled=${dis}
    @click=${()=>h.invoke(i,'climate','set_swing_mode',{entity_id:i.id,swing_mode:sm},s=>{s.attributes.swing_mode=sm})}>${sm==='off'?'关闭':sm==='on'?'开启':sm}</button>`)}</div>`:nothing}
  ${acSwitches.length?html`<div class="mi-sec">功能开关</div>
   <div class="mi-grid3">${acSwitches.map(sw=>{
    const se=h.state(sw),son=se?.state==='on',sdis=!known(se)||h.offline||h.pending(sw.id)
    return html`<button class="mi-pill ${son?'on':''}" aria-pressed=${son} ?disabled=${sdis}
     @click=${()=>h.invoke(sw,sw.kind,son?'turn_off':'turn_on',{entity_id:sw.id},s=>{s.state=son?'off':'on'})}>${sw.name}</button>`
   })}</div>`:nothing}
 `
}

function renderCover(i:Item,e:Entity,h:DetailHost){
 const dis=!known(e)||h.offline||h.pending(i.id)
 const pos=position(e)
 const hasPos=pos!=null
 const pct=hasPos?Math.round(pos*100):0
 const drag=h.dragVal(i.id,'pos')
 const shown=drag??pct
 const isDragging=drag!==undefined
 const isAirer=!i.track
 if(isAirer){
  return html`
   <div class="mi-hero ${e.state==='open'?'mi-on':''}">
    <div class="mi-hero-meta">
     <span class="mi-badge">${display(i,e)}</span>
     <strong>${hasPos?shown+'%':'位置未知'}</strong>
     <small>晾衣机升降控制</small>
    </div>
   </div>
   <div class="mi-grid3 mi-actions">
    <button class="mi-tile" ?disabled=${dis} @click=${()=>h.invoke(i,'cover','open_cover',{entity_id:i.id},s=>{s.state='open';s.attributes.current_position=100})}>
     ${glyph('arrow-up')}<span>上升</span></button>
    <button class="mi-tile" ?disabled=${dis} @click=${()=>h.invoke(i,'cover','stop_cover',{entity_id:i.id})}>
     ${glyph('pause')}<span>暂停</span></button>
    <button class="mi-tile" ?disabled=${dis} @click=${()=>h.invoke(i,'cover','close_cover',{entity_id:i.id},s=>{s.state='closed';s.attributes.current_position=0})}>
     ${glyph('arrow-down')}<span>下降</span></button>
   </div>
  `
 }
 const isSingle=i.single==='left'
 const panelW=isSingle?Math.max(8,100*(1-shown/100)):Math.max(6,50*(1-shown/100))
 const pair=h.itemsInRoom(i.room).filter(j=>j.track)
 const hasPair=pair.length>1
 const linked=hasPair&&h.curtainLinked(i.room)
 const previewIds=linked?pair.map(c=>c.id):[i.id]

 const setPos=(target:Item,v:number)=>h.callAux(target.id,'cover','set_cover_position',{entity_id:target.id,position:v},s=>{
  s.attributes.current_position=v;s.state=v>0?'open':'closed'
 })
 const commitPos=(v:number)=>{
  if(linked){for(const c of pair)setPos(c,v)}
  else setPos(i,v)
 }
 const headState=!hasPos&&!isDragging?'位置未知'
  :shown===0?'全关 · 全遮光'
  :shown===100?(isSingle?'全开 · 收至最左':'全开')
  :isSingle&&Math.abs(shown-20)<=4?'留过道'
  :'当前开度'

 const calcCurtainPct=(clientX:number,rect:DOMRect)=>{
  if(rect.width<=0)return shown
  if(isSingle){
   const frac=Math.max(0,Math.min(1,(clientX-rect.left)/rect.width))
   return Math.round((1-frac)*100)
  }
  const distFromCenter=Math.abs(clientX-(rect.left+rect.width/2))/(rect.width/2)
  return Math.round(Math.max(0,Math.min(1,distFromCenter))*100)
 }

 const onWindowDown=(ev:PointerEvent)=>{
  if(dis||!ev.isPrimary)return
  const el=ev.currentTarget as HTMLElement
  el.setPointerCapture(ev.pointerId)
  const rect=el.getBoundingClientRect()
  const nextPct=calcCurtainPct(ev.clientX,rect)
  curtainDrags.set(i.id,{pointerId:ev.pointerId,rect,startPct:shown,curPct:nextPct,dirty:true})
  h.setDrag(i.id,'pos',nextPct,{preview3d:nextPct/100,entityIds:previewIds})
 }
 const onWindowMove=(ev:PointerEvent)=>{
  const d=curtainDrags.get(i.id)
  if(!d||d.pointerId!==ev.pointerId)return
  const nextPct=calcCurtainPct(ev.clientX,d.rect)
  d.curPct=nextPct;d.dirty=true
  h.setDrag(i.id,'pos',nextPct,{preview3d:nextPct/100,entityIds:previewIds})
 }
 const onWindowUp=(ev:PointerEvent)=>{
  const d=curtainDrags.get(i.id)
  if(!d||d.pointerId!==ev.pointerId)return
  curtainDrags.delete(i.id)
  const finalPct=d.curPct
  h.setDrag(i.id,'pos',undefined)
  if(d.dirty)commitPos(finalPct)
 }
 const onWindowCancel=(ev:PointerEvent)=>{
  const d=curtainDrags.get(i.id)
  if(!d||d.pointerId!==ev.pointerId)return
  curtainDrags.delete(i.id)
  h.setDrag(i.id,'pos',undefined)
 }
 const onWindowKey=(ev:KeyboardEvent)=>{
  if(dis)return
  const step=ev.key==='ArrowLeft'||ev.key==='ArrowDown'?-5:ev.key==='ArrowRight'||ev.key==='ArrowUp'?5:0
  if(!step)return
  ev.preventDefault()
  const delta=isSingle?-step:step
  commitPos(Math.max(0,Math.min(100,shown+delta)))
 }

 return html`
  <div class="mi-curtain-card ${isDragging?'dragging':''}">
   <div class="mi-curtain-head">
    <span>${headState}</span>
    <strong>${isDragging?html`<em class="mi-drag-from">当前 ${hasPos?pct+'%':'—'} · </em>目标 ${shown}%`:hasPos?`开度 ${shown}%`:'未知'}</strong>
   </div>
   <div class="mi-window interactive ${i.sheer?'sheer':''} ${isSingle?'single':''} ${isDragging?'dragging':''} ${dis?'disabled':''}"
    role="slider" tabindex=${dis?-1:0} aria-label=${friendlyName(i)+'拖动调节开度'}
    aria-valuemin="0" aria-valuemax="100" aria-valuenow=${shown}
    aria-valuetext=${`开度 ${shown}%`}
    @pointerdown=${onWindowDown}
    @pointermove=${onWindowMove}
    @pointerup=${onWindowUp}
    @pointercancel=${onWindowCancel}
    @keydown=${onWindowKey}>
    ${isSingle?html`
     <div class="mi-drape left" style=${'width:'+panelW+'%'}>
      <span class="mi-drape-handle right-edge" aria-hidden="true"><i></i></span>
     </div>
     <div class="mi-aisle-mark"><span>留过道 20%</span></div>
    `:html`
     <div class="mi-drape left" style=${'width:'+panelW+'%'}>
      <span class="mi-drape-handle right-edge" aria-hidden="true"><i></i></span>
     </div>
     <div class="mi-drape right" style=${'width:'+panelW+'%'}>
      <span class="mi-drape-handle left-edge" aria-hidden="true"><i></i></span>
     </div>
    `}
   </div>
   <div class="mi-drag-hint">
    <span>${isSingle?'← 左拖打开 · 右拖拉合 →':'← 向外拖开 · 向中拖合 →'}</span>
    ${hasPair?html`<button class="mi-mini-pill ${linked?'on':''}" type="button" aria-pressed=${linked}
     @click=${()=>h.toggleCurtainLinked(i.room)}>${linked?'布纱联动 · 开':'独立控制'}</button>`:nothing}
   </div>
  </div>
  ${renderSlider({
   host:h,id:i.id,key:'pos',label:'精细开度（100% 全开）',min:0,max:100,step:1,
   value:pct,unit:'%',fill:'#59967f',disabled:dis,
   preview3d:v=>({preview3d:v/100,entityIds:previewIds}),
   ticks:isSingle
    ?[{value:20,label:'留过道 20%'},{value:50,label:'半开 50%'}]
    :[{value:35,label:'35%'},{value:65,label:'65%'}],
   onCommit:v=>commitPos(v)
  })}
  <div class="mi-grid3 mi-actions">
   <button class="mi-tile ${hasPos&&shown===100?'on':''}" ?disabled=${dis}
    @click=${()=>{if(linked){commitPos(100)}else h.invoke(i,'cover','open_cover',{entity_id:i.id},s=>{s.attributes.current_position=100;s.state='open'})}}>
    ${glyph('curtains')}<span>全开</span></button>
   <button class="mi-tile" ?disabled=${dis}
    @click=${()=>{if(linked){for(const c of pair)h.callAux(c.id,'cover','stop_cover',{entity_id:c.id})}else h.invoke(i,'cover','stop_cover',{entity_id:i.id})}}>
    ${glyph('pause')}<span>暂停</span></button>
   <button class="mi-tile ${hasPos&&shown===0?'on':''}" ?disabled=${dis}
    @click=${()=>{if(linked){commitPos(0)}else h.invoke(i,'cover','close_cover',{entity_id:i.id},s=>{s.attributes.current_position=0;s.state='closed'})}}>
    ${glyph('curtains-closed')}<span>全关</span></button>
  </div>
 `
}

function renderFan(i:Item,e:Entity,h:DetailHost){
 const a=e.attributes
 const on=e.state==='on'
 const dis=!known(e)||h.offline||h.pending(i.id)
 const step=a.percentage_step??1
 const pct=typeof a.percentage==='number'?a.percentage:0
 const presets=a.preset_modes??[]
 return html`
  <div class="mi-hero ${on?'mi-on mi-cool':''}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${on?'运行中':'已关闭'}</span>
    <strong>${on?(pct?pct+'%':'开启'):'关'}</strong>
    <small>${a.preset_mode?fanLabel(a.preset_mode):h.roomName(i.room)}</small>
   </div>
   <button class="mi-power ${on?'on':''}" aria-label=${friendlyName(i)+(on?'关闭':'开启')} ?disabled=${dis}
    @click=${()=>h.invoke(i,'fan',on?'turn_off':'turn_on',{entity_id:i.id},s=>{
     s.state=on?'off':'on'
     if(!on&&!s.attributes.percentage)s.attributes.percentage=Math.max(25,step)
    })}>${powerSvg}</button>
  </div>
  ${renderSlider({
   host:h,id:i.id,key:'fan',label:'风速',min:0,max:100,step,
   value:on?pct:0,unit:'%',fill:'#3d9986',disabled:dis,
   ticks:[{value:0,label:'关'},{value:25,label:'25%'},{value:50,label:'50%'},{value:75,label:'75%'},{value:100,label:'100%'}],
   onCommit:v=>h.invoke(i,'fan','set_percentage',{entity_id:i.id,percentage:v},s=>{
    s.attributes.percentage=v;s.state=v>0?'on':'off'
   })
  })}
  ${presets.length?html`<div class="mi-sec">模式</div>
   <div class="mi-grid3">${presets.map(pm=>html`<button class="mi-pill ${on&&a.preset_mode===pm?'on':''}" aria-pressed=${on&&a.preset_mode===pm} ?disabled=${dis}
    @click=${()=>h.invoke(i,'fan','set_preset_mode',{entity_id:i.id,preset_mode:pm},s=>{
     s.state='on';s.attributes.preset_mode=pm
    })}>${fanLabel(pm)}</button>`)}</div>`:nothing}
  ${typeof a.oscillating==='boolean'?html`<div class="mi-sec">摇头</div>
   <div class="mi-grid2"><button class="mi-pill ${a.oscillating?'on':''}" aria-pressed=${a.oscillating} ?disabled=${dis}
    @click=${()=>h.invoke(i,'fan','oscillate',{entity_id:i.id,oscillating:!a.oscillating},s=>{
     s.attributes.oscillating=!a.oscillating
    })}>${a.oscillating?'摇头已开':'开启摇头'}</button></div>`:nothing}
 `
}

function renderHumidifier(i:Item,e:Entity,h:DetailHost){
 const a=e.attributes
 const on=e.state==='on'
 const dis=!known(e)||h.offline||h.pending(i.id)
 const minH=a.min_humidity??30,maxH=a.max_humidity??80
 const target=typeof a.humidity==='number'?a.humidity:55
 const cur=typeof a.current_humidity==='number'?a.current_humidity+'%':'—'
 const modes=(a.available_modes??[]).filter(m=>m.toLowerCase()!=='off')
 return html`
  <div class="mi-hero ${on?'mi-on mi-cool':''}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${on?'加湿中':'已关闭'}</span>
    <strong>${target}%</strong>
    <small>当前湿度 ${cur}</small>
   </div>
   <button class="mi-power ${on?'on':''}" aria-label=${on?'关闭加湿器':'开启加湿器'} ?disabled=${dis}
    @click=${()=>h.invoke(i,'humidifier',on?'turn_off':'turn_on',{entity_id:i.id},s=>{s.state=on?'off':'on'})}>${powerSvg}</button>
  </div>
  ${renderSlider({
   host:h,id:i.id,key:'hum',label:'目标湿度',min:minH,max:maxH,step:1,
   value:target,unit:'%',fill:'#4b8ec7',disabled:dis,
   ticks:[{value:minH,label:minH+'%'},{value:Math.round((minH+maxH)/2),label:Math.round((minH+maxH)/2)+'%'},{value:maxH,label:maxH+'%'}],
   onCommit:v=>h.invoke(i,'humidifier','set_humidity',{entity_id:i.id,humidity:v},s=>{s.attributes.humidity=v})
  })}
  ${modes.length?html`<div class="mi-sec">加湿模式</div>
   <div class="mi-grid3">${modes.map(m=>html`<button class="mi-pill ${on&&a.mode===m?'on':''}" aria-pressed=${on&&a.mode===m} ?disabled=${dis}
    @click=${()=>h.invoke(i,'humidifier','set_mode',{entity_id:i.id,mode:m},s=>{s.state='on';s.attributes.mode=m})}>${fanLabel(m)}</button>`)}</div>`:nothing}
 `
}

function renderSwitch(i:Item,e:Entity,h:DetailHost,siblings:Item[]){
 const on=e.state==='on'
 const dis=!known(e)||h.offline||h.pending(i.id)
 const guarded=isGuardedPlug(i)&&on
 const armed=h.confirmKey===i.id
 const toggle=()=>{
  if(guarded&&!armed){h.armConfirm(i.id);return}
  h.invoke(i,'switch',on?'turn_off':'turn_on',{entity_id:i.id},s=>{s.state=on?'off':'on'})
 }
 return html`
  <div class="mi-hero ${on?'mi-on':''}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${on?'已开启':'已关闭'}</span>
    <strong>${on?'开':'关'}</strong>
    <small>${guarded?(armed?'再次点击右侧电源键确认断电':'防误触保护 · 断电需确认两次'):i.group}</small>
   </div>
   <button class="mi-power ${on?'on':''} ${armed?'warn':''}" aria-label=${friendlyName(i)+(on?'关闭':'开启')} ?disabled=${dis}
    @click=${toggle}>${powerSvg}</button>
  </div>
  ${siblings.length>1?html`<div class="mi-sec">${i.group} · 面板按键</div>
   <div class="mi-grid3">${siblings.map(k=>{
    const ke=h.state(k),kon=ke?.state==='on',kdis=!known(ke)||h.offline||h.pending(k.id)
    return html`<button class="mi-tile ${kon?'on':''}" aria-pressed=${kon} ?disabled=${kdis}
     @click=${()=>h.invoke(k,k.kind,kon?'turn_off':'turn_on',{entity_id:k.id},s=>{s.state=kon?'off':'on'})}>
     <span>${k.name}</span><small>${kon?'已开':'已关'}</small></button>`
   })}</div>`:nothing}
 `
}

function renderWaterHeater(i:Item,e:Entity,h:DetailHost){
 const a=e.attributes
 const cur=typeof a.current_temperature==='number'&&a.current_temperature>0?a.current_temperature+'℃':'—'
 const targetNum=typeof a.temperature==='number'&&a.temperature>0?a.temperature:undefined
 const target=targetNum!=null?targetNum+'℃':'—'
 const dis=!known(e)||h.offline||h.pending(i.id)
 const ops=a.operation_list??[]
 const canSetTemp=!!((a.supported_features??0)&1)&&typeof a.min_temp==='number'&&typeof a.max_temp==='number'
 const modeLabel=(op:string)=>({0:'常温',1:'泡奶',2:'泡茶',3:'沸水'}[op]??op)
 return html`
  <div class="mi-hero mi-on mi-cool">
   <div class="mi-hero-meta">
    <span class="mi-badge">实时水温</span>
    <strong>${cur}</strong>
    <small>设定出水温度 ${target}</small>
   </div>
  </div>
  ${canSetTemp&&targetNum!=null?renderSlider({
   host:h,id:i.id,key:'wtemp',label:'自定义出水温度',
   min:a.min_temp!,max:a.max_temp!,step:1,value:targetNum,unit:'℃',fill:'#3d9986',disabled:dis,
   ticks:[{value:a.min_temp!,label:a.min_temp!+'°'},{value:Math.round((a.min_temp!+a.max_temp!)/2),label:Math.round((a.min_temp!+a.max_temp!)/2)+'°'},{value:a.max_temp!,label:a.max_temp!+'°'}],
   onCommit:v=>h.invoke(i,'water_heater','set_temperature',{entity_id:i.id,temperature:v},s=>{s.attributes.temperature=v})
  }):nothing}
  ${ops.length?html`<div class="mi-sec">出水模式</div>
   <div class="mi-grid4">${ops.map(op=>html`<button class="mi-pill ${a.operation_mode===op?'on':''}" aria-pressed=${a.operation_mode===op} ?disabled=${dis}
    @click=${()=>h.invoke(i,'water_heater','set_operation_mode',{entity_id:i.id,operation_mode:op},s=>{s.attributes.operation_mode=op})}>${modeLabel(op)}</button>`)}</div>`:nothing}
 `
}

function renderMedia(i:Item,e:Entity,h:DetailHost){
 const a=e.attributes
 const isTv=i.name.includes('电视')
 const pEnt=i.aux?.power?h.stateById(i.aux.power):undefined
 const watts=pEnt&&known(pEnt)?Number(pEnt.state):NaN
 const tvOn=Number.isFinite(watts)&&watts>18
 const dis=(!isTv&&!known(e))||h.offline||h.pending(i.id)
 const playing=e.state==='playing'
 const vol=typeof a.volume_level==='number'?Math.round(a.volume_level*100):50
 const muted=!!a.is_volume_muted
 if(isTv){
  return html`
   <div class="mi-hero ${tvOn?'mi-on mi-cool':''}">
    <div class="mi-hero-meta">
     <span class="mi-badge">${Number.isFinite(watts)?(tvOn?'电视运行中':'电视待机中'):'红外控制'}</span>
     <strong>${Number.isFinite(watts)?(tvOn?'已开机':'待机'):'电视'}</strong>
     <small>${Number.isFinite(watts)?`插座功率 ${watts.toFixed(1)}W · 红外发射`:'通过已配对音箱红外控制'}</small>
    </div>
    <button class="mi-power ${tvOn?'on':''}" aria-label="红外开关电视" ?disabled=${dis}
     @click=${()=>h.invoke(i,'media_player','toggle',{entity_id:i.id},s=>{
      if(pEnt)pEnt.state=tvOn?'1.0':'85.0'
      s.state=tvOn?'off':'on'
     })}>${powerSvg}</button>
   </div>
   <div class="mi-sec">红外遥控</div>
   <div class="mi-grid3 mi-actions">
    <button class="mi-tile" ?disabled=${dis} @click=${()=>h.callAux(i.id,'media_player','volume_down',{entity_id:i.id},undefined,{fireAndForget:true})}>
     ${glyph('volume-minus')}<span>音量 −</span></button>
    <button class="mi-tile" ?disabled=${dis} @click=${()=>h.callAux(i.id,'media_player','volume_mute',{entity_id:i.id,is_volume_muted:!muted},undefined,{fireAndForget:true})}>
     ${glyph('volume-off')}<span>静音</span></button>
    <button class="mi-tile" ?disabled=${dis} @click=${()=>h.callAux(i.id,'media_player','volume_up',{entity_id:i.id},undefined,{fireAndForget:true})}>
     ${glyph('volume-plus')}<span>音量 +</span></button>
   </div>
  `
 }
 return html`
  <div class="mi-hero ${playing?'mi-on':''}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${display(i,e)}</span>
    <strong>音量 ${vol}%</strong>
    <small>${a.media_title??(muted?'已静音':h.roomName(i.room))}</small>
   </div>
  </div>
  <div class="mi-grid3 mi-actions">
   <button class="mi-tile" ?disabled=${dis} @click=${()=>h.callAux(i.id,'media_player','media_previous_track',{entity_id:i.id},undefined,{fireAndForget:true})}>
    ${glyph('skip-previous')}<span>上一曲</span></button>
   <button class="mi-tile ${playing?'on':''}" ?disabled=${dis} @click=${()=>h.invoke(i,'media_player','media_play_pause',{entity_id:i.id},s=>{s.state=playing?'paused':'playing'})}>
    ${glyph(playing?'pause':'play')}<span>${playing?'暂停':'播放'}</span></button>
   <button class="mi-tile" ?disabled=${dis} @click=${()=>h.callAux(i.id,'media_player','media_next_track',{entity_id:i.id},undefined,{fireAndForget:true})}>
    ${glyph('skip-next')}<span>下一曲</span></button>
  </div>
  ${typeof a.volume_level==='number'?renderSlider({
   host:h,id:i.id,key:'vol',label:'音量',min:0,max:100,step:2,
   value:vol,unit:'%',fill:'#3d9986',disabled:dis,
   ticks:[{value:0,label:'0%'},{value:30,label:'30%'},{value:60,label:'60%'},{value:100,label:'100%'}],
   onCommit:v=>h.invoke(i,'media_player','volume_set',{entity_id:i.id,volume_level:v/100},s=>{s.attributes.volume_level=v/100})
  }):nothing}
  ${typeof a.is_volume_muted==='boolean'?html`<div class="mi-grid2">
   <button class="mi-pill ${muted?'on':''}" aria-pressed=${muted} ?disabled=${dis}
    @click=${()=>h.invoke(i,'media_player','volume_mute',{entity_id:i.id,is_volume_muted:!muted},s=>{s.attributes.is_volume_muted=!muted})}>
    ${muted?'取消静音':'静音'}</button></div>`:nothing}
 `
}

function renderCamera(i:Item,e:Entity,h:DetailHost){
 const pic=e.attributes.entity_picture
 const src=pic?pic+(pic.includes('?')?'&':'?')+'_t='+h.cameraBust:''
 return html`
  <div class="mi-cam-card">
   ${src&&!h.demo?html`<img class="mi-cam-img" src=${src} alt=${friendlyName(i)} loading="lazy">`:html`<div class="mi-cam-empty">${known(e)?'摄像机预览':'设备离线'}</div>`}
   <div class="mi-grid2 mi-cam-bar">
    <button class="mi-pill" ?disabled=${!known(e)||h.demo} @click=${()=>h.bumpCamera()}>刷新画面</button>
    <button class="mi-pill on" ?disabled=${h.demo} @click=${()=>h.nativeMoreInfo(i.id)}>实况画面 ↗</button>
   </div>
  </div>
 `
}

function renderSensor(i:Item,e:Entity,h:DetailHost){
 const alert=i.kind==='binary_sensor'&&e.state==='on'
 return html`
  <div class="mi-hero ${alert?'mi-alert':known(e)?'mi-on':''}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${i.group}</span>
    <strong>${display(i,e)}</strong>
    <small>${h.roomName(i.room)} · 实时状态</small>
   </div>
  </div>
 `
}

export function renderDetailPanel(i:Item,h:DetailHost){
 const e=h.state(i)
 const roomItems=h.itemsInRoom(i.room)
 const acSwitches=i.kind==='climate'?roomItems.filter(j=>j.ac):[]
 const isBathHeater=i.appliance==='bath_heater'
 const bathItems=isBathHeater?roomItems.filter(j=>j.group===i.group):[]
 const isPanelKey=/^[一二三四左中右]键$/.test(i.name)
 const panelKeys=isPanelKey?roomItems.filter(j=>j.group===i.group&&/^[一二三四左中右]键$/.test(j.name)):[]
 const related=roomItems.filter(j=>j!==i&&(
  (i.ac&&j.kind==='climate')||
  (i.room==='dining'&&((i.name==='吊扇'&&j.name==='风扇灯')||(i.name==='风扇灯'&&j.name==='吊扇')))||
  (i.aux?.light===j.id||j.aux?.light===i.id)
 ))

 let body:TemplateResult
 if(i.appliance==='vacuum'&&i.aux){
  body=renderVacuum(i,h)
 } else if(i.appliance==='washer'&&i.aux){
  body=renderWasher(i,h)
 } else if(i.appliance==='fridge'&&i.aux){
  body=renderFridge(i,h)
 } else if(i.appliance==='dishwasher'&&i.aux){
  body=renderDishwasher(i,h)
 } else if(i.appliance==='airer'&&i.aux){
  body=renderAirer(i,h)
 } else if(i.appliance==='tv'&&i.aux){
  body=renderTv(i,h)
 } else if(i.appliance==='bath_heater'&&i.aux){
  body=renderBathHeater(i,h)
 } else if(!e||!known(e)){
  body=html`<div class="mi-hero"><div class="mi-hero-meta"><span class="mi-badge">${display(i,e)}</span><strong>暂不可用</strong><small>设备离线或尚未上报状态</small></div></div>`
 } else if(i.lamp){
  body=renderLight(i,e,h)
 } else if(i.kind==='climate'){
  body=renderClimate(i,e,h,acSwitches)
 } else if(i.kind==='cover'){
  body=renderCover(i,e,h)
 } else if(i.kind==='fan'){
  body=renderFan(i,e,h)
 } else if(i.kind==='humidifier'){
  body=renderHumidifier(i,e,h)
 } else if(i.kind==='switch'){
  body=renderSwitch(i,e,h,isBathHeater?bathItems:panelKeys)
 } else if(i.kind==='water_heater'){
  body=renderWaterHeater(i,e,h)
 } else if(i.kind==='media_player'){
  body=renderMedia(i,e,h)
 } else if(i.kind==='camera'){
  body=renderCamera(i,e,h)
 } else {
  body=renderSensor(i,e,h)
 }

 const label=friendlyName(i)
 return html`<section class="equipment mi-panel">
  <div class="mi-title"><h3 tabindex="-1">${label}</h3><p>${h.roomName(i.room)}${label!==i.name?` · ${i.name}`:''}</p></div>
  ${body}
  ${isBathHeater&&i.lamp&&bathItems.length>1?html`<div class="mi-sec">浴霸联动</div>
   <div class="mi-grid3">${bathItems.map(b=>{
    const be=h.state(b),bon=be?.state==='on',bdis=!known(be)||h.offline||h.pending(b.id)
    return html`<button class="mi-tile ${bon?'on':''}" ?disabled=${bdis}
     @click=${()=>h.invoke(b,b.kind,bon?'turn_off':'turn_on',{entity_id:b.id},s=>{s.state=bon?'off':'on'})}>
     <span>${b.name}</span><small>${bon?'已开':'已关'}</small></button>`
   })}</div>`:nothing}
  ${related.length?html`<div class="mi-sec">关联设备</div>${related.map(j=>h.renderDevice(j))}`:nothing}
  ${!h.demo&&i.kind!=='camera'?html`<button class="mi-native-link" @click=${()=>h.nativeMoreInfo(i.id)}>更多参数（HA 原生） ↗</button>`:nothing}
 </section>`
}
