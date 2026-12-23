export type Point=[number,number,number]
export type Plan={ceiling?:number;view?:{x:number;z:number;width:number;depth:number};dock?:number[];route?:[number,number][];rooms:Record<string,[number,number,number[][]]>,objects:unknown[],walls:[number,number,number,number][]}
export type ApplianceKind='vacuum'|'washer'|'fridge'|'dishwasher'|'airer'|'tv'|'bath_heater'
export interface Item {
 id:string; kind:string; name:string; group:string; room:string
 lamp?:boolean; ac?:boolean; spot?:number; bulb?:Point; accent?:boolean; track?:Point; corner?:Point; single?:'left'|'right'; sheer?:boolean
 mapTransform?:number[];appliance?:ApplianceKind; mapRoom?:string; pin?:Point; aux?:Record<string,string>
}
export const themes={classic:'原版',brick:'LEGO',wood:'日式原木',clay:'粘土手办'}
export type Theme=keyof typeof themes
export const isTheme=(value:unknown):value is Theme=>typeof value==='string'&&Object.prototype.hasOwnProperty.call(themes,value)
export interface Config {plan:Plan;names:Record<string,string>;items:Item[];demo?:boolean;styleMode?:Theme;scripts?:Record<string,string>}
export type Entity={state:string;attributes:{
 unit_of_measurement?:string;brightness?:number;temperature?:number;
 current_temperature?:number;current_humidity?:number;current_position?:number;
 rgb_color?:number[];color_temp_kelvin?:number;color_temp?:number;
 min_color_temp_kelvin?:number;max_color_temp_kelvin?:number;effect?:string;effect_list?:string[];
 supported_features?:number;supported_color_modes?:string[];
 hvac_modes?:string[];hvac_action?:string;fan_mode?:string;fan_modes?:string[];
 swing_mode?:string;swing_modes?:string[];min_temp?:number;max_temp?:number;target_temp_step?:number;
 percentage?:number;percentage_step?:number;preset_mode?:string;preset_modes?:string[];oscillating?:boolean;
 humidity?:number;min_humidity?:number;max_humidity?:number;mode?:string;available_modes?:string[];
 operation_mode?:string;operation_list?:string[];
 volume_level?:number;is_volume_muted?:boolean;entity_picture?:string;media_title?:string;
 device_class?:string;options?:string[];fan_speed?:string;fan_speed_list?:string[];
 'airer.status'?:number;source_list?:string[];
}}
export interface Hass {
 states:Record<string,Entity>;connected?:boolean
 callService?:(domain:string,service:string,data:Record<string,unknown>)=>Promise<unknown>
 callWS?:<T=unknown>(msg:Record<string,unknown>)=>Promise<T>
}
export const layers=['全屋','照明','遮阳','环境','安防'] as const
export type Layer=typeof layers[number]
export const known=(e?:Entity)=>!!e&&!['unavailable','unknown'].includes(e.state)
export const position=(e?:Entity)=>{
 if(!e||!known(e))return null
 const p=e.attributes.current_position
 if(typeof p==='number'&&Number.isFinite(p))return Math.max(0,Math.min(1,p/100))
 return e.state==='closed'?0:null
}
export function brightness(e?:Entity){
 if(e?.state!=='on')return 0
 const b=e.attributes.brightness
 if(b!=null&&Number.isFinite(b))return Math.max(0,Math.min(1,b/255))
 return 1 // relay-only circuits report on/off
}
export function rgb(e?:Entity){
 const a=e?.attributes
 if(a?.rgb_color?.length===3)return a.rgb_color
 const k=a?.color_temp_kelvin??(a?.color_temp?1e6/a.color_temp:3500)
 const t=Math.max(0,Math.min(1,(k-2700)/3800))
 return [255,Math.round(184+t*66),Math.round(112+t*143)]
}
export function matches(i:Item,layer:Layer){
 switch(layer){
 case '照明':return !!i.lamp
 case '遮阳':return !!i.track
 case '安防':return i.kind==='camera'||i.kind==='binary_sensor'||i.name==='人体存在'
 case '环境':return !i.ac&&(['climate','humidifier','fan'].includes(i.kind)||(['温度','湿度'].includes(i.name)))
 default:return true
 }
}
export function friendlyName(i:Item){return i.name}
const labels:Record<string,string>={on:'开',off:'关',unavailable:'暂不可用',unknown:'未知',open:'已打开',closed:'已关闭',opening:'打开中',closing:'关闭中',idle:'待机',paused:'暂停',playing:'播放中',cool:'制冷',heat:'制热',dry:'除湿',auto:'自动','no one':'无人',someone:'有人',docked:'已回充',cleaning:'清扫中',returning:'回充中',error:'异常'}
export const defaultRoborockSegments:Record<string,number>={}
const roborockAliases:Record<string,string>={'客厅':'living','卧室':'master','餐厅':'dining','书房':'study','厨房':'kitchen','玄关':'entry','浴室':'bath','阳台':'balcony'}
export function roborockRoomToKey(name?:string){return name?roborockAliases[name.trim()]??'':''}
export function roborockRoomLabel(name:string|undefined,names:Record<string,string>){
 if(!name)return ''
 const key=roborockRoomToKey(name)
 return key&&names[key]?names[key]:name
}
export function washerActive(i:Item,states?:Record<string,Entity>){
 const a=i.aux;if(!a||!states)return false
 if(states[i.id]?.state!=='on')return false
 if(states[a.running]?.state==='on')return true
 const ph=states[a.phase]?.state
 return !!ph&&known(states[a.phase])&&!['待机/未启动','待机','结束','未启动',''].includes(ph)
}
export function washerRemainingMinutes(i:Item,states?:Record<string,Entity>){
 const a=i.aux;if(!a||!states||!washerActive(i,states))return 0
 const h=Number(states[a.rem_h]?.state),m=Number(states[a.rem_m]?.state)
 return (Number.isFinite(h)?h*60:0)+(Number.isFinite(m)?m:0)
}
export function dishwasherActive(i:Item,states?:Record<string,Entity>){
 const a=i.aux;if(!a||!states)return false
 if(states[i.id]?.state!=='on')return false
 if(states[a.running]?.state==='on')return true
 const ph=states[a.phase]?.state
 return !!ph&&known(states[a.phase])&&!['待机','结束','洗涤完成','未启动',''].includes(ph)
}
export function dishwasherRemainingMinutes(i:Item,states?:Record<string,Entity>){
 const a=i.aux;if(!a||!states||!dishwasherActive(i,states))return 0
 const h=Number(states[a.rem_h]?.state),m=Number(states[a.rem_m]?.state)
 return (Number.isFinite(h)?h*60:0)+(Number.isFinite(m)?m:0)
}
export interface AlertInfo {
 level:'urgent'|'notice'
 text:string
}
export function bathHeaterModes(i:Item,states?:Record<string,Entity>){
 const a=i.aux;if(!a||!states)return [] as string[]
 const modes:string[]=[]
 const heat=states[a.heat_level]?.state
 if(heat==='High')modes.push('强暖')
 else if(heat==='Low')modes.push('弱暖')
 if(states[a.my]?.state==='on')modes.push('沐浴')
 if(states[a.cs]?.state==='on')modes.push('除湿')
 if(states[a.ventilation]?.state==='on')modes.push('换气')
 if(states[a.blow]?.state==='on')modes.push('吹风')
 return modes
}
export function bathHeaterActive(i:Item,states?:Record<string,Entity>){
 return bathHeaterModes(i,states).length>0||states?.[i.id]?.state==='on'
}
export function applianceAlertInfo(i:Item,states?:Record<string,Entity>):AlertInfo|null{
 if(!states)return null
 if(i.kind==='binary_sensor'&&states[i.id]?.state==='on')return {level:'urgent',text:'检测到水浸'}
 const a=i.aux;if(!a)return null
 if(i.appliance==='fridge'){
  if(states[a.door]?.state==='on')return {level:'urgent',text:'冰箱门未关'}
 }
 if(i.appliance==='washer'){
  const msg=states[a.msg]?.state
  if(msg&&!['unavailable','unknown','无','正常','0',''].includes(msg)){
   const urgent=/故障|异常|报错|E\d|漏水|门未关/.test(msg)
   return {level:urgent?'urgent':'notice',text:msg}
  }
  if(states[a.softener]?.state==='无')return {level:'notice',text:'柔顺剂不足'}
  if(states[a.detergent]?.state==='无')return {level:'notice',text:'洗涤剂不足'}
 }
 if(i.appliance==='dishwasher'){
  const doorOpen=states[a.door_closed]?.state==='off'
  const msg=states[a.msg]?.state
  if(doorOpen&&states[i.id]?.state==='on')return {level:'urgent',text:'机门未关'}
  if(msg&&!['unavailable','unknown','无','正常','0','餐具已洗完','餐具已消毒','请运行程序',''].includes(msg)){
   const urgent=/故障|异常|报错|E\d|漏水|请关闭机门|温度过高|门被打开/.test(msg)
   if(urgent)return {level:'urgent',text:msg}
  }
  const lackSalt=states[a.salt_lack]?.state==='on'
  const lackRinse=states[a.rinse_lack]?.state==='on'
  if(lackSalt&&lackRinse)return {level:'notice',text:'专用盐与漂洗剂不足'}
  if(lackSalt)return {level:'notice',text:'专用盐不足'}
  if(lackRinse)return {level:'notice',text:'漂洗剂不足'}
  if(msg&&/清理|清洗|自清洁/.test(msg))return {level:'notice',text:msg}
 }
 if(i.appliance==='vacuum'){
  if(states[a.water_short]?.state==='on')return {level:'urgent',text:'基座缺水'}
  const err=states[a.error]?.state
  if(err&&!['none','ok','unavailable','unknown'].includes(err))return {level:'urgent',text:'机器异常'}
  const derr=states[a.dock_error]?.state
  if(derr&&!['ok','none','unavailable','unknown'].includes(derr))return {level:'urgent',text:'基座异常'}
  const expired=[a.main_brush,a.side_brush,a.filter,a.sensor,a.dock_strainer].some(id=>{
   const v=Number(states[id]?.state);return Number.isFinite(v)&&v<=0
  })
  if(expired)return {level:'notice',text:'耗材到期'}
 }
 return null
}
export function applianceAlert(i:Item,states?:Record<string,Entity>):string{
 return applianceAlertInfo(i,states)?.text??''
}
export function applianceSummary(i:Item,states?:Record<string,Entity>,names?:Record<string,string>):string{
 if(!states)return '暂不可用'
 const e=states[i.id],a=i.aux
 if(!a)return display(i,e)
 if(i.appliance==='fridge'){
  const ft=states[a.fridge_temp],fz=states[a.freezer_temp]
  if(states[a.door]?.state==='on')return '门未关!'
  const s1=known(ft)?ft.state+'°':'—',s2=known(fz)?fz.state+'°':'—'
  return `冷藏 ${s1} · 冷冻 ${s2}`
 }
 if(i.appliance==='washer'){
  const running=washerActive(i,states)
  const rem=washerRemainingMinutes(i,states)
  const phase=states[a.phase]?.state
  if(running){
   const paused=states[a.mode]?.state==='暂停'
   const t=rem>0?(rem>=60?`${Math.floor(rem/60)}时${rem%60}分`:`${rem}分`):''
   return [paused?'已暂停':(phase&&known(states[a.phase])?phase+'中':'运行中'),t].filter(Boolean).join(' · ')
  }
  const al=applianceAlert(i,states)
  if(e?.state==='on')return al?'待机 · '+al:'待机'
  return al||'已关机'
 }
 if(i.appliance==='dishwasher'){
  const running=dishwasherActive(i,states)
  const rem=dishwasherRemainingMinutes(i,states)
  const phase=states[a.phase]?.state
  if(running){
   const paused=states[a.mode]?.state==='暂停'
   const t=rem>0?(rem>=60?`${Math.floor(rem/60)}时${rem%60}分`:`${rem}分`):''
   const pClean=phase&&known(states[a.phase])&&!['待机','未启动',''].includes(phase)?phase:''
   const pLabel=pClean?(pClean.endsWith('中')?pClean:pClean+'中'):'洗涤中'
   return [paused?'已暂停':pLabel,t].filter(Boolean).join(' · ')
  }
  const al=applianceAlert(i,states)
  if(e?.state==='on')return al?'待机 · '+al:'待机'
  return al||'已关机'
 }
 if(i.appliance==='vacuum'){
  const cleaning=states[a.cleaning]?.state==='on'||e?.state==='cleaning'
  const bat=known(states[a.battery])?Math.round(Number(states[a.battery].state))+'%':''
  if(cleaning){
   const rm=roborockRoomLabel(states[a.room]?.state,names??{})
   const prog=known(states[a.progress])&&Number(states[a.progress].state)>0?` ${states[a.progress].state}%`:''
   return `清扫${rm?' · '+rm:''}${prog}`
  }
  if(states[a.drying]?.state==='on')return '烘干拖布'+(bat?' · '+bat:'')
  const st=e?.state==='returning'?'回充中':states[a.charging]?.state==='on'||e?.state==='docked'?'充电中':display(i,e)
  return [st,bat].filter(Boolean).join(' · ')
 }
 if(i.appliance==='airer'){
  const pos=position(e),pct=pos!=null?Math.round(pos*100):null
  const stCode=e?.attributes['airer.status']
  const stText=stCode===1?'上升中':stCode===2?'下降中':pct!=null?(stCode===0||pct===100?'已升至最高':stCode===4||pct===0?'已降至最低':`高度 ${pct}%`):'位置未知'
  const lit=states[a.light]?.state==='on'
  return lit?stText+' · 灯亮':stText
 }
 if(i.appliance==='tv'){
  const p=Number(states[a.power]?.state)
  const lanOn=e?.state==='on'
  const on=lanOn||(Number.isFinite(p)&&p>18)
  if(on){
   const vol=typeof e?.attributes.volume_level==='number'?`音量 ${Math.round(e.attributes.volume_level*100)}%`:''
   const w=Number.isFinite(p)&&p>18?`${Math.round(p)}W`:''
   return ['已开机',vol||w].filter(Boolean).join(' · ')
  }
  return Number.isFinite(p)?`待机 · ${p.toFixed(0)}W`:'待机'
 }
 if(i.appliance==='bath_heater'){
  const modes=bathHeaterModes(i,states)
  const lit=e?.state==='on'
  if(modes.length)return modes.join(' · ')+(lit?' · 照明':'')
  return lit?'照明已开':'待机'
 }
 return display(i,e)
}
export function display(i:Item,e?:Entity){
 if(!e)return '暂不可用'
 if(e.state==='fan_only')return '送风'
 const {state:v,attributes:a}=e
 if(i.kind==='water_heater'&&v!=='unavailable'&&Number(a.current_temperature)>0)return a.current_temperature+' °C'
 if(!known(e))return labels[v]
 if(i.name==='温度'&&['°F','℉'].includes(a.unit_of_measurement||''))return ((Number(v)-32)*5/9).toFixed(1)+'°C'
 if(i.kind==='binary_sensor')return v==='on'?'检测到水':'正常'
 if(i.track&&position(e)!=null)return '开度 '+Math.round(position(e)!*100)+'%'
 if(i.kind==='light'&&v==='on'&&a.brightness!=null)return Math.round(brightness(e)*100)+'%'
 return labels[v]??(v+(a.unit_of_measurement||''))
}
