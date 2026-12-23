import {defineConfig} from 'vite'
import fs from 'node:fs'

const licenses=['three','lit','lit-html','lit-element','@lit/reactive-element']
 .map(pkg=>fs.readFileSync('node_modules/'+pkg+'/LICENSE','utf8').trim())
// Attach notices after minification so the browser bundle is redistributable.
export default defineConfig({
 plugins:[{name:'third-party-notices',enforce:'post',generateBundle(_,files){
  for(const file of Object.values(files))if(file.type==='chunk'){
   file.code=('/*!\n'+[...new Set(licenses)].join('\n\n')+'\n*/\n'+file.code)
  }
 }}],
 build:{
 target:'es2020',outDir:'../skills/ha-3d-home/assets',emptyOutDir:false,
 lib:{entry:'card.ts',formats:['iife'],name:'RoomAtlas',fileName:()=> 'card.js'},
}})
