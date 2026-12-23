import {friendlyName,type Item} from './model'

export const limit=6
export function defaults(_room:string,items:Item[]){return items.slice(0,limit).map(i=>i.id)}
export function readPins(key:string,room:string,items:Item[]){
 try{
  const saved=JSON.parse(localStorage.getItem(key)??'null')
  if(Array.isArray(saved)){
   const valid=items.map(i=>i.id)
   const ids=Array.from(new Set<string>(saved.filter(id=>valid.includes(id))))
   if(ids.length)return ids.slice(0,limit)
  }
 }catch{ /* A restricted WebView can still use defaults. */ }
 return defaults(room,items)
}
export const shortName=friendlyName
