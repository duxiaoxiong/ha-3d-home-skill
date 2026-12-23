import {heights} from './elevation.mjs'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Substitute only the four proxy bodies. The rest of the installation
// belongs to the plan and is shared by WebGL, 2D and the exchange model.
const bodies=new Set(['121518','42474c','f4f3ef','181b1f'])
export function surroundings(objects){
 return objects.filter(p=>!p[10])
}

// One static batch. +Z faces the user in local coordinates. Dimensions are
// fitted to the plan's cabinet heights; the original plan is not metric.
export function applianceGeometry(objects,theme,mounts){
 const parts=[]
 const brick=theme==='brick',clay=theme==='clay',wood=theme==='wood'
 const steel=wood?'bcb6aa':clay?'b9b7b7':'adb6bc'
 const white=wood?'f4f0e4':clay?'f8f2eb':'f5f6f4'
 const dark=brick?'31363a':clay?'414044':'292b2c'
 const black=clay?'242225':'101314'
 const has=color=>!!mounts[color]
 let origin,angle,kx,ky,kz,offset
 function mount(x,z,a,width,height,depth,base=0){
  origin=[x-374,z-240];angle=a;kx=width;ky=height;kz=depth;offset=base
 }
 function add(g,c,x,y,z){
  if(g.index)g=g.toNonIndexed()
  g.translate(x,y,z).scale(kx,ky,kz).rotateY(angle).translate(origin[0],offset,origin[1])
  const color=new T.Color('#'+c),p=g.attributes.position
  const rgb=new Float32Array(p.count*3)
  for(let i=0;i<p.count;i++)color.toArray(rgb,i*3)
  g.setAttribute('color',new T.BufferAttribute(rgb,3))
  parts.push(g)
 }
 function box(c,x,y,z,w,h,d,r=.1){
  const radius=Math.min(clay?r*2:r,w/2,h/2,d/2)
  add(brick||radius<.06?new T.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,1,radius),c,x,y,z)
 }
 function dial(c,x,y,z,r,d){
  add(new T.CylinderGeometry(r,r,d,brick?12:48).rotateX(Math.PI/2),c,x,y,z)
 }
 if(has('42474c')){
  mount(...mounts['42474c'],1.5,heights.washer,1.25)
  box('3c3b3a',0,13.12,-12,20,26,24,.26)
  box('151617',0,24.12,.083,19.94,3.79,.3)
  // Smoked top strip, right-hand circular selector and split chrome pull.
  dial(steel,4.95,24.22,.32,1.145,.16)
  dial(black,4.95,24.22,.43,1.064,.14)
  for(const y of [23.88,24.71]){
   box('424241',8.87,y,.26,1.67,.69,.08)
   dial('a59b86',8.87,y,.32,.166,.09)
  }
  box(steel,-8.08,25.25,.27,1.8,.34,.08)
  for(const side of [-1,1])box(steel,side*6.11,21.83,.21,7.27,.64,.43)
  box('252324',0,21.83,.19,5,.72,.42)
  box(steel,0,21.83,.43,2.53,.12,.08)
  for(const [c,r,z] of [[black,8.86,.13],[steel,8.47,.32],[black,8.14,.48],['262829',6.66,.64],['171a1b',6.02,.79],['262827',5.37,.95]]){
   dial(c,0,12.11,z,r,.28)
  }
  add(new T.TorusGeometry(5.1,.092,6,32,1.21).rotateZ(1.15),steel,0,12.11,1.13)
  add(new T.TorusGeometry(4.61,.16,6,32,1.87).rotateZ(3.94),'53575a',0,12.11,1.1)
  dial('242526',7.55,2.12,.04,1.88,.13)
  dial('3a3937',7.55,2.12,.13,1.76,.1)
 }
 if(has('181b1f')){
  mount(...mounts['181b1f'],heights.dishwasher,heights.dishwasher,heights.dishwasher,1.9)
  const k=23.6/768,w=598*k,d=578*k
  box(black,0,11.8,-d/2,w,23.6,d,.16)
  box('121415',0,11.12,.095,w-.16,20,.24)
  box('0c0e10',0,22.36,.135,w-.14,2.44,.31)
  box('373637',0,21.12,.245,w-.28,.075,.083)
  box('686360',0,2.22,.244,1.47,.2,.092)
  // Small energy label at the upper right of the uninterrupted glass.
  box(white,7.94,19.75,.23,1.2,1.96,.056)
  for(let i=0;i<3;i++)box(['448668','dcb453','b5b7b6'][i],7.94,20.47-i*.39,.27,.95,.3,.04)
 }
 if(has('f4f3ef')){
  mount(...mounts['f4f3ef'],1.28,heights.fridge,1.15)
  box('b0afa9',0,27,-14.6,30.93,53.6,27.4,.28)
  for(const side of [-1,1]){
   box(white,side*7.79,36.04,-.48,15.36,35.72,2.54,.31)
   box(white,side*7.79,8.94,-.48,15.36,16.94,2.54,.31)
   box('999993',side*7.79,17.81,-.31,15.15,.71,1.42)
  }
  box('507395',12.8,47,.91,2.85,6.61,.23)
  box('f2f0e2',12.8,47,1.04,2.62,5.69,.09)
  for(let i=0;i<4;i++)box(['579775','b0bb72','efc05a','dd9464'][i],12.2,49-i*.4,1.1,.68+i*.22,.36,.06)
 }
 if(has('121518')){
  mount(...mounts['121518'],heights.tv,heights.tv,1,7.64)
  box(black,0,33.47,-1.3,59,33.75,2.6,.2)
  box(steel,0,16.85,.046,2.21,.13,.12)
 }
 return parts.length?mergeGeometries(parts):new T.BufferGeometry()
}
