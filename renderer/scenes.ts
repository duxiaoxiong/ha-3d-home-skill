import {html,svg,type TemplateResult} from 'lit'
import {
 Entity,Item,
 applianceAlertInfo,applianceSummary,bathHeaterModes,dishwasherActive,known,position,washerActive
} from './model'

export type HomeSceneId='away'|'home'|'sleep'|'movie'
export type CurtainPreset='open'|'daylight'|'close'

export const BEDROOM_AMBIENT_LIGHTS:Record<string,string>={}
export interface RoomPowerSnapshot {
 lights:Item[]
 ambientIds:string[]
 climates:Item[]
 bathHeaters:Item[]
 fans:Item[]
 humidifiers:Item[]
 tv:Item|null
 count:number
 summary:string
}

export interface AwayPreview {
 lights:Item[]
 ambientIds:string[]
 climates:Item[]
 bathHeaters:Item[]
 fans:Item[]
 humidifiers:Item[]
 tv:Item|null
 total:number
 chips:string[]
 lightRooms:string[]
 climateRooms:string[]
 keeping:{name:string;detail:string}[]
 alerts:{level:'urgent'|'notice';text:string}[]
}

export interface HomeCounts {
 litLights:number
 onClimates:number
 onEnvAux:number
 openCurtains:number
 totalCurtains:number
 airFreshOn:boolean
}

export function isTvActive(i:Item,states?:Record<string,Entity>){
 if(i.appliance!=='tv'||!states)return false
 const e=states[i.id]
 const p=Number(states[i.aux?.power??'']?.state)
 return (known(e)&&e?.state!=='off')||(Number.isFinite(p)&&p>18)
}

export function isSafeFan(i:Item){
 return i.kind==='fan'&&!i.id.includes('air_fresh')
}

export function inspectRoomPower(room:string,items:Item[],states?:Record<string,Entity>):RoomPowerSnapshot{
 const roomItems=items.filter(i=>i.room===room&&!i.ac)
 const lights=roomItems.filter(i=>i.bulb&&states?.[i.id]?.state==='on')
 const amb=BEDROOM_AMBIENT_LIGHTS[room]
 const ambientIds=amb&&states?.[amb]?.state==='on'?[amb]:[]
 const climates=roomItems.filter(i=>i.kind==='climate'&&known(states?.[i.id])&&states?.[i.id]?.state!=='off')
 const bathHeaters=roomItems.filter(i=>i.appliance==='bath_heater'&&bathHeaterModes(i,states).length>0)
 const fans=roomItems.filter(i=>isSafeFan(i)&&states?.[i.id]?.state==='on')
 const humidifiers=roomItems.filter(i=>i.kind==='humidifier'&&states?.[i.id]?.state==='on')
 const tv=roomItems.find(i=>isTvActive(i,states))??null

 const lightCnt=lights.length+ambientIds.length
 const parts:string[]=[]
 if(lightCnt)parts.push(`${lightCnt}灯`)
 if(climates.length)parts.push(`${climates.length}空调`)
 if(bathHeaters.length)parts.push('浴霸')
 if(fans.length)parts.push(`${fans.length}风扇`)
 if(humidifiers.length)parts.push('加湿器')
 if(tv)parts.push('电视')
 const count=lightCnt+climates.length+bathHeaters.length+fans.length+humidifiers.length+(tv?1:0)
 return {lights,ambientIds,climates,bathHeaters,fans,humidifiers,tv,count,summary:parts.join(' · ')}
}

export function inspectHomeCounts(items:Item[],states?:Record<string,Entity>):HomeCounts{
 let litLights=items.filter(i=>i.bulb&&states?.[i.id]?.state==='on').length
 for(const amb of Object.values(BEDROOM_AMBIENT_LIGHTS)){
  if(states?.[amb]?.state==='on')litLights++
 }
 const onClimates=items.filter(i=>i.kind==='climate'&&known(states?.[i.id])&&states?.[i.id]?.state!=='off').length
 const onFans=items.filter(i=>isSafeFan(i)&&states?.[i.id]?.state==='on').length
 const onHum=items.filter(i=>i.kind==='humidifier'&&states?.[i.id]?.state==='on').length
 const onBath=items.filter(i=>i.appliance==='bath_heater'&&bathHeaterModes(i,states).length>0).length
 const curtains=items.filter(i=>i.track)
 const openCurtains=curtains.filter(i=>(position(states?.[i.id])??0)>0.05).length
 const airFreshOn=items.some(i=>i.kind==='fan'&&i.id.includes('air_fresh')&&states?.[i.id]?.state==='on')
 return {litLights,onClimates,onEnvAux:onFans+onHum+onBath,openCurtains,totalCurtains:curtains.length,airFreshOn}
}

export function inspectAway(items:Item[],states:Record<string,Entity>|undefined,names:Record<string,string>):AwayPreview{
 const lights=items.filter(i=>i.bulb&&states?.[i.id]?.state==='on')
 const ambientIds=Object.values(BEDROOM_AMBIENT_LIGHTS).filter(id=>states?.[id]?.state==='on')
 const climates=items.filter(i=>i.kind==='climate'&&known(states?.[i.id])&&states?.[i.id]?.state!=='off')
 const bathHeaters=items.filter(i=>i.appliance==='bath_heater'&&bathHeaterModes(i,states).length>0)
 const fans=items.filter(i=>isSafeFan(i)&&states?.[i.id]?.state==='on')
 const humidifiers=items.filter(i=>i.kind==='humidifier'&&states?.[i.id]?.state==='on')
 const tv=items.find(i=>isTvActive(i,states))??null

 const lightCnt=lights.length+ambientIds.length
 const chips:string[]=[]
 if(lightCnt)chips.push(`${lightCnt} 盏照明`)
 if(climates.length)chips.push(`${climates.length} 台空调`)
 if(bathHeaters.length)chips.push(`${bathHeaters.length} 台浴霸`)
 if(fans.length)chips.push(`${fans.length} 台风扇`)
 if(humidifiers.length)chips.push('加湿器')
 if(tv)chips.push('客厅电视待机')

 const uniqRooms=(arr:Item[])=>Array.from(new Set(arr.map(i=>names[i.room]??i.room)))
 const lightRooms=uniqRooms(lights)
 const climateRooms=uniqRooms(climates)

 const keeping:{name:string;detail:string}[]=[]
 const alerts:{level:'urgent'|'notice';text:string}[]=[]
 for(const i of items){
  if(i.appliance==='washer'&&washerActive(i,states)){
   keeping.push({name:'滚筒洗衣机',detail:applianceSummary(i,states,names)})
  }else if(i.appliance==='dishwasher'&&dishwasherActive(i,states)){
   keeping.push({name:'洗碗机',detail:applianceSummary(i,states,names)})
  }else if(i.appliance==='vacuum'){
   const active=states?.[i.aux?.cleaning??'']?.state==='on'||states?.[i.id]?.state==='cleaning'
   if(active)keeping.push({name:'扫地机',detail:applianceSummary(i,states,names)})
  }
  const al=applianceAlertInfo(i,states)
  if(al&&al.level==='urgent'){
   alerts.push({level:'urgent',text:`${names[i.room]??''} · ${al.text}`})
  }
 }
 const total=lightCnt+climates.length+bathHeaters.length+fans.length+humidifiers.length+(tv?1:0)
 return {lights,ambientIds,climates,bathHeaters,fans,humidifiers,tv,total,chips,lightRooms,climateRooms,keeping,alerts}
}

export function sceneIcon(kind:'away'|'home'|'sleep'|'movie'|'lights_off'|'climate_off'|'fan_off'|'curtain'|'power'|'shield'):TemplateResult{
 switch(kind){
 case 'away':
  return html`${svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`}`
 case 'home':
  return html`${svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/></svg>`}`
 case 'sleep':
  return html`${svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/><path d="M16 4l.7 1.8L18.5 6.5l-1.8.7L16 9l-.7-1.8-1.8-.7 1.8-.7z"/></svg>`}`
 case 'movie':
  return html`${svg`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="12" rx="2.5"/><path d="M10 9l5 2.5L10 14V9z" fill="currentColor" stroke="none"/><path d="M8 20h8"/></svg>`}`
 case 'lights_off':
  return html`${svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M8.5 14.5A5.5 5.5 0 0 1 7.6 7.4M11 4.6a5.5 5.5 0 0 1 5.8 8.7c-.6.7-1.3 1.5-1.6 2.7H9.5"/><path d="M3 3l18 18"/></svg>`}`
 case 'climate_off':
  return html`${svg`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="9" rx="2.5"/><path d="M7 10h10"/><path d="M8 18l8-14" stroke-width="1.9"/></svg>`}`
 case 'fan_off':
  return html`${svg`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.2"/><path d="M12 9.8V5.5a2.5 2.5 0 0 1 4.6-1.3"/><path d="M14.2 12h4.3a2.5 2.5 0 0 1 1.3 4.6"/><path d="M12 14.2v4.3a2.5 2.5 0 0 1-4.6 1.3"/><path d="M9.8 12H5.5a2.5 2.5 0 0 1-1.3-4.6"/><path d="M3 3l18 18"/></svg>`}`
 case 'curtain':
  return html`${svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18"/><path d="M5 4v16M19 4v16"/><path d="M5 4c3 3 3 10 0 16M19 4c-3 3-3 10 0 16"/></svg>`}`
 case 'shield':
  return html`${svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>`}`
 default:
  return html`${svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9"/><path d="M6.5 6.5a8.5 8.5 0 1 0 11 0"/></svg>`}`
 }
}
