import {glyph} from './controls'
import {html,nothing,type TemplateResult} from 'lit'
import {
 applianceAlertInfo,bathHeaterModes,brightness,dishwasherActive,dishwasherRemainingMinutes,known,position,roborockRoomLabel,washerActive,washerRemainingMinutes,
 type Entity,type Item
} from './model'
import {renderSlider,type DetailHost} from './detail'

const powerSvg = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v10 M6 5a9 9 0 1 0 12 0"/></svg>`

const fanSpeedLabels:Record<string,string>={
 quiet:'安静',balanced:'标准',turbo:'强力',max:'MAX',max_plus:'MAX+',custom:'AI省心',off:'关'
}
const mopIntensityLabels:Record<string,string>={
 off:'仅扫地',mild:'小水量',moderate:'中水量',intense:'大水量',custom:'AI省心'
}
const mopModeLabels:Record<string,string>={
 standard:'日常',deep:'精细',deep_plus:'深度+',custom:'AI省心'
}
const emptyModeLabels:Record<string,string>={
 smart:'智能',light:'轻度',balanced:'均衡',max:'强力'
}
const vacuumStatusLabels:Record<string,string>={
 charging:'充电完成',charging_problem:'充电异常',cleaning:'正在清扫',segment_cleaning:'选区清扫',
 zoned_cleaning:'划区清扫',returning_home:'正在回充',docking:'回充中',paused:'已暂停',
 idle:'待机',washing_the_mop:'清洗拖布',emptying_the_bin:'正在集尘',going_to_wash_the_mop:'前往洗拖布'
}

const roomOrder=['living','dining','kitchen','entry','hall','balcony','master','kids','parents','study','master-bath','guest-bath']

interface WasherProgDef {
 label:string; dur:string; icon:string; color:string; featured?:boolean; match:string[]
}
const washerPrograms:WasherProgDef[]=[
 {label:'智慧洗',dur:'AUTO',icon:'ai',color:'#2d7fd3',featured:true,match:['本地智慧洗','智慧洗','智能云洗']},
 {label:'速洗',dur:'快洗',icon:'bolt',color:'#259c72',featured:true,match:['速洗/快速洗','快洗29','快洗39']},
 {label:'单烘干',dur:'烘干',icon:'sun',color:'#d97c29',featured:true,match:['单烘干','定时烘干']},
 {label:'单脱水',dur:'脱水',icon:'spin',color:'#5b6ee1',featured:true,match:['单脱水']},
 {label:'智慧洗烘',dur:'洗+烘',icon:'sparkle',color:'#3085c3',match:['智慧洗烘','快洗快烘']},
 {label:'混合',dur:'日常',icon:'shirt',color:'#3b8b88',match:['混合']},
 {label:'棉麻',dur:'棉织',icon:'leaf',color:'#42945f',match:['棉麻']},
 {label:'羽绒',dur:'蓬松',icon:'feather',color:'#6b7999',match:['羽绒']},
 {label:'大件洗',dur:'床品',icon:'bed',color:'#8065b8',match:['大物/大件洗','床单/被罩']},
 {label:'摇篮柔洗',dur:'柔洗',icon:'wind',color:'#c26797',match:['摇篮柔洗','轻柔/丝绸']},
 {label:'空气洗',dur:'去味',icon:'oxygen',color:'#2f9fb0',match:['空气洗','超级空气洗']},
 {label:'筒自洁',dur:'高温洁筒',icon:'shield',color:'#4e8474',match:['筒自洁']},
]

interface DishProgDef {
 opt:string; label:string; dur:string; icon:string; color:string; group:'local'|'cloud'; featured?:boolean
}
const dishwasherPrograms:DishProgDef[]=[
 {opt:'智能',label:'智能',dur:'92分',icon:'ai',color:'#2d7fd3',group:'local',featured:true},
 {opt:'日常',label:'日常',dur:'115分',icon:'plate',color:'#3d7ea6',group:'local',featured:true},
 {opt:'强力',label:'强力',dur:'169分',icon:'vortex',color:'#2868c7',group:'local',featured:true},
 {opt:'节能',label:'节能',dur:'326分',icon:'leaf',color:'#399964',group:'local'},
 {opt:'单消毒',label:'单消毒',dur:'20分',icon:'shield',color:'#2c8f83',group:'local'},
 {opt:'超快',label:'超快',dur:'25分',icon:'bolt',color:'#249b76',group:'cloud',featured:true},
 {opt:'鲜氧预存',label:'鲜氧预存',dur:'1天',icon:'oxygen',color:'#1c9ca8',group:'cloud',featured:true},
 {opt:'温碟',label:'暖碟',dur:'30分',icon:'warm',color:'#d97b2b',group:'cloud'},
 {opt:'轻油',label:'轻油',dur:'59分',icon:'cup',color:'#a87446',group:'cloud'},
 {opt:'夜洗',label:'夜洗',dur:'199分',icon:'moon',color:'#6168bd',group:'cloud'},
 {opt:'玻璃',label:'玻璃',dur:'87分',icon:'glass',color:'#3b96c4',group:'cloud'},
 {opt:'微蒸汽',label:'微蒸汽',dur:'144分',icon:'steam',color:'#c27948',group:'cloud'},
 {opt:'火锅洗',label:'火锅洗',dur:'142分',icon:'flame',color:'#cf5640',group:'cloud'},
 {opt:'自清洁',label:'自清洁',dur:'50分',icon:'sparkle',color:'#4f8c78',group:'cloud'},
]
const dishwasherPartitions=[
 {opt:'取消分区洗',label:'整机洗'},
 {opt:'下层洗',label:'下层洗'},
 {opt:'上层洗',label:'上层洗'},
]

function progIcon(kind:string):TemplateResult{
 switch(kind){
 case 'ai':return html`<svg viewBox="0 0 24 24"><path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>`
 case 'plate':return html`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/></svg>`
 case 'vortex':return html`<svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 0 1 7.6 5.5"/><path d="M19.6 14.5A8 8 0 0 1 6.5 17.8"/><path d="M4.4 9.5A8 8 0 0 1 15 4.6"/><circle cx="12" cy="12" r="2.2"/></svg>`
 case 'bolt':return html`<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.8 1.6M9.5 3h5"/></svg>`
 case 'leaf':return html`<svg viewBox="0 0 24 24"><path d="M19 5c-7 0-12 4-12 11 0 1.4.3 2.5.8 3.2C14.5 19 19 14.5 19 5z"/><path d="M7 19c2-3 4.5-5.5 8-7.5"/></svg>`
 case 'shield':return html`<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3z"/><path d="M9.5 12.2l1.8 1.8 3.6-3.8"/></svg>`
 case 'oxygen':return html`<svg viewBox="0 0 24 24"><path d="M4 9.5c2-1.8 4-1.8 6 0s4 1.8 6 0 3.2-1.5 4 0"/><path d="M4 14.5c2-1.8 4-1.8 6 0s4 1.8 6 0 3.2-1.5 4 0"/><circle cx="8" cy="5.5" r="1.2"/><circle cx="16.5" cy="18.5" r="1.2"/></svg>`
 case 'warm':return html`<svg viewBox="0 0 24 24"><path d="M4 17h16M6 17a6 6 0 0 1 12 0"/><path d="M9 9.5c0-1.3 1-2 .5-3.2M12 8.5c0-1.3 1-2 .5-3.2M15 9.5c0-1.3 1-2 .5-3.2"/></svg>`
 case 'cup':return html`<svg viewBox="0 0 24 24"><path d="M5 10h10v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5z"/><path d="M15 11h2.2a2.3 2.3 0 0 1 0 4.6H15"/><path d="M8 6.5c0-1 .8-1.5.5-2.5M11.5 6.5c0-1 .8-1.5.5-2.5"/></svg>`
 case 'moon':return html`<svg viewBox="0 0 24 24"><path d="M18.5 14.5A7 7 0 0 1 9.5 5.5a7.2 7.2 0 1 0 9 9z"/></svg>`
 case 'glass':return html`<svg viewBox="0 0 24 24"><path d="M8 4h8l-1 6.5a3 3 0 0 1-6 0L8 4zM12 13.5V20M9 20h6"/></svg>`
 case 'steam':return html`<svg viewBox="0 0 24 24"><path d="M7 18h10a3.5 3.5 0 0 0 .5-6.95A5 5 0 0 0 7.7 9.5 3.8 3.8 0 0 0 7 18z"/><path d="M9.5 21v-1.2M12 21v-1.2M14.5 21v-1.2"/></svg>`
 case 'flame':return html`<svg viewBox="0 0 24 24"><path d="M12.5 3.5c.8 3-2.5 4.8-2.5 7.5a3.5 3.5 0 0 0 7 0c0-2-1-3.5-2-4.8 2.2 1.2 4 3.6 4 6.8a7 7 0 1 1-14 0c0-4 3-7 7.5-9.5z"/></svg>`
 case 'sun':return html`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/></svg>`
 case 'spin':return html`<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4.5h-4.5"/><circle cx="12" cy="12" r="2.5"/></svg>`
 case 'shirt':return html`<svg viewBox="0 0 24 24"><path d="M8 4l4 2.5L16 4l4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3z"/></svg>`
 case 'feather':return html`<svg viewBox="0 0 24 24"><path d="M19.5 4.5C15 5 9 9.5 6.5 16.5L4.5 19.5M6.5 16.5c4.5 0 9.5-3.5 13-12"/><path d="M9.5 13.5h4.5M12.5 10.5h3.5"/></svg>`
 case 'bed':return html`<svg viewBox="0 0 24 24"><path d="M4 18v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7M4 15h16M7 9V7a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 17 7v2"/></svg>`
 case 'wind':return html`<svg viewBox="0 0 24 24"><path d="M4 9h10.5a2.5 2.5 0 1 0-2.4-3.2M4 13.5h13.5a2.5 2.5 0 1 1-2.3 3.4M4 17.5h6.5"/></svg>`
 default:return html`<svg viewBox="0 0 24 24"><path d="M12 4l1.5 4.5L18 10l-4.5 1.5L12 16l-1.5-4.5L6 10l4.5-1.5z"/><path d="M6 17l.8 2L9 19.8l-2.2.7L6 22.5l-.8-2L3 19.8l2.2-.8z"/></svg>`
 }
}

function toggleIcon(kind:string):TemplateResult{
 switch(kind){
 case 'auto_open':return html`<svg viewBox="0 0 24 24"><path d="M5 20V5a1 1 0 0 1 1-1h8l4 2v14H5z"/><path d="M14 4v16M9.5 12h1.2"/></svg>`
 case 'storage':return html`<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3z"/><path d="M12 8.5v4l2.5 1.5"/></svg>`
 case 'side_light':return html`<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="2"/><path d="M13 8h5M13 12h6M13 16h4"/></svg>`
 case 'anticrease':return html`<svg viewBox="0 0 24 24"><path d="M4 9c2-2 4-2 6 0s4 2 6 0 3-1.5 4 0"/><path d="M4 15c2-2 4-2 6 0s4 2 6 0 3-1.5 4 0"/></svg>`
 default:return html`<svg viewBox="0 0 24 24"><path d="M4 16h16l-1.5-5.5A3.5 3.5 0 0 0 15.1 8H9"/><path d="M4 16v2h16v-2"/></svg>`
 }
}

function dishwasherThumb(active:boolean,powerOn:boolean):TemplateResult{
 return html`<div class="mi-hero-thumb" aria-hidden="true"><svg viewBox="0 0 42 44">
  <rect x="3" y="2" width="36" height="40" rx="6" fill=${powerOn?'#1a2229':'#23272c'} stroke=${active?'#38a88a':'#454d55'} stroke-width="1.4"/>
  <rect x="6" y="5" width="30" height="4.5" rx="2" fill="#0d1115"/>
  <rect x="13" y="6.6" width="16" height="1.3" rx=".7" fill=${active?'#57d6b3':powerOn?'#8cb8d6':'#525b63'}/>
  <line x1="6" y1="12" x2="36" y2="12" stroke="#303841" stroke-width="1"/>
  <rect x="16.5" y="34.5" width="9" height="1.4" rx=".7" fill="#8b96a0" opacity=".85"/>
 </svg></div>`
}

function washerThumb(active:boolean,powerOn:boolean):TemplateResult{
 return html`<div class="mi-hero-thumb" aria-hidden="true"><svg viewBox="0 0 44 46">
  <rect x="3" y="2" width="38" height="42" rx="7" fill=${powerOn?'#eef4f3':'#eceee9'} stroke=${active?'#38a88a':'#b8c2be'} stroke-width="1.4"/>
  <rect x="7" y="6" width="30" height="5" rx="2" fill="#232c33"/>
  <circle cx="32" cy="8.5" r="1.3" fill=${active?'#57d6b3':powerOn?'#7bb9e8':'#6e7880'}/>
  <circle cx="22" cy="26" r="11.5" fill="#1e2730" stroke="#76848f" stroke-width="1.6"/>
  <circle cx="22" cy="26" r="8" fill=${active?'#2b6d8c':'#2d3741'}/>
  <g class=${active?'mi-drum-spin':''}>
   <path d="M16 26c2-2.2 4-2.2 6 0s4 2.2 6 0" fill="none" stroke=${active?'#8ae6cf':'#657582'} stroke-width="1.6" stroke-linecap="round"/>
  </g>
 </svg></div>`
}

function selectByIndex(
 h:DetailHost,entityId:string,e:Entity|undefined,idx:number,fallbackOptions:string[]
){
 if(!e||!known(e))return
 const opts=e.attributes.options?.length?e.attributes.options:fallbackOptions
 const clamped=Math.max(0,Math.min(opts.length-1,Math.round(idx)))
 const next=opts[clamped]
 if(next==null||next===e.state)return
 h.callAux(entityId,'select','select_option',{entity_id:entityId,option:next},s=>{s.state=next})
}

export function renderFridge(i:Item,h:DetailHost):TemplateResult{
 const a=i.aux!
 const ft=h.stateById(a.fridge_temp),fz=h.stateById(a.freezer_temp)
 const fTarget=h.stateById(a.fridge_target),zTarget=h.stateById(a.freezer_target)
 const doorOpen=h.stateById(a.door)?.state==='on'
 const dis=h.offline||h.pending(i.id)
 const fridgeOpts=fTarget?.attributes.options?.length?fTarget.attributes.options:['1','2','3','4','5','6','7','8','9']
 const freezerOpts=zTarget?.attributes.options?.length?zTarget.attributes.options:['-24','-23','-22','-21','-20','-19','-18','-17','-16','-15','-14']
 const fIdx=fTarget?Math.max(0,fridgeOpts.indexOf(fTarget.state)):0
 const zIdx=zTarget?Math.max(0,freezerOpts.indexOf(zTarget.state)):0
 const fTicks=[0,Math.floor((fridgeOpts.length-1)/2),fridgeOpts.length-1]
  .filter((v,idx,arr)=>arr.indexOf(v)===idx)
  .map(idx=>({value:idx,label:fridgeOpts[idx]+'°'}))
 const zTicks=[0,Math.floor((freezerOpts.length-1)/2),freezerOpts.length-1]
  .filter((v,idx,arr)=>arr.indexOf(v)===idx)
  .map(idx=>({value:idx,label:freezerOpts[idx]+'°'}))
 const modes=[
  {id:a.smart,name:'智能模式'},
  {id:a.quick_cool,name:'速冷'},
  {id:a.quick_freeze,name:'速冻'},
  {id:a.daypart,name:'分时用电'},
 ]
 return html`
  ${doorOpen?html`<div class="mi-warn-bar">告警：冷藏室门未关闭，请及时检查！</div>`:nothing}
  <div class="mi-fridge-grid">
   <div class="mi-fridge-zone cool ${doorOpen?'warn':''}">
    <span class="mi-badge">冷藏室 · 实测</span>
    <strong>${known(ft)?ft!.state:'—'}<span>℃</span></strong>
    <small>目标设定 ${known(fTarget)?fTarget!.state+'℃':'—'}</small>
   </div>
   <div class="mi-fridge-zone freeze">
    <span class="mi-badge">冷冻室 · 实测</span>
    <strong>${known(fz)?fz!.state:'—'}<span>℃</span></strong>
    <small>目标设定 ${known(zTarget)?zTarget!.state+'℃':'—'}</small>
   </div>
  </div>
  ${renderSlider({
   host:h,id:a.fridge_target,key:'ftemp',label:'冷藏目标温度',
   min:0,max:Math.max(0,fridgeOpts.length-1),step:1,value:fIdx,
   format:idx=>(fridgeOpts[Math.round(idx)]??'—')+'℃',
   fill:'#3d9986',disabled:dis||!known(fTarget)||h.pending(a.fridge_target),
   ticks:fTicks,
   stepper:{decLabel:'冷藏降温',incLabel:'冷藏升温',onStep:d=>selectByIndex(h,a.fridge_target,fTarget,fIdx+d,fridgeOpts)},
   onCommit:idx=>selectByIndex(h,a.fridge_target,fTarget,idx,fridgeOpts)
  })}
  ${renderSlider({
   host:h,id:a.freezer_target,key:'ztemp',label:'冷冻目标温度',
   min:0,max:Math.max(0,freezerOpts.length-1),step:1,value:zIdx,
   format:idx=>(freezerOpts[Math.round(idx)]??'—')+'℃',
   fill:'#4b8ec7',disabled:dis||!known(zTarget)||h.pending(a.freezer_target),
   ticks:zTicks,
   stepper:{decLabel:'冷冻降温',incLabel:'冷冻升温',onStep:d=>selectByIndex(h,a.freezer_target,zTarget,zIdx+d,freezerOpts)},
   onCommit:idx=>selectByIndex(h,a.freezer_target,zTarget,idx,freezerOpts)
  })}
  <div class="mi-sec">运行模式</div>
  <div class="mi-grid2">${modes.map(m=>{
   const se=h.stateById(m.id),on=se?.state==='on',sdis=!known(se)||h.offline||h.pending(m.id)
   return html`<button class="mi-pill ${on?'on':''}" aria-pressed=${on} ?disabled=${sdis}
    @click=${()=>h.callAux(m.id,'switch',on?'turn_off':'turn_on',{entity_id:m.id},s=>{s.state=on?'off':'on'})}>${m.name}</button>`
  })}</div>
 `
}

function formatClockEta(remMin:number){
 if(remMin<=0)return ''
 const d=new Date(Date.now()+remMin*60000)
 return `预计 ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')} 结束`
}

export function renderWasher(i:Item,h:DetailHost):TemplateResult{
 const a=i.aux!,states=h.allStates()
 const power=h.stateById(i.id),powerOn=power?.state==='on'
 const running=washerActive(i,states)
 const rem=washerRemainingMinutes(i,states)
 const mode=h.stateById(a.mode),paused=mode?.state==='暂停'
 const prog=h.stateById(a.program)?.state
 const phase=h.stateById(a.phase)?.state??''
 const temp=h.stateById(a.temp)?.state,rinse=h.stateById(a.rinse)?.state,spin=h.stateById(a.spin)?.state
 const weight=h.stateById(a.weight)?.state,water=h.stateById(a.water)?.state,elec=h.stateById(a.elec)?.state
 const det=h.stateById(a.detergent)?.state,soft=h.stateById(a.softener)?.state
 const doorLock=h.stateById(a.door_lock)?.state==='on'
 const doorOpen=h.stateById(a.door_status)?.state==='on'
 const dryTime=h.stateById(a.dry_time)?.state
 const totalCycles=h.stateById(a.total_cycles)?.state
 const alert=applianceAlertInfo(i,states)
 const dis=h.offline
 const hh=String(Math.floor(rem/60)).padStart(2,'0'),mm=String(rem%60).padStart(2,'0')
 const activeStage=/烘/.test(phase)?3:/脱/.test(phase)?2:/漂/.test(phase)?1:0
 const drySel=h.stateById(a.dry_level)
 const dryOrder=['不加热','弱','中','强']
 const rawDryOpts=(drySel?.attributes.options?.length?drySel.attributes.options:dryOrder).filter(x=>x!=='性能')
 const dryOpts=[...dryOrder.filter(x=>rawDryOpts.includes(x)),...rawDryOpts.filter(x=>!dryOrder.includes(x))]
 const targetProg=h.stateById(a.target_program)
 const targetOpts=targetProg?.attributes.options??[]
 const allProgs=washerPrograms.map(p=>{
  const opt=p.match.find(m=>targetOpts.includes(m))??p.match[0]
  return {...p,opt,available:!targetOpts.length||targetOpts.includes(opt)}
 }).filter(p=>p.available)
 const curOpt=targetProg?.state??''
 const activeProgDef=allProgs.find(p=>p.opt===curOpt)??allProgs.find(p=>p.label===prog)
 const featuredBase=allProgs.filter(p=>p.featured)
 const stripProgs=activeProgDef&&!featuredBase.includes(activeProgDef)?[activeProgDef,...featuredBase.slice(0,3)]:featuredBase.slice(0,4)
 const drawerOpen=h.progOpen(i.id)
 const anti=h.stateById(a.anticrease),antiOn=anti?.state==='on'
 const permPress=h.stateById(a.permanent_press),permOn=permPress?.state==='on'
 const stopKey=i.id+':stop',stopArmed=h.confirmKey===stopKey
 const stopWasher=()=>{
  if(!stopArmed){h.armConfirm(stopKey);return}
  h.callAux(i.id,'switch','turn_off',{entity_id:i.id},s=>{
   s.state='off'
   if(states[a.running])states[a.running].state='off'
  })
 }
 const pickWasherProg=(opt:string)=>{
  const def=allProgs.find(p=>p.opt===opt)
  h.callAux(a.target_program,'select','select_option',{entity_id:a.target_program,option:opt},s=>{
   s.state=opt
   if(states[a.program])states[a.program].state=def?.label??opt
  })
  if(drawerOpen)h.toggleProgOpen(i.id,false)
 }
 const careToggles=[
  {id:a.anticrease,icon:'anticrease',name:'清新防皱',sub:'洗后间歇抖散通风，防异味褶皱',on:antiOn,ent:anti},
  {id:a.permanent_press,icon:'perm_press',name:'免熨烫',sub:'柔和脱水节奏，减少衣物折痕',on:permOn,ent:permPress},
 ].filter(t=>known(t.ent)||h.demo)

 return html`
  ${alert?html`<div class=${alert.level==='urgent'?'mi-warn-bar':'mi-notice-bar'}>${alert.level==='urgent'?'故障告警：':'耗材提醒：'}${alert.text}</div>`:nothing}
  ${running?html`
   <div class="mi-hero mi-on mi-cool mi-running">
    ${washerThumb(!paused,true)}
    <div class="mi-hero-meta">
     <span class="mi-badge">${prog&&prog!=='unavailable'?prog:'洗护中'}${paused?' · 已暂停':(phase&&!['待机','待机/未启动','未启动','unavailable','unknown'].includes(phase)?' · '+phase:'')}</span>
     <strong>${rem>0?`${hh}:${mm}`:(phase||'运行中')}</strong>
     <small>${paused?'已暂停，点下方恢复或停止':formatClockEta(rem)||'运行中'}</small>
    </div>
   </div>
   <div class="mi-stages">
    <div class="mi-stage ${activeStage===0?'on':''}"><b>${temp&&temp!=='unavailable'?temp+'°C':'—'}</b><span>洗涤</span></div>
    <div class="mi-stage ${activeStage===1?'on':''}"><b>${rinse&&rinse!=='unavailable'?rinse+'次':'—'}</b><span>漂洗</span></div>
    <div class="mi-stage ${activeStage>=2?'on':''}"><b>${spin&&spin!=='unavailable'?spin+'转':'—'}</b><span>${activeStage===3?'烘干':'脱水'}</span></div>
   </div>
   <div class="mi-grid2">
    <button class="mi-pill ${!paused?'on':''}" ?disabled=${dis||!known(mode)||h.pending(a.mode)}
     @click=${()=>h.callAux(a.mode,'select','select_option',{entity_id:a.mode,option:paused?'启动':'暂停'},s=>{s.state=paused?'启动':'暂停'})}>
     ${paused?'继续洗衣':'暂停洗衣'}
    </button>
    <button class="mi-pill ${stopArmed?'on warn':''}" ?disabled=${dis||!known(power)||h.pending(i.id)} @click=${stopWasher}>
     ${stopArmed?'再点确认停止':'停止并关机'}
    </button>
   </div>
   <div class="mi-submeta">
    ${known(drySel)?html`<span>烘干 ${drySel!.state}</span>`:nothing}
    ${dryTime&&Number(dryTime)>0?html`<span>定时 ${dryTime}分</span>`:nothing}
    ${antiOn?html`<span>清新防皱开</span>`:nothing}
    ${permOn?html`<span>免熨烫开</span>`:nothing}
    ${weight&&Number(weight)>0?html`<span>${weight}kg</span>`:nothing}
    ${water&&Number(water)>0?html`<span>用水 ${water}L</span>`:nothing}
    ${elec&&Number(elec)>0?html`<span>用电 ${elec}kWh</span>`:nothing}
    ${doorLock?html`<span>筒门已锁</span>`:nothing}
   </div>
   <div class="mi-hint-line">运行中已锁定程序与烘干档位，如需更换请先停止任务</div>
  `:html`
   <div class="mi-hero ${powerOn?'mi-on mi-cool':''}">
    ${washerThumb(false,powerOn)}
    <div class="mi-hero-meta">
     <span class="mi-badge">${powerOn?'待机就绪':'已关机'} · ${doorOpen?'筒门已开':'筒门已关'}</span>
     <strong>${activeProgDef?.label||(prog&&prog!=='unavailable'?prog:(powerOn?'待机':'关'))}</strong>
     <small>洗烘一体机${powerOn?' · 可直接启动':' · 点击右侧开机'}</small>
    </div>
    <button class="mi-power ${powerOn?'on':''}" aria-label=${powerOn?'关闭洗衣机':'开启洗衣机'} ?disabled=${dis||!known(power)||h.pending(i.id)}
     @click=${()=>h.callAux(i.id,'switch',powerOn?'turn_off':'turn_on',{entity_id:i.id},s=>{s.state=powerOn?'off':'on'})}>${powerSvg}</button>
   </div>
   ${powerOn?html`<div class="mi-grid2">
    <button class="mi-primary-btn" ?disabled=${dis||!known(mode)||h.pending(a.mode)}
     @click=${()=>h.callAux(a.mode,'select','select_option',{entity_id:a.mode,option:'启动'},s=>{s.state='启动';if(states[a.running])states[a.running].state='on'})}>
     启动 ${activeProgDef?.label||(prog&&prog!=='unavailable'?prog:'洗衣')}
    </button>
    <button class="mi-pill" ?disabled=${dis||!known(power)||h.pending(i.id)}
     @click=${()=>h.callAux(i.id,'switch','turn_off',{entity_id:i.id},s=>{s.state='off'})}>关机</button>
   </div>`:nothing}
   ${allProgs.length?html`<div class="mi-prog-card">
    <div class="mi-prog-head">
     <span>洗涤程序</span>
     ${allProgs.length>stripProgs.length?html`<button class="mi-prog-more" type="button" aria-expanded=${drawerOpen} @click=${()=>h.toggleProgOpen(i.id)}>
      ${drawerOpen?'收起':`全部程序 (${allProgs.length})`}${glyph(drawerOpen?'up':'down')}
     </button>`:nothing}
    </div>
    <div class="mi-prog-strip cols4">${stripProgs.map(p=>{
     const on=curOpt===p.opt
     return html`<button class="mi-pbtn ${on?'on':''}" style=${'--pc:'+p.color} aria-pressed=${on} ?disabled=${dis||!known(targetProg)||h.pending(a.target_program)}
      @click=${()=>pickWasherProg(p.opt)}>
      <span class="mi-pico">${progIcon(p.icon)}</span><b>${p.label}</b><small>${p.dur}</small>
     </button>`
    })}</div>
    ${drawerOpen?html`<div class="mi-prog-drawer">
     <div class="mi-prog-grid">${allProgs.map(p=>{
      const on=curOpt===p.opt
      return html`<button class="mi-pitem ${on?'on':''}" style=${'--pc:'+p.color} aria-pressed=${on} ?disabled=${dis||!known(targetProg)||h.pending(a.target_program)}
       @click=${()=>pickWasherProg(p.opt)}>
       <span class="mi-pico">${progIcon(p.icon)}</span>
       <div class="mi-pitem-txt"><b>${p.label}</b><small>${p.dur}</small></div>
      </button>`
     })}</div>
    </div>`:nothing}
   </div>`:nothing}
   ${dryOpts.length?html`<div class="mi-seg-wrap">
    <div class="mi-seg-lbl"><span>烘干强度</span><small>启动前设定</small></div>
    <div class="mi-seg">${dryOpts.map(opt=>html`<button class=${drySel?.state===opt?'on':''} aria-pressed=${drySel?.state===opt} ?disabled=${dis||!known(drySel)||h.pending(a.dry_level)}
     @click=${()=>h.callAux(a.dry_level,'select','select_option',{entity_id:a.dry_level,option:opt},s=>{s.state=opt})}>${opt}</button>`)}</div>
   </div>`:nothing}
   ${careToggles.length?html`<div class="mi-tog-list">${careToggles.map(t=>html`
    <button class="mi-tog-row ${t.on?'on':''}" role="switch" aria-checked=${t.on} ?disabled=${dis||!known(t.ent)||h.pending(t.id)}
     @click=${()=>h.callAux(t.id,'switch',t.on?'turn_off':'turn_on',{entity_id:t.id},s=>{s.state=t.on?'off':'on'})}>
     <span class="mi-tog-ico">${toggleIcon(t.icon)}</span>
     <div class="mi-tog-txt"><b>${t.name}</b><small>${t.sub}</small></div>
     <span class="mi-switch" aria-hidden="true"></span>
    </button>
   `)}</div>`:nothing}
   <div class="mi-submeta">
    ${temp&&temp!=='unavailable'?html`<span>水温 ${temp}°C</span>`:nothing}
    ${rinse&&rinse!=='unavailable'?html`<span>漂洗 ${rinse}次</span>`:nothing}
    ${spin&&spin!=='unavailable'?html`<span>脱水 ${spin}转</span>`:nothing}
    ${dryTime&&Number(dryTime)>0?html`<span>烘干 ${dryTime}分</span>`:nothing}
    ${totalCycles&&Number(totalCycles)>0?html`<span>累计 ${totalCycles}次</span>`:nothing}
   </div>
  `}
  ${det&&soft&&(det!=='未知'||soft!=='未知')?html`<div class="mi-dosing">
   <span class="mi-chip ${det==='无'?'warn':'ok'}">洗衣液 · ${det==='有'?'充足':det==='无'?'不足':det}</span>
   <span class="mi-chip ${soft==='无'?'warn':'ok'}">柔顺剂 · ${soft==='有'?'充足':soft==='无'?'不足':soft}</span>
  </div>`:nothing}
 `
}

export function renderDishwasher(i:Item,h:DetailHost):TemplateResult{
 const a=i.aux!,states=h.allStates()
 const power=h.stateById(i.id),powerOn=power?.state==='on'
 const running=dishwasherActive(i,states)
 const rem=dishwasherRemainingMinutes(i,states)
 const mode=h.stateById(a.mode),paused=mode?.state==='暂停'
 const progSel=h.stateById(a.prog_sel)
 const prog=h.stateById(a.program)?.state??progSel?.state
 const curOpt=progSel?.state??prog??''
 const phase=h.stateById(a.phase)?.state??''
 const temp=h.stateById(a.temp)?.state
 const uvOn=h.stateById(a.uv)?.state==='on'
 const hotDry=h.stateById(a.hot_dry)?.state
 const doorClosed=h.stateById(a.door_closed)?.state!=='off'
 const saltLack=h.stateById(a.salt_lack)?.state==='on'
 const rinseLack=h.stateById(a.rinse_lack)?.state==='on'
 const det=h.stateById(a.detergent)?.state
 const water=h.stateById(a.water)?.state,elec=h.stateById(a.elec)?.state
 const totalWater=h.stateById(a.total_water)?.state,totalElec=h.stateById(a.total_elec)?.state
 const pumpRpm=h.stateById(a.pump_rpm)?.state
 const buzzerMuted=h.stateById(a.buzzer_muted)?.state==='on'
 const storeDays=h.stateById(a.store_days)?.state
 const alert=applianceAlertInfo(i,states)
 const dis=h.offline
 const hh=String(Math.floor(rem/60)).padStart(2,'0'),mm=String(rem%60).padStart(2,'0')
 const progOpts=progSel?.attributes.options??[]
 const allProgs=dishwasherPrograms.filter(p=>!progOpts.length||progOpts.includes(p.opt))
 const activeProgDef=allProgs.find(p=>p.opt===curOpt)
 const featuredBase=allProgs.filter(p=>p.featured)
 const stripProgs=activeProgDef&&!featuredBase.includes(activeProgDef)?[activeProgDef,...featuredBase.slice(0,4)]:featuredBase.slice(0,5)
 const localProgs=allProgs.filter(p=>p.group==='local')
 const cloudProgs=allProgs.filter(p=>p.group==='cloud')
 const drawerOpen=h.progOpen(i.id)
 const partSel=h.stateById(a.partition_sel)
 const partOpts=partSel?.attributes.options??[]
 const partLabel=partSel?.state==='下层洗'?'下层洗':partSel?.state==='上层洗'?'上层洗':'整机洗'
 const autoOpenEnt=h.stateById(a.auto_open),autoOpenOn=autoOpenEnt?.state==='on'
 const storageEnt=h.stateById(a.storage),storageOn=storageEnt?.state==='on'
 const sideLightEnt=h.stateById(a.side_light),sideLightOn=sideLightEnt?.state==='on'
 // 3-step stage matching Haier Smart Home app: 洗涤中(0) / 漂洗中(1) / 干燥中(2)
 const dishStage=/干燥|消毒|智存|杀菌|新风|鲜氧/.test(phase)?2:/漂洗|除泡沫/.test(phase)?1:0
 const stopKey=i.id+':stop',stopArmed=h.confirmKey===stopKey
 const stopDishwasher=()=>{
  if(!stopArmed){h.armConfirm(stopKey);return}
  h.callAux(i.id,'switch','turn_off',{entity_id:i.id},s=>{
   s.state='off'
   if(states[a.running])states[a.running].state='off'
  })
 }
 const pickDishProg=(opt:string)=>{
  h.callAux(a.prog_sel,'select','select_option',{entity_id:a.prog_sel,option:opt},s=>{
   s.state=opt
   if(states[a.program])states[a.program].state=opt
  })
  if(drawerOpen)h.toggleProgOpen(i.id,false)
 }
 const storeSub=storeDays&&Number(storeDays)>0?`洗后自动换气抑菌 · 设定 ${storeDays} 天`:'洗后自动换气抑菌（默认 1 天）'
 const dwToggles=[
  {id:a.auto_open,icon:'auto_open',name:'自动开门速干',sub:'干燥阶段自动弹门排湿',on:autoOpenOn,ent:autoOpenEnt},
  {id:a.storage,icon:'storage',name:'智存保管',sub:storeSub,on:storageOn,ent:storageEnt},
  {id:a.side_light,icon:'side_light',name:'门侧氛围灯',sub:'开关门与运行侧灯提示',on:sideLightOn,ent:sideLightEnt},
 ]

 return html`
  ${alert?html`<div class=${alert.level==='urgent'?'mi-warn-bar':'mi-notice-bar'}>${alert.level==='urgent'?'提示告警：':'耗材提醒：'}${alert.text}</div>`:nothing}
  ${running?html`
   <div class="mi-hero mi-on mi-cool mi-running">
    ${dishwasherThumb(!paused,true)}
    <div class="mi-hero-meta">
     <span class="mi-badge">${activeProgDef?.label||(prog&&prog!=='unavailable'?prog:'洗碗中')}${paused?' · 已暂停':(phase&&!['待机','未启动','unavailable','unknown'].includes(phase)?' · '+phase:' · 洗涤中')}</span>
     <strong>${rem>0?`${hh}:${mm}`:(phase||'运行中')}</strong>
     <small>${paused?'已暂停，可开门添碗或点击继续':(formatClockEta(rem)||'洗碗机 运行中')}</small>
    </div>
   </div>
   <div class="mi-stages">
    <div class="mi-stage ${dishStage===0?'on':''}"><b>${temp&&temp!=='unavailable'?temp+'°C':'—'}</b><span>洗涤中</span></div>
    <div class="mi-stage ${dishStage===1?'on':''}"><b>${uvOn?'UV开':'漂洗'}</b><span>漂洗中</span></div>
    <div class="mi-stage ${dishStage===2?'on':''}"><b>${hotDry&&hotDry!=='unavailable'&&hotDry!=='关'?hotDry:'干燥'}</b><span>干燥中</span></div>
   </div>
   <div class="mi-grid2">
    <button class="mi-pill ${!paused?'on':''}" ?disabled=${dis||!known(mode)||h.pending(a.mode)}
     @click=${()=>h.callAux(a.mode,'select','select_option',{entity_id:a.mode,option:paused?'启动':'暂停'},s=>{s.state=paused?'启动':'暂停'})}>
     ${paused?'继续洗碗':'暂停洗碗'}
    </button>
    <button class="mi-pill ${stopArmed?'on warn':''}" ?disabled=${dis||!known(power)||h.pending(i.id)} @click=${stopDishwasher}>
     ${stopArmed?'再点确认停止':'停止并关机'}
    </button>
   </div>
   <div class="mi-submeta">
    <span>${partLabel}</span>
    <span>自动开门 ${autoOpenOn?'开':'关'}</span>
    <span>智存 ${storageOn?(storeDays&&Number(storeDays)>0?storeDays+'天':'开'):'关'}</span>
    <span>蜂鸣音 ${buzzerMuted?'静音':'开'}</span>
    ${pumpRpm&&Number(pumpRpm)>0?html`<span>水泵 ${Math.round(Number(pumpRpm))}转</span>`:nothing}
    ${water&&Number(water)>0?html`<span>用水 ${water}L</span>`:nothing}
    ${elec&&Number(elec)>0?html`<span>用电 ${elec}kWh</span>`:nothing}
   </div>
   <div class="mi-dosing">
    <span class="mi-chip ${saltLack?'warn':'ok'}">专用盐 · ${saltLack?'不足':'充足'}</span>
    <span class="mi-chip ${rinseLack?'warn':'ok'}">漂洗剂 · ${rinseLack?'不足':'充足'}</span>
    ${det&&!['unknown','unavailable'].includes(det)?html`<span class="mi-chip ${det==='无'?'warn':'ok'}">洗涤剂 · ${det==='有'?'充足':det==='无'?'不足':det}</span>`:nothing}
   </div>
   <div class="mi-hint-line">洗涤进行中已锁定程序与功能选项，避免与主板状态冲突</div>
  `:html`
   <div class="mi-hero ${powerOn?'mi-on mi-cool':''}">
    ${dishwasherThumb(false,powerOn)}
    <div class="mi-hero-meta">
     <span class="mi-badge">${powerOn?'待机就绪':'已关机'} · ${doorClosed?'已关门':'机门未关'}</span>
     <strong>${activeProgDef?.label||(prog&&prog!=='unavailable'?prog:(powerOn?'待机':'关'))}</strong>
     <small>洗碗机 · ${activeProgDef?`预计 ${activeProgDef.dur}`:'旗舰洗碗机'}</small>
    </div>
    <button class="mi-power ${powerOn?'on':''}" aria-label=${powerOn?'关闭洗碗机':'开启洗碗机'} ?disabled=${dis||!known(power)||h.pending(i.id)}
     @click=${()=>h.callAux(i.id,'switch',powerOn?'turn_off':'turn_on',{entity_id:i.id},s=>{s.state=powerOn?'off':'on'})}>${powerSvg}</button>
   </div>
   ${powerOn?html`<div class="mi-grid2">
    <button class="mi-primary-btn" ?disabled=${dis||!doorClosed||!known(mode)||h.pending(a.mode)}
     @click=${()=>h.callAux(a.mode,'select','select_option',{entity_id:a.mode,option:'启动'},s=>{s.state='启动';if(states[a.running])states[a.running].state='on'})}>
     ${doorClosed?`启动 ${activeProgDef?.label||(prog&&prog!=='unavailable'?prog:'洗涤')}`:'请先关闭机门'}
    </button>
    <button class="mi-pill" ?disabled=${dis||!known(power)||h.pending(i.id)}
     @click=${()=>h.callAux(i.id,'switch','turn_off',{entity_id:i.id},s=>{s.state='off'})}>关机</button>
   </div>`:nothing}
   ${allProgs.length?html`<div class="mi-prog-card">
    <div class="mi-prog-head">
     <span>程序</span>
     <button class="mi-prog-more" type="button" aria-expanded=${drawerOpen} @click=${()=>h.toggleProgOpen(i.id)}>
      ${drawerOpen?'收起':`全部程序 (${allProgs.length})`}${glyph(drawerOpen?'up':'down')}
     </button>
    </div>
    <div class="mi-prog-strip">${stripProgs.map(p=>{
     const on=curOpt===p.opt
     return html`<button class="mi-pbtn ${on?'on':''}" style=${'--pc:'+p.color} aria-pressed=${on} ?disabled=${dis||!known(progSel)||h.pending(a.prog_sel)}
      @click=${()=>pickDishProg(p.opt)}>
      <span class="mi-pico">${progIcon(p.icon)}</span><b>${p.label}</b><small>${p.dur}</small>
     </button>`
    })}</div>
    ${drawerOpen?html`<div class="mi-prog-drawer">
     <div class="mi-prog-group-lbl">本机程序</div>
     <div class="mi-prog-grid">${localProgs.map(p=>{
      const on=curOpt===p.opt
      return html`<button class="mi-pitem ${on?'on':''}" style=${'--pc:'+p.color} aria-pressed=${on} ?disabled=${dis||!known(progSel)||h.pending(a.prog_sel)}
       @click=${()=>pickDishProg(p.opt)}>
       <span class="mi-pico">${progIcon(p.icon)}</span>
       <div class="mi-pitem-txt"><b>${p.label}</b><small>${p.dur}</small></div>
      </button>`
     })}</div>
     <div class="mi-prog-group-lbl">存管暖碟 & 云智洗</div>
     <div class="mi-prog-grid">${cloudProgs.map(p=>{
      const on=curOpt===p.opt
      return html`<button class="mi-pitem ${on?'on':''}" style=${'--pc:'+p.color} aria-pressed=${on} ?disabled=${dis||!known(progSel)||h.pending(a.prog_sel)}
       @click=${()=>pickDishProg(p.opt)}>
       <span class="mi-pico">${progIcon(p.icon)}</span>
       <div class="mi-pitem-txt"><b>${p.label}</b><small>${p.dur}</small></div>
      </button>`
     })}</div>
    </div>`:nothing}
   </div>`:nothing}
   ${partSel&&(!partOpts.length||partOpts.length>1)?html`<div class="mi-seg-wrap">
    <div class="mi-seg-lbl"><span>分区洗</span><small>${partLabel}</small></div>
    <div class="mi-seg">${dishwasherPartitions.filter(p=>!partOpts.length||partOpts.includes(p.opt)).map(p=>html`<button class=${partSel.state===p.opt?'on':''} aria-pressed=${partSel.state===p.opt} ?disabled=${dis||!known(partSel)||h.pending(a.partition_sel)}
     @click=${()=>h.callAux(a.partition_sel,'select','select_option',{entity_id:a.partition_sel,option:p.opt},s=>{s.state=p.opt})}>${p.label}</button>`)}</div>
   </div>`:nothing}
   <div class="mi-tog-list">${dwToggles.map(t=>html`
    <button class="mi-tog-row ${t.on?'on':''}" role="switch" aria-checked=${t.on} ?disabled=${dis||!known(t.ent)||h.pending(t.id)}
     @click=${()=>h.callAux(t.id,'switch',t.on?'turn_off':'turn_on',{entity_id:t.id},s=>{s.state=t.on?'off':'on'})}>
     <span class="mi-tog-ico">${toggleIcon(t.icon)}</span>
     <div class="mi-tog-txt"><b>${t.name}</b><small>${t.sub}</small></div>
     <span class="mi-switch" aria-hidden="true"></span>
    </button>
   `)}</div>
   <div class="mi-submeta">
    ${temp&&temp!=='unavailable'?html`<span>水温 ${temp}°C</span>`:nothing}
    <span>UV ${uvOn?'开':'关'}</span>
    <span>热风 ${hotDry&&hotDry!=='unavailable'?hotDry:'关'}</span>
    ${water&&Number(water)>0?html`<span>上次 ${water}L</span>`:nothing}
    ${elec&&Number(elec)>0?html`<span>${elec}kWh</span>`:nothing}
    ${totalWater&&Number(totalWater)>Number(water||0)?html`<span>累计 ${totalWater}L</span>`:nothing}
    ${totalElec&&Number(totalElec)>Number(elec||0)?html`<span>${totalElec}kWh</span>`:nothing}
   </div>
   <div class="mi-dosing">
    <span class="mi-chip ${saltLack?'warn':'ok'}">专用盐 · ${saltLack?'不足':'充足'}</span>
    <span class="mi-chip ${rinseLack?'warn':'ok'}">漂洗剂 · ${rinseLack?'不足':'充足'}</span>
    ${det&&!['unknown','unavailable'].includes(det)?html`<span class="mi-chip ${det==='无'?'warn':'ok'}">洗涤剂 · ${det==='有'?'充足':det==='无'?'不足':det}</span>`:nothing}
   </div>
  `}
 `
}

export function renderVacuum(i:Item,h:DetailHost):TemplateResult{
 const a=i.aux!,states=h.allStates()
 const v=h.stateById(i.id)
 const stRaw=h.stateById(a.status)?.state??v?.state??''
 const cleaning=h.stateById(a.cleaning)?.state==='on'||v?.state==='cleaning'
 const drying=h.stateById(a.drying)?.state==='on'
 const bat=h.stateById(a.battery)?.state
 const curRoom=roborockRoomLabel(h.stateById(a.room)?.state,h.roomNames())
 const area=h.stateById(a.area)?.state,time=h.stateById(a.time)?.state,prog=h.stateById(a.progress)?.state
 const waterShort=h.stateById(a.water_short)?.state==='on'
 const vacErr=h.stateById(a.error)?.state,dockErr=h.stateById(a.dock_error)?.state
 const errMsg=waterShort?'基座缺水，请及时加水':(vacErr&&!['none','ok','unavailable','unknown'].includes(vacErr)?'机器异常：'+vacErr:(dockErr&&!['ok','none','unavailable','unknown'].includes(dockErr)?'基座异常：'+dockErr:''))
 const dis=h.offline||!known(v)
 const mapEnt=h.stateById(a.map)
 const mapPic=mapEnt?.attributes.entity_picture
 const mapSrc=mapPic?mapPic+(mapPic.includes('?')?'&':'?')+'_t='+h.cameraBust:''
 const segs=h.roborockSegments()
 const selected=h.selectedRooms()
 const activeTaskRooms=h.activeCleanRooms()

 // Ordered suction levels -> stepped slider + AI省心 toggle
 const rawFanList=(v?.attributes.fan_speed_list??['quiet','balanced','turbo','max','custom']).filter(x=>x!=='off'&&x!=='max_plus')
 const orderedFans=['quiet','balanced','turbo','max'].filter(x=>rawFanList.includes(x))
 const hasCustomFan=rawFanList.includes('custom')
 const curFan=v?.attributes.fan_speed??'balanced'
 const isCustomFan=curFan==='custom'
 const curFanIdx=Math.max(0,orderedFans.indexOf(curFan))

 // Ordered mop water levels -> stepped slider + AI省心 toggle
 const mopInt=h.stateById(a.mop_intensity)
 const rawMopOpts=mopInt?.attributes.options??[]
 const orderedMops=['off','mild','moderate','intense'].filter(x=>rawMopOpts.includes(x))
 const hasCustomMop=rawMopOpts.includes('custom')
 const curMop=mopInt?.state??'moderate'
 const isCustomMop=curMop==='custom'
 const curMopIdx=Math.max(0,orderedMops.indexOf(curMop))

 const mopMode=h.stateById(a.mop_mode)
 const emptyMode=h.stateById(a.empty_mode)
 const consumables=[
  {name:'主刷',id:a.main_brush,max:300},
  {name:'边刷',id:a.side_brush,max:200},
  {name:'滤网',id:a.filter,max:150},
  {name:'传感器',id:a.sensor,max:30},
  {name:'基座滤网',id:a.dock_strainer,max:150},
 ]
 const startFullClean=()=>{
  if(cleaning){
   h.callAux(i.id,'vacuum','pause',{entity_id:i.id},s=>{
    s.state='paused'
    if(states[a.cleaning])states[a.cleaning].state='off'
    if(states[a.status])states[a.status].state='paused'
   })
  }else{
   h.setActiveCleanRooms([])
   h.callAux(i.id,'vacuum','start',{entity_id:i.id},s=>{
    s.state='cleaning'
    if(states[a.cleaning])states[a.cleaning].state='on'
    if(states[a.charging])states[a.charging].state='off'
    if(states[a.status])states[a.status].state='cleaning'
   })
  }
 }
 const startRooms=(keys:string[])=>{
  const ids=keys.map(k=>segs[k]).filter((n):n is number=>typeof n==='number')
  if(!ids.length)return
  h.setActiveCleanRooms([...keys])
  h.callAux(i.id,'vacuum','send_command',{entity_id:i.id,command:'app_segment_clean',params:ids},s=>{
   s.state='cleaning'
   if(states[a.cleaning])states[a.cleaning].state='on'
   if(states[a.charging])states[a.charging].state='off'
   if(states[a.status])states[a.status].state='segment_cleaning'
   if(states[a.room])states[a.room].state=h.roomName(keys[0])
   h.clearSelectedRooms()
  })
 }

 const taskBanner=cleaning&&activeTaskRooms.length
  ?`当前任务：清扫 ${activeTaskRooms.map(k=>h.roomName(k)).join('、')}`
  :cleaning?`当前任务：全屋清扫${curRoom?' · '+curRoom:''}`:''

 return html`
  ${errMsg?html`<div class="mi-warn-bar">${errMsg}</div>`:nothing}
  <div class="mi-hero ${cleaning?'mi-on mi-cool':''}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${drying?'拖把烘干中':(vacuumStatusLabels[stRaw]??(cleaning?'正在清扫':'已回充'))}${curRoom?' · '+curRoom:''}</span>
    <strong>${bat&&bat!=='unavailable'?Math.round(Number(bat))+'%':'—'}</strong>
    <small>${taskBanner||`${area&&area!=='unavailable'?Math.round(Number(area))+'m²':''}${time&&time!=='unavailable'?' · '+Math.round(Number(time))+'分钟':''}`}</small>
    ${cleaning&&prog&&Number(prog)>0?html`<small>进度 ${prog}%${area&&area!=='unavailable'?' · '+Math.round(Number(area))+'m²':''}</small>`:nothing}
   </div>
   <button class="mi-hero-cta ${cleaning?'on':''}" aria-label=${cleaning?'暂停清扫':'全屋清扫'} ?disabled=${dis||h.pending(i.id)}
    @click=${startFullClean}>
    ${cleaning?html`<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg><span>暂停</span>`
     :html`<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span>全屋清扫</span>`}
   </button>
  </div>

  ${selected.length?html`<div class="mi-vac-sticky">
   <button class="mi-primary-btn" ?disabled=${dis} @click=${()=>startRooms(selected)}>
    清扫 ${selected.map(k=>h.roomName(k)).join('、')} (${selected.length})
   </button>
   <button class="mi-mini-pill" type="button" @click=${()=>h.clearSelectedRooms()}>清空</button>
  </div>`:nothing}

  <div class="mi-grid2 mi-actions">
   <button class="mi-tile" ?disabled=${dis}
    @click=${()=>{
     h.setActiveCleanRooms([])
     h.callAux(i.id,'vacuum','return_to_base',{entity_id:i.id},s=>{
      s.state='returning'
      if(states[a.cleaning])states[a.cleaning].state='off'
      if(states[a.status])states[a.status].state='returning_home'
     })
    }}>${glyph('home-import-outline')}<span>回充</span></button>
   <button class="mi-tile" ?disabled=${dis}
    @click=${()=>h.callAux(i.id,'vacuum','locate',{entity_id:i.id},undefined,{fireAndForget:true})}>
    ${glyph('map-marker-radius')}<span>找机器</span></button>
  </div>

  <div class="mi-map-card ${h.mapZoom?'zoomed':''}">
   <div class="mi-slider-head"><span>清扫区域 · 实时地图</span><button class="mi-mini-btn" @click=${()=>h.toggleMapZoom()}>${h.mapZoom?'收起':'放大'}</button></div>
   ${mapSrc&&!h.demo?html`<img class="mi-map-img" src=${mapSrc} alt="石头实时地图" @click=${()=>h.toggleMapZoom()}>`
    :html`<div class="mi-map-empty">${h.demo?'模拟轨迹显示在户型上':'未取得地图图像'}</div>`}
  </div>
  <div class="mi-grid2">
   <button class="mi-pill ${h.showVacTrail?'on':''}" aria-pressed=${h.showVacTrail} @click=${()=>h.toggleVacTrail()}>
    ${h.showVacTrail?'全屋常显轨迹 · 开':'全屋常显轨迹 · 关'}</button>
   <button class="mi-pill" ?disabled=${h.offline||h.demo||!i.mapTransform} @click=${()=>h.refreshVacPath()}>刷新实时位置</button>
  </div>

  <div class="mi-sec">一键场景（沿用 AI 省心策略）</div>
  <div class="mi-grid2">
   <button class="mi-tile" ?disabled=${dis} @click=${()=>startRooms(['dining','kitchen'])}>
    <span>饭后清洁</span><small>餐厅 + 厨房</small></button>
   <button class="mi-tile" ?disabled=${dis} @click=${()=>startRooms(['living','dining','kitchen','entry','hall'])}>
    <span>公区快扫</span><small>客餐厨 + 玄关过道</small></button>
  </div>

  <div class="mi-sec">按房间选区清扫</div>
  <div class="mi-room-chips">${roomOrder.filter(k=>segs[k]!=null).map(k=>{
   const on=selected.includes(k)
   return html`<button class="mi-pill ${on?'on':''}" aria-pressed=${on} ?disabled=${dis} @click=${()=>h.toggleSelectRoom(k)}>${h.roomName(k)}</button>`
  })}</div>
  ${!selected.length?html`<div class="mi-hint-line">点选上方房间后，顶部将固定显示「清扫所选房间」按钮</div>`:nothing}

  ${orderedFans.length?html`
   <div class="mi-sec-row">
    <div class="mi-sec">吸力档位</div>
    ${hasCustomFan?html`<button class="mi-mini-pill ${isCustomFan?'on':''}" aria-pressed=${isCustomFan} ?disabled=${dis}
     @click=${()=>h.callAux(i.id,'vacuum','set_fan_speed',{entity_id:i.id,fan_speed:'custom'},s=>{s.attributes.fan_speed='custom'})}>AI省心</button>`:nothing}
   </div>
   ${renderSlider({
    host:h,id:i.id,key:'vfan',label:isCustomFan?'当前 AI省心（拖动切手动档）':'吸力强度',
    min:0,max:orderedFans.length-1,step:1,value:curFanIdx,
    format:idx=>isCustomFan&&h.dragVal(i.id,'vfan')===undefined?'AI省心':(fanSpeedLabels[orderedFans[Math.round(idx)]]??orderedFans[Math.round(idx)]),
    fill:'#3d9986',disabled:dis,
    ticks:orderedFans.map((fs,idx)=>({value:idx,label:fanSpeedLabels[fs]??fs})),
    onCommit:idx=>{
     const fs=orderedFans[Math.round(idx)]
     if(fs)h.callAux(i.id,'vacuum','set_fan_speed',{entity_id:i.id,fan_speed:fs},s=>{s.attributes.fan_speed=fs})
    }
   })}
  `:nothing}

  ${orderedMops.length&&mopInt?html`
   <div class="mi-sec-row">
    <div class="mi-sec">拖地水量</div>
    ${hasCustomMop?html`<button class="mi-mini-pill ${isCustomMop?'on':''}" aria-pressed=${isCustomMop} ?disabled=${dis||h.pending(a.mop_intensity)}
     @click=${()=>h.callAux(a.mop_intensity,'select','select_option',{entity_id:a.mop_intensity,option:'custom'},s=>{s.state='custom'})}>AI省心</button>`:nothing}
   </div>
   ${renderSlider({
    host:h,id:a.mop_intensity,key:'vmop',label:isCustomMop?'当前 AI省心（拖动切手动档）':'出水量',
    min:0,max:orderedMops.length-1,step:1,value:curMopIdx,
    format:idx=>isCustomMop&&h.dragVal(a.mop_intensity,'vmop')===undefined?'AI省心':(mopIntensityLabels[orderedMops[Math.round(idx)]]??orderedMops[Math.round(idx)]),
    fill:'#4b8ec7',disabled:dis||h.pending(a.mop_intensity),
    ticks:orderedMops.map((opt,idx)=>({value:idx,label:(mopIntensityLabels[opt]??opt).replace('水量','')})),
    onCommit:idx=>{
     const opt=orderedMops[Math.round(idx)]
     if(opt)h.callAux(a.mop_intensity,'select','select_option',{entity_id:a.mop_intensity,option:opt},s=>{s.state=opt})
    }
   })}
  `:nothing}

  ${mopMode?.attributes.options?.length?html`<div class="mi-subsec">路线偏好</div>
   <div class="mi-grid4">${mopMode.attributes.options.map(opt=>html`<button class="mi-pill ${mopMode.state===opt?'on':''}" aria-pressed=${mopMode.state===opt} ?disabled=${dis||h.pending(a.mop_mode)}
    @click=${()=>h.callAux(a.mop_mode,'select','select_option',{entity_id:a.mop_mode,option:opt},s=>{s.state=opt})}>${mopModeLabels[opt]??opt}</button>`)}</div>`:nothing}
  ${emptyMode?.attributes.options?.length?html`<div class="mi-subsec">基座集尘</div>
   <div class="mi-grid4">${emptyMode.attributes.options.filter(x=>x!=='unknown').map(opt=>html`<button class="mi-pill ${emptyMode.state===opt?'on':''}" aria-pressed=${emptyMode.state===opt} ?disabled=${dis||h.pending(a.empty_mode)}
    @click=${()=>h.callAux(a.empty_mode,'select','select_option',{entity_id:a.empty_mode,option:opt},s=>{s.state=opt})}>${emptyModeLabels[opt]??opt}</button>`)}</div>`:nothing}

  <div class="mi-sec">耗材余量</div>
  <div class="mi-consumables">${consumables.map(c=>{
   const raw=Number(h.stateById(c.id)?.state)
   if(!Number.isFinite(raw))return nothing
   const pct=Math.max(0,Math.min(100,Math.round((raw/c.max)*100)))
   const warn=raw<=0,low=raw>0&&raw<=12
   return html`<div class="mi-cons-row">
    <span>${c.name}</span>
    <div class="mi-cons-bar"><i class=${warn?'warn':low?'low':''} style=${'width:'+pct+'%'}></i></div>
    <small class=${warn?'warn':''}>${warn?'已到期':Math.round(raw)+'h'}</small>
   </div>`
  })}</div>
 `
}

interface AirerDrag {
 pointerId:number
 stageTop:number
 curPct:number
 dirty:boolean
}
const airerDrags=new Map<string,AirerDrag>()

export function renderAirer(i:Item,h:DetailHost):TemplateResult{
 const a=i.aux!
 const e=h.stateById(i.id)
 const dis=!known(e)||h.offline||h.pending(i.id)
 const pos=position(e)
 const hasPos=pos!=null
 const pct=hasPos?Math.round(pos*100):50
 const drag=h.dragVal(i.id,'airer')
 const shown=drag??pct
 const isDragging=drag!==undefined
 const stCode=e?.attributes['airer.status']
 const stText=!hasPos&&!isDragging?'高度未知'
  :stCode===1?'正在上升':stCode===2?'正在下降'
  :stCode===0||shown===100?'上限位 · 已升至最高'
  :stCode===4||shown===0?'下限位 · 已降至最低':'悬停中'
 // Pole travel inside 124px stage: top=26px (100%) to top=96px (0%), span=70px
 const dropPx=Math.round((1-shown/100)*70)
 const le=h.stateById(a.light),lon=le?.state==='on',ldis=!known(le)||h.offline||h.pending(a.light)
 const lbri=Math.round(brightness(le)*100)
 const ae=h.stateById(a.alarm),aon=ae?.state==='on',adis=!known(ae)||h.offline||h.pending(a.alarm)
 const setHeight=(v:number)=>h.callAux(i.id,'cover','set_cover_position',{entity_id:i.id,position:v},s=>{
  s.attributes.current_position=v;s.state=v>=98?'closed':'open'
  s.attributes['airer.status']=v>=98?0:v<=2?4:3
 })

 const calcAirerPct=(clientY:number,stageTop:number)=>{
  const frac=Math.max(0,Math.min(1,1-(clientY-stageTop-26)/70))
  return Math.round(frac*100)
 }
 const onPoleDown=(ev:PointerEvent)=>{
  if(dis||!ev.isPrimary)return
  ev.stopPropagation()
  const handle=ev.currentTarget as HTMLElement
  const stage=handle.closest('.mi-airer-stage') as HTMLElement|null
  if(!stage)return
  handle.setPointerCapture(ev.pointerId)
  const stageTop=stage.getBoundingClientRect().top
  const nextPct=calcAirerPct(ev.clientY,stageTop)
  airerDrags.set(i.id,{pointerId:ev.pointerId,stageTop,curPct:nextPct,dirty:true})
  h.setDrag(i.id,'airer',nextPct,{preview3d:nextPct/100,entityIds:[i.id]})
 }
 const onPoleMove=(ev:PointerEvent)=>{
  const d=airerDrags.get(i.id)
  if(!d||d.pointerId!==ev.pointerId)return
  const nextPct=calcAirerPct(ev.clientY,d.stageTop)
  d.curPct=nextPct;d.dirty=true
  h.setDrag(i.id,'airer',nextPct,{preview3d:nextPct/100,entityIds:[i.id]})
 }
 const onPoleUp=(ev:PointerEvent)=>{
  const d=airerDrags.get(i.id)
  if(!d||d.pointerId!==ev.pointerId)return
  airerDrags.delete(i.id)
  const finalPct=d.curPct
  h.setDrag(i.id,'airer',undefined)
  if(d.dirty)setHeight(finalPct)
 }
 const onPoleCancel=(ev:PointerEvent)=>{
  const d=airerDrags.get(i.id)
  if(!d||d.pointerId!==ev.pointerId)return
  airerDrags.delete(i.id)
  h.setDrag(i.id,'airer',undefined)
 }
 const onPoleKey=(ev:KeyboardEvent)=>{
  if(dis)return
  const delta=ev.key==='ArrowUp'||ev.key==='ArrowRight'?5:ev.key==='ArrowDown'||ev.key==='ArrowLeft'?-5:0
  if(!delta)return
  ev.preventDefault()
  setHeight(Math.max(0,Math.min(100,shown+delta)))
 }

 return html`
  <div class="mi-airer-card ${isDragging?'dragging':''}">
   <div class="mi-curtain-head">
    <span>${stText}</span>
    <strong>${isDragging?html`<em class="mi-drag-from">当前 ${hasPos?pct+'%':'—'} · </em>目标 ${shown}%`:hasPos?`高度 ${shown}%`:'高度未知'}</strong>
   </div>
   <div class="mi-airer-stage ${isDragging?'dragging':''}">
    <div class="mi-airer-host ${lon?'lit':''}" aria-hidden="true"></div>
    <div class="mi-airer-scale" aria-hidden="true"><span>100%</span><span>50%</span><span>0%</span></div>
    <div class="mi-airer-wires" style=${'height:'+(12+dropPx)+'px'} aria-hidden="true"></div>
    <div class="mi-airer-handle ${dis?'disabled':''}" style=${'top:'+(26+dropPx)+'px'}
     role="slider" tabindex=${dis?-1:0} aria-orientation="vertical"
     aria-label="上下拖动晾衣杆调节高度" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${shown}
     @pointerdown=${onPoleDown}
     @pointermove=${onPoleMove}
     @pointerup=${onPoleUp}
     @pointercancel=${onPoleCancel}
     @keydown=${onPoleKey}>
     <div class="mi-airer-poles"></div>
     <span class="mi-pole-grip" aria-hidden="true">↕</span>
    </div>
   </div>
   <div class="mi-drag-hint"><span>抓住横杆上下拖动（上 100% · 下 0%），空白处可滚动列表</span></div>
  </div>
  <div class="mi-grid3 mi-actions">
   <button class="mi-tile ${stCode===1||(hasPos&&shown===100)?'on':''}" ?disabled=${dis}
    @click=${()=>h.callAux(i.id,'cover','open_cover',{entity_id:i.id},s=>{
     s.attributes.current_position=100;s.state='closed';s.attributes['airer.status']=0
    })}>${glyph('arrow-up')}<span>上升</span></button>
   <button class="mi-tile mi-pause-btn" ?disabled=${dis}
    @click=${()=>h.callAux(i.id,'cover','stop_cover',{entity_id:i.id},s=>{s.attributes['airer.status']=3},{fireAndForget:true})}>
    ${glyph('pause')}<span>暂停</span></button>
   <button class="mi-tile ${stCode===2||(hasPos&&shown===0)?'on':''}" ?disabled=${dis}
    @click=${()=>h.callAux(i.id,'cover','close_cover',{entity_id:i.id},s=>{
     s.attributes.current_position=0;s.state='open';s.attributes['airer.status']=4
    })}>${glyph('arrow-down')}<span>下降</span></button>
  </div>
  ${renderSlider({
   host:h,id:i.id,key:'airer',label:'精细高度（100% 最高）',min:0,max:100,step:1,
   value:pct,unit:'%',fill:'#3d9986',disabled:dis,
   preview3d:v=>({preview3d:v/100,entityIds:[i.id]}),
   ticks:[{value:0,label:'最低'},{value:50,label:'晾晒位'},{value:100,label:'最高'}],
   onCommit:v=>setHeight(v)
  })}
  <div class="mi-sec">晾衣机照明</div>
  <div class="mi-hero ${lon?'mi-on mi-warm':''}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${lon?'照明已开':'照明已关'}</span>
    <strong>${lon?(h.dragVal(a.light,'lbri')??Math.max(1,lbri))+'%':'关'}</strong>
    <small>阳台晾衣机内置 LED</small>
   </div>
   <button class="mi-power ${lon?'on':''}" aria-label="晾衣机照明开关" ?disabled=${ldis}
    @click=${()=>h.callAux(a.light,'light',lon?'turn_off':'turn_on',{entity_id:a.light},s=>{
     s.state=lon?'off':'on';if(!lon&&!s.attributes.brightness)s.attributes.brightness=204
    })}>${powerSvg}</button>
  </div>
  ${renderSlider({
   host:h,id:a.light,key:'lbri',label:'照明亮度',min:1,max:100,step:1,
   value:lon?Math.max(1,lbri):1,unit:'%',fill:'#e7ad48',disabled:ldis,
   ticks:[{value:20,label:'20%'},{value:60,label:'60%'},{value:100,label:'100%'}],
   onCommit:v=>h.callAux(a.light,'light','turn_on',{entity_id:a.light,brightness_pct:v},s=>{
    s.state='on';s.attributes.brightness=Math.round(v*2.55)
   })
  })}
  <div class="mi-sec">附加设置</div>
  <div class="mi-grid2">
   <button class="mi-pill ${aon?'on':''}" aria-pressed=${aon} ?disabled=${adis}
    @click=${()=>h.callAux(a.alarm,'switch',aon?'turn_off':'turn_on',{entity_id:a.alarm},s=>{s.state=aon?'off':'on'})}>
    ${aon?'提示音 · 开':'提示音 · 关'}</button>
  </div>
 `
}

const tvAppPriority:string[]=[]
const tvAppHide=new Set<string>()
export function renderTv(i:Item,h:DetailHost):TemplateResult{
 const a=i.aux!
 const tv=h.stateById(i.id),rem=h.stateById(a.remote),pEnt=h.stateById(a.power)
 const watts=pEnt&&known(pEnt)?Number(pEnt.state):NaN
 const lanOn=tv?.state==='on'
 const isOn=lanOn||(Number.isFinite(watts)&&watts>18)
 const dis=h.offline
 const lanDis=dis||!lanOn
 const rawVol=typeof tv?.attributes.volume_level==='number'?Math.round(tv.attributes.volume_level*100):10
 const drag=h.dragVal(i.id,'tvvol'),vol=drag??rawVol
 const allApps=tv?.attributes.source_list??[]
 const apps=[
  ...tvAppPriority.filter(name=>allApps.includes(name)),
  ...allApps.filter(name=>!tvAppPriority.includes(name)&&!tvAppHide.has(name))
 ].slice(0,12)

 const togglePower=()=>{
  if(isOn){
   if(lanOn){
    h.callAux(i.id,'media_player','turn_off',{entity_id:i.id},s=>{
     s.state='off';if(pEnt)pEnt.state='1.0'
    })
   }else{
    h.callAux(a.ir,'media_player','toggle',{entity_id:a.ir},()=>{if(pEnt)pEnt.state='1.0'})
   }
  }else{
   h.callAux(a.ir,'media_player','select_source',{entity_id:a.ir,source:'Turn On'},()=>{
    if(tv)tv.state='on';if(pEnt)pEnt.state='180.0'
   })
  }
 }
 // Fire-and-forget remote commands so rapid D-pad / volume taps never lock for 5s waiting for state change
 const sendKey=(cmd:string)=>{
  if(lanOn&&rem){
   h.callAux(a.remote,'remote','send_command',{entity_id:a.remote,command:cmd},undefined,{fireAndForget:true})
  }else if(cmd==='volume_up'||cmd==='volume_down'){
   h.callAux(a.ir,'media_player',cmd,{entity_id:a.ir},undefined,{fireAndForget:true})
  }
 }

 return html`
  <div class="mi-tv-top ${isOn?'mi-on mi-cool':''}">
   <div class="mi-tv-state">
    <span class="mi-badge">${lanOn?'在线 · 局域网遥控':isOn?'已开机':'待机中'}</span>
    <strong>${isOn?(lanOn?`音量 ${vol}%`:'已开机'):'待机'}</strong>
   </div>
   <div class="mi-tv-top-btns">
    ${lanOn?html`<button class="mi-pill sm" aria-label="静音" ?disabled=${lanDis} @click=${()=>sendKey('mute')}>静音</button>`:nothing}
    <button class="mi-power sm ${isOn?'on':''}" aria-label=${isOn?'关闭电视':'打开电视'} ?disabled=${dis}
     @click=${togglePower}>${powerSvg}</button>
   </div>
  </div>

  ${lanOn?html`
   <div class="mi-tv-remote">
    <div class="mi-dpad">
     <button class="mi-dp up" aria-label="上" ?disabled=${lanDis} @click=${()=>sendKey('up')}>${glyph('up')}</button>
     <button class="mi-dp left" aria-label="左" ?disabled=${lanDis} @click=${()=>sendKey('left')}>${glyph('left')}</button>
     <button class="mi-dp ok" aria-label="确定" ?disabled=${lanDis} @click=${()=>sendKey('ok')}>OK</button>
     <button class="mi-dp right" aria-label="右" ?disabled=${lanDis} @click=${()=>sendKey('right')}>${glyph('right')}</button>
     <button class="mi-dp down" aria-label="下" ?disabled=${lanDis} @click=${()=>sendKey('down')}>${glyph('down')}</button>
    </div>
    <div class="mi-tv-volcol">
     <button class="mi-pill" aria-label="音量加" ?disabled=${lanDis} @click=${()=>sendKey('volume_up')}>音量 +</button>
     <button class="mi-pill" aria-label="返回" ?disabled=${lanDis} @click=${()=>sendKey('back')}>返回</button>
     <button class="mi-pill" aria-label="音量减" ?disabled=${lanDis} @click=${()=>sendKey('volume_down')}>音量 −</button>
    </div>
   </div>
   <div class="mi-grid3">
    <button class="mi-pill" ?disabled=${lanDis} @click=${()=>sendKey('home')}>主页</button>
    <button class="mi-pill" ?disabled=${lanDis} @click=${()=>sendKey('menu')}>菜单</button>
    <button class="mi-pill" ?disabled=${lanDis} @click=${()=>sendKey('source')}>信号源</button>
   </div>
   ${renderSlider({
    host:h,id:i.id,key:'tvvol',label:'精准音量',min:0,max:100,step:1,
    value:rawVol,unit:'%',fill:'#3d9986',disabled:lanDis,
    onCommit:v=>h.callAux(i.id,'media_player','volume_set',{entity_id:i.id,volume_level:v/100},s=>{s.attributes.volume_level=v/100})
   })}
   ${apps.length?html`<div class="mi-sec">一键打开应用</div>
    <div class="mi-grid2">${apps.map(app=>html`<button class="mi-pill" ?disabled=${lanDis}
     @click=${()=>h.callAux(i.id,'media_player','select_source',{entity_id:i.id,source:app})}>${app}</button>`)}</div>`:nothing}
   <div class="mi-meta-row">
    <span>智能电视</span>
    ${Number.isFinite(watts)?html`<span>插座功率 ${watts.toFixed(0)}W</span>`:nothing}
   </div>
  `:html`
   <div class="mi-sec">开机方式</div>
   <div class="mi-grid2">
    <button class="mi-tile" ?disabled=${dis} @click=${togglePower}>
     <span>红外开机</span><small>唤醒客厅电视</small></button>
    <button class="mi-tile" ?disabled=${dis} @click=${()=>h.callAux(a.ir,'media_player','select_source',{entity_id:a.ir,source:'Input Source Switch'},undefined,{fireAndForget:true})}>
     <span>红外信号源</span><small>切换 HDMI 输入</small></button>
   </div>
   <div class="mi-meta-row">
    <span>智能电视</span>
    ${Number.isFinite(watts)?html`<span>待机功率 ${watts.toFixed(1)}W</span>`:nothing}
   </div>
  `}
 `
}

export function renderBathHeater(i:Item,h:DetailHost){
 const a=i.aux!,states=h.allStates()
 const lightEnt=h.state(i),blowEnt=h.stateById(a.blow),ventEnt=h.stateById(a.ventilation)
 const myEnt=h.stateById(a.my),csEnt=h.stateById(a.cs),heatEnt=h.stateById(a.heat_level)
 const lit=lightEnt?.state==='on'
 const blow=blowEnt?.state==='on',vent=ventEnt?.state==='on'
 const my=myEnt?.state==='on',cs=csEnt?.state==='on'
 const heat=heatEnt?.state??'Off'
 const modes=bathHeaterModes(i,states)
 const anyWork=modes.length>0
 const isWarm=heat==='Low'||heat==='High'||my
 const anyActive=anyWork||lit
 const dis=h.offline

 const toggleLight=()=>h.callAux(i.id,'light',lit?'turn_off':'turn_on',{entity_id:i.id},s=>{s.state=lit?'off':'on'})
 const toggleSw=(id:string,cur:boolean,clearHeat=false)=>h.callAux(id,'switch',cur?'turn_off':'turn_on',{entity_id:id},s=>{
  s.state=cur?'off':'on'
  if(!cur&&clearHeat&&heatEnt)heatEnt.state='Off'
 })
 const setHeat=(val:'Off'|'Low'|'High')=>h.callAux(a.heat_level,'select','select_option',{entity_id:a.heat_level,option:val},s=>{
  s.state=val
  if(val!=='Off'){if(blowEnt)blowEnt.state='off';if(ventEnt)ventEnt.state='off'}
 })
 const stopAll=()=>{
  if(anyWork){
   h.callAux(a.stop,'button','press',{entity_id:a.stop},()=>{
    if(blowEnt)blowEnt.state='off'
    if(ventEnt)ventEnt.state='off'
    if(myEnt)myEnt.state='off'
    if(csEnt)csEnt.state='off'
    if(heatEnt)heatEnt.state='Off'
   },{fireAndForget:true})
  }
  if(lit)toggleLight()
 }

 const heroTitle=anyWork?modes.join(' · '):(lit?'照明已开':'待机')
 const heroSub=anyWork?(lit?'照明同步开启中 · 点右侧一键待机':'运行中 · 点右侧一键待机'):(lit?'浴霸照明开启中':'点击下方功能或热风档位开启')
 const funcs=[
  {label:'照明',icon:'light' as const,on:lit,warm:false,disabled:dis||!known(lightEnt)||h.pending(i.id),click:toggleLight},
  {label:'吹风',icon:'wind' as const,on:blow,warm:false,disabled:dis||!known(blowEnt)||h.pending(a.blow),click:()=>toggleSw(a.blow,blow,true)},
  {label:'换气',icon:'fan' as const,on:vent,warm:false,disabled:dis||!known(ventEnt)||h.pending(a.ventilation),click:()=>toggleSw(a.ventilation,vent,true)},
  {label:'沐浴',icon:'shower' as const,on:my,warm:true,disabled:dis||!known(myEnt)||h.pending(a.my),click:()=>toggleSw(a.my,my)},
  {label:'除湿',icon:'dry' as const,on:cs,warm:false,disabled:dis||!known(csEnt)||h.pending(a.cs),click:()=>toggleSw(a.cs,cs)},
 ]
 const heatOpts:[string,'Off'|'Low'|'High'][]=[['关闭','Off'],['弱暖','Low'],['强暖','High']]

 return html`
  <div class="mi-hero ${anyActive?(isWarm?'mi-on mi-warm':'mi-on mi-cool'):''}">
   <div class="mi-hero-meta">
    <span class="mi-badge">${anyWork?'运行中':lit?'仅照明':'待机中'}</span>
    <strong>${heroTitle}</strong>
    <small>${heroSub}</small>
   </div>
   <button class="mi-power ${anyActive?'on':''}" aria-label=${anyActive?'一键待机关闭全部':'开启照明'} ?disabled=${dis}
    @click=${anyActive?stopAll:toggleLight}>${powerSvg}</button>
  </div>

  <div class="mi-sec">功能控制</div>
  <div class="mi-grid3 bath-functions">${funcs.map(f=>html`
   <button class="mi-tile ${f.on?(f.warm?'on mi-warm-chip':'on'):''}" aria-pressed=${f.on} ?disabled=${f.disabled} @click=${f.click}>
    <span class="mi-tile-ic">${glyph(f.icon)}</span>
    <span>${f.label}</span>
    <small>${f.on?'已开启':'已关闭'}</small>
   </button>`)}</div>

  <div class="mi-sec">取暖温度（热风）</div>
  <div class="mi-grid3">${heatOpts.map(([label,val])=>{
   const on=heat===val
   return html`<button class="mi-pill ${on?(val==='Off'?'on':'on mi-warm-chip'):''}" aria-pressed=${on}
    ?disabled=${dis||!known(heatEnt)||h.pending(a.heat_level)}
    @click=${()=>setHeat(val)}>${label}</button>`
  })}</div>

  <div class="mi-meta-row">
   <span>风暖浴霸</span>
   <span>${anyWork?'点顶部电源键一键停止全部风暖/换气':'照明、吹风、换气、沐浴、除湿与热风'}</span>
  </div>
 `
}
