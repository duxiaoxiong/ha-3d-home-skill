// Shared reference finishes. Keep the original material IDs in the plan:
// fabrication details (studs, grain, tufting) use these as semantic keys.
const matches={
 f4f0e8:'f1ede5',fffdf5:'f9f7f1',bcd9da:'b2c0bd',bfd6d8:'b9c5c3',bfd0cb:'c4c8be',
 '758682':'989997','37433e':'484743',b9b3a7:'dfdad0',eeeae2:'eeeae1',
 '81432f':'884b2c',a25d42:'955232',ba7350:'ab6035',b86d4e:'a15a35',a45b3d:'975535',
 e1907c:'e3c7c1',e6dac7:'d8d3bf',aabcce:'a4b2bd',c49465:'c2a383',ddb782:'c2a37d'
}
const floors={stone:'e5dac8',plank:'c6a887',bath:'d3c0a5',kitchen:'dbceba',balcony:'dac8ae'}
const tones={classic:null,wood:[219,180,130,.115],clay:[246,214,197,.105],brick:[225,218,206,.038]}
const cache=new Map()
export function finish(src,theme='classic'){
 const ref=matches[src]??src
 if(!tones[theme])return ref
 const key=theme+ref
 if(cache.has(key))return cache.get(key)
 const [r,g,b,weight]=tones[theme]
 const hex=[r,g,b].map((t,i)=>{
  const c=parseInt(ref.slice(2*i,2*i+2),16)
  return Math.round(c+(t-c)*weight).toString(16).padStart(2,'0')
 }).join('')
 cache.set(key,hex)
 return hex
}
export function floorFinish(room,theme){
 const base=room.includes('bath')?'bath':['master','parents','kids','study'].includes(room)?'plank':
  ['balcony','kitchen'].includes(room)?room:'stone'
 return finish(floors[base],theme)
}
