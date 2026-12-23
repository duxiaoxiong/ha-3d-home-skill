import {html,svg,type TemplateResult} from 'lit'
import type {Item} from './model'

export type DeviceIconKey=
 |'vacuum'|'washer'|'fridge'|'dishwasher'|'airer'|'bath_heater'|'tv'
 |'spot'|'lamp'|'curtain'|'sheer'|'climate'|'camera'|'water_heater'
 |'water_alert'|'air_fresh'|'fan'|'humidifier'|'speaker'|'plug'|'switch'
 |'thermometer'|'humidity'|'presence'|'illuminance'|'battery'|'network'|'pet_feeder'|'gauge'

type SvgBody=ReturnType<typeof svg>

const GLYPHS:Record<DeviceIconKey,SvgBody>={
 vacuum:svg`
  <circle cx="12" cy="12" r="8.2"/>
  <path d="M7.2 7.5a6.8 6.8 0 0 1 9.6 0"/>
  <circle cx="12" cy="12" r="2.3" class="dev-ic-fill"/>
  <path d="M10.5 16.8h3"/>
 `,
 washer:svg`
  <rect x="4.5" y="3.5" width="15" height="17" rx="2.4"/>
  <path d="M4.5 7.5h15M7.8 5.5h2.4M15.8 5.5h.01"/>
  <circle cx="12" cy="14" r="4.1" class="dev-ic-fill"/>
  <path d="M9.4 14.3c.8-.9 1.8-.9 2.6 0s1.8.9 2.6 0"/>
 `,
 fridge:svg`
  <rect x="5.5" y="3" width="13" height="18" rx="2.4" class="dev-ic-fill"/>
  <path d="M5.5 10.5h13M8.8 6.2v2.2M8.8 13v3.5"/>
 `,
 dishwasher:svg`
  <rect x="4.5" y="3.5" width="15" height="17" rx="2.4"/>
  <path d="M4.5 7.5h15M7.8 5.5h3M15.8 5.5h.01M7.5 17.2h9"/>
  <circle cx="10.2" cy="13.4" r="2.2" class="dev-ic-fill"/>
  <path d="M14.3 11.4h2.5v2.6a1.25 1.25 0 0 1-2.5 0v-2.6z"/>
 `,
 airer:svg`
  <path d="M10.2 6.8a1.9 1.9 0 1 1 3.3 1.3c-.6.6-1.5 1-1.5 2.1"/>
  <path d="M12 10.2L4.2 15.6a1.4 1.4 0 0 0 .8 2.5h14a1.4 1.4 0 0 0 .8-2.5L12 10.2z" class="dev-ic-fill"/>
 `,
 bath_heater:svg`
  <rect x="4" y="4.5" width="16" height="6.5" rx="2.2" class="dev-ic-fill"/>
  <path d="M7.5 7.75h9M7.5 14c-.8 1.2-.8 2.2 0 3.3s.8 2.1 0 3.2M12 14c-.8 1.2-.8 2.2 0 3.3s.8 2.1 0 3.2M16.5 14c-.8 1.2-.8 2.2 0 3.3s.8 2.1 0 3.2"/>
 `,
 tv:svg`
  <rect x="3" y="5" width="18" height="11.5" rx="2.2" class="dev-ic-fill"/>
  <path d="M12 16.5v3M8 19.5h8"/>
 `,
 spot:svg`
  <path d="M4.5 5.5h15"/>
  <path d="M7.5 5.5l1.1 4.2a1.6 1.6 0 0 0 1.55 1.2h3.7a1.6 1.6 0 0 0 1.55-1.2l1.1-4.2" class="dev-ic-fill"/>
  <path d="M12 14.2v4.8M8.2 13.8l-1.7 4.2M15.8 13.8l1.7 4.2"/>
 `,
 lamp:svg`
  <path d="M9.4 16c-.2-1.1-.7-2-1.36-2.84a5.6 5.6 0 1 1 7.92 0c-.66.84-1.16 1.74-1.36 2.84z" class="dev-ic-fill"/>
  <path d="M9.6 18.6h4.8M10.6 21h2.8"/>
 `,
 curtain:svg`
  <path d="M3 4.5h18"/>
  <path d="M5 4.5h5.2c-.3 5.2-1.2 10.6-3.2 15.5H5V4.5z" class="dev-ic-fill"/>
  <path d="M19 4.5h-5.2c.3 5.2 1.2 10.6 3.2 15.5H19V4.5z" class="dev-ic-fill"/>
 `,
 sheer:svg`
  <path d="M3 4.5h18M5 4.5v15.5M19 4.5v15.5M8.2 4.5c-.2 5.4-.8 10.5-1.8 15.5M15.8 4.5c.2 5.4.8 10.5 1.8 15.5"/>
  <path d="M10.8 8v10M13.2 8v10" stroke-dasharray="1.8 2.4" opacity=".68"/>
 `,
 climate:svg`
  <rect x="3" y="4.5" width="18" height="8.5" rx="2.3" class="dev-ic-fill"/>
  <path d="M6.5 10h11M16.2 7.2h.01M8.5 16c-.6 1.2-.6 2.3 0 3.5M12 16v3.5M15.5 16c.6 1.2.6 2.3 0 3.5"/>
 `,
 camera:svg`
  <circle cx="12" cy="9.8" r="6" class="dev-ic-fill"/>
  <circle cx="12" cy="9.8" r="2.2"/>
  <path d="M12 15.8v3.7M8 19.5h8"/>
 `,
 water_heater:svg`
  <path d="M5.5 9.5h10.5v5.8a4.2 4.2 0 0 1-4.2 4.2H9.7a4.2 4.2 0 0 1-4.2-4.2V9.5z" class="dev-ic-fill"/>
  <path d="M16 11h1.6a2.1 2.1 0 0 1 0 4.2H16M9 6.5c0-1 .7-1.4.7-2.4M12.5 6.5c0-1 .7-1.4.7-2.4"/>
 `,
 water_alert:svg`
  <path d="M12 3.5C9 7.5 6.8 10.6 6.8 13.7a5.2 5.2 0 0 0 10.4 0c0-3.1-2.2-6.2-5.2-10.2z" class="dev-ic-fill"/>
  <path d="M12 10.6v3.2M12 16.2h.01"/>
 `,
 air_fresh:svg`
  <path d="M3.5 8.5h11a2.2 2.2 0 1 0-2-3.1M3.5 12.5h14.5a2.2 2.2 0 1 1-2 3.1M3.5 16.5h8.2a2 2 0 1 1-1.8 2.8"/>
 `,
 fan:svg`
  <circle cx="12" cy="12" r="2" class="dev-ic-fill"/>
  <path d="M12 10V5.6a2.4 2.4 0 0 1 4.4-1.2M14 12h4.4a2.4 2.4 0 0 1 1.2 4.4M12 14v4.4a2.4 2.4 0 0 1-4.4 1.2M10 12H5.6a2.4 2.4 0 0 1-1.2-4.4"/>
 `,
 humidifier:svg`
  <rect x="6.5" y="10.5" width="11" height="9.5" rx="2.5" class="dev-ic-fill"/>
  <path d="M9.5 15.2h5M9.2 7.5c0-1 .6-1.5.6-2.5M12 7.5V4M14.8 7.5c0-1 .6-1.5.6-2.5"/>
 `,
 speaker:svg`
  <rect x="6" y="3.5" width="12" height="17" rx="2.5"/>
  <circle cx="12" cy="7.5" r=".8" fill="currentColor" stroke="none"/>
  <circle cx="12" cy="14.5" r="3" class="dev-ic-fill"/>
 `,
 plug:svg`
  <rect x="4.5" y="4.5" width="15" height="15" rx="3" class="dev-ic-fill"/>
  <path d="M9.5 9.2v2.4M14.5 9.2v2.4M12 14v1.8"/>
 `,
 switch:svg`
  <rect x="5" y="3.5" width="14" height="17" rx="2.5"/>
  <rect x="9.5" y="7.5" width="5" height="9" rx="1.2" class="dev-ic-fill"/>
  <path d="M9.5 12h5"/>
 `,
 thermometer:svg`
  <path d="M14 14.3V5.5a2 2 0 0 0-4 0v8.8a3.4 3.4 0 1 0 4 0z" class="dev-ic-fill"/>
  <path d="M12 11.5v5.3"/>
 `,
 humidity:svg`
  <path d="M12 3.5C9 7.5 6.8 10.6 6.8 13.7a5.2 5.2 0 0 0 10.4 0c0-3.1-2.2-6.2-5.2-10.2z" class="dev-ic-fill"/>
  <path d="M9.8 15.8l4.4-4.4M10.2 12h.01M13.8 15.4h.01"/>
 `,
 presence:svg`
  <circle cx="12" cy="7.6" r="2.4" class="dev-ic-fill"/>
  <path d="M7.5 19.2a4.5 4.5 0 0 1 9 0M5 11.2a7.5 7.5 0 0 1 2.2-5.2M19 11.2a7.5 7.5 0 0 0-2.2-5.2"/>
 `,
 illuminance:svg`
  <circle cx="12" cy="12" r="3.6" class="dev-ic-fill"/>
  <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18"/>
 `,
 battery:svg`
  <rect x="3.8" y="7.5" width="14.6" height="9" rx="2" class="dev-ic-fill"/>
  <path d="M20.4 10.4v3.2M8 10.8v2.4M11.6 10.8v2.4"/>
 `,
 network:svg`
  <path d="M4.2 9.8a11 11 0 0 1 15.6 0M7.4 13.2a6.6 6.6 0 0 1 9.2 0M10.6 16.6a2.4 2.4 0 0 1 2.8 0"/>
  <circle cx="12" cy="19.2" r=".9" fill="currentColor" stroke="none"/>
 `,
 pet_feeder:svg`
  <path d="M5 13h14l1.2 5.2a1.4 1.4 0 0 1-1.36 1.8H5.16a1.4 1.4 0 0 1-1.36-1.8L5 13z" class="dev-ic-fill"/>
  <path d="M7.8 13a4.2 4.2 0 0 1 8.4 0"/>
  <circle cx="10.2" cy="7.2" r=".9" fill="currentColor" stroke="none"/>
  <circle cx="13.8" cy="7.2" r=".9" fill="currentColor" stroke="none"/>
 `,
 gauge:svg`
  <path d="M4.6 16.8a8.4 8.4 0 1 1 14.8 0M12 15.2l3.4-4.4"/>
  <circle cx="12" cy="15.2" r="1.4" class="dev-ic-fill"/>
 `,
}

export function deviceIconKey(i:Item):DeviceIconKey{
 if(i.appliance)return i.appliance
 if(i.name==='电视')return 'tv'
 if(i.lamp)return i.spot!=null||i.name.includes('射灯')?'spot':'lamp'
 if(i.track)return i.sheer?'sheer':'curtain'
 switch(i.kind){
 case 'climate':return 'climate'
 case 'camera':return 'camera'
 case 'water_heater':return 'water_heater'
 case 'binary_sensor':return 'water_alert'
 case 'fan':return i.name.includes('新风')||i.id.includes('air_fresh')?'air_fresh':'fan'
 case 'humidifier':return 'humidifier'
 case 'media_player':return 'speaker'
 case 'cover':return 'airer'
 case 'vacuum':return 'vacuum'
 case 'switch':return i.name.includes('插座')?'plug':'switch'
 case 'light':return 'lamp'
 default:
  if(i.name==='温度')return 'thermometer'
  if(i.name==='湿度')return 'humidity'
  if(i.name==='人体存在')return 'presence'
  if(i.name==='照度')return 'illuminance'
  if(i.name==='电量')return 'battery'
  if(i.name.includes('联网'))return 'network'
  if(i.name.includes('饭碗')||i.id.includes('pet_feeder'))return 'pet_feeder'
  return 'gauge'
 }
}

export function deviceIconByKey(key:DeviceIconKey):TemplateResult{
 return html`<svg class="dev-ic" viewBox="0 0 24 24" aria-hidden="true">${GLYPHS[key]}</svg>`
}

export function deviceIcon(i:Item):TemplateResult{
 return deviceIconByKey(deviceIconKey(i))
}
