// HomeThree is bundled locally by home.py. Coordinates are millimetres.
const T=HomeThree
const tag='room-atlas-card'
class RoomAtlas extends HTMLElement {
  constructor(){
    super()
    this.attachShadow({mode:'open'})
  }
  getCardSize(){return 8}
  setConfig(config){
    if(!config.plan?.rooms?.length)throw Error('缺少户型 plan，请使用生成的 card.yaml')
    this.plan=config.plan
    if(this.isConnected)this.mount()
  }
  set hass(ha){
    const previous=this.ha
    this.ha=ha
    if(!previous||this.plan?.devices.some(d=>d.entity&&previous.states?.[d.entity]!==ha?.states?.[d.entity]))this.refresh()
  }
  connectedCallback(){if(this.plan)this.mount()}
  disconnectedCallback(){this.release()}
  release(){
    this.observer?.disconnect()
    this.scene?.traverse(o=>{o.material?.dispose();o.geometry?.dispose()})
    this.renderer?.dispose()
    this.renderer=this.scene=this.view=null
    this.actions=[]
  }
  mount(){
    this.release()
    const root=this.shadowRoot,p=this.plan
    root.innerHTML=`<style>
      :host{display:block;font:15px/1.5 system-ui,"PingFang SC",sans-serif}
      *{box-sizing:border-box}
      [hidden]{display:none!important}
      article{--glass:#ffffff65;--edge:#ffffffbb;--line:#27423520;--accent:#245b50;--muted:#526963;
        color:#213e37;background:radial-gradient(ellipse at 18% 60%,#c5d9d0aa,transparent 55%),radial-gradient(ellipse at 84% 60%,#f9d4ab99,transparent 55%),#f2f2ec;
        border-radius:24px;overflow:hidden;padding:clamp(14px,3vw,32px)}
      article.night{--glass:#e9f2ff11;--edge:#ffffff25;--line:#cedef226;--accent:#a4e4cd;--muted:#b1c1c6;color:#eff6f7;
        background:radial-gradient(ellipse at 24% 55%,#274247,transparent 64%),radial-gradient(ellipse at 86% 54%,#393940,transparent 56%),#15202c}
      header,nav,footer,.scenes,.tools,.group{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
      header,.bottom{justify-content:space-between}
      strong{display:block;font-size:23px;letter-spacing:.04em;font-weight:600}
      small,output{color:var(--muted);font-size:13px}
      button,.panel{color:inherit;font:inherit;border:1px solid var(--edge);background:var(--glass);backdrop-filter:blur(16px) saturate(125%);-webkit-backdrop-filter:blur(16px) saturate(125%);border-radius:15px}
      button{min-height:44px;padding:7px 15px;cursor:pointer;transition:background .18s}
      button:not(:disabled):hover{border-color:var(--accent)}
      button:disabled{cursor:default;color:var(--muted)}
      button[aria-pressed=true],.confirm{background:#205b4edb;color:white}
      .night button[aria-pressed=true],.night .confirm{background:#96cdbc44;color:#d2fff1;border-color:#9ecfb980}
      button[data-lit=true]{background:#ffce695e;color:#684609;border-color:#e8b44e95}
      .night button[data-lit=true]{background:#f9b84533;color:#ffdc8a}
      section{height:clamp(250px,51vh,570px);position:relative}
      canvas{display:block;height:100%;width:100%;touch-action:pan-y}
      aside{position:absolute;inset:0;pointer-events:none}
      aside button{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;white-space:nowrap;box-shadow:0 3px 12px #3b302017;background:#ffffffe6;max-width:44%;overflow:hidden;text-overflow:ellipsis;padding:4px 12px;font-weight:500}
      .night aside button{background:#182430dd}
      .bottom{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
      .panel{margin-top:16px;padding:14px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between}
      .panel b{font-size:14px}
      .panel p{margin:2px 0;color:var(--muted);font-size:13px}
      .scenes button{border-radius:99px}
      output:not(:empty){display:block;margin-top:10px}
      @media(max-width:520px){button{padding:7px 11px;font-size:14px}strong{font-size:19px}.tools button{padding:5px 9px}
        header{gap:10px}.group,.tools{gap:5px}.panel{padding:12px}.bottom{gap:10px}section{height:clamp(240px,40vh,350px)}}
    </style><article><header><div><strong>全屋空间</strong><small></small></div><div class="tools"></div></header>
    <section><canvas aria-label="户型图"></canvas><aside></aside></section>
    <div class="bottom"><nav aria-label="房间"></nav><div class="scenes" aria-label="模拟场景"></div></div>
    <div class="panel"><b class="where"></b><footer aria-label="设备"></footer></div>
    <div class="panel preflight" hidden><div><b>离家前确认</b><p></p><p></p></div><div class="group"></div></div>
    <output aria-live="polite"></output></article>`
    const q=s=>root.querySelector(s)
    this.view=q('section')
    this.canvas=q('canvas')
    this.hint=q('small')
    this.focus=null;this.yaw=-.38;this.flat=false
    this.lamps=new Map();this.walls=[];this.floors=new Map();this.night=false
    this.sim=p.devices.map(d=>d.demo??'unknown')
    const scene=this.scene=new T.Scene()
    this.cam=new T.OrthographicCamera(-1,1,1,-1,1,1000000)
    try{
      this.renderer=new T.WebGLRenderer({canvas:this.canvas,antialias:true,alpha:true})
      this.renderer.setPixelRatio(Math.min(1.75,devicePixelRatio||1))
      this.canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.fallback();this.draw()})
    }catch{this.fallback()}
    const box=(x,z,y,w,d,h,color)=>{
      const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}))
      mesh.position.set(x,y+h/2,z);scene.add(mesh);return mesh
    }
    const sun=new T.DirectionalLight(0xfff5de,1.9)
    sun.position.set(3,8,4);scene.add(sun,new T.HemisphereLight(0xfffcf4,0xe2d7c8,1.85))
    for(const r of p.rooms){
      const [x,z,w,d]=r.rect
      this.floors.set(r.id,box(x+w/2,z+d/2,-120,w,d,120,r.color))
    }
    for(const [x,z,X,Z,y=0,h=p.height] of p.walls){
      const m=box((x+X)/2,(z+Z)/2,y,Math.abs(X-x)||100,Math.abs(Z-z)||100,h,'#f8f5ef')
      m.material.transparent=true
      this.walls.push([m,x===X])
    }
    for(const [, ...args] of p.boxes)box(...args)
    p.devices.forEach((d,i)=>{
      if(d.kind==='light'){
        const [x,z,y]=d.at
        const m=box(x,z,y-60,450,330,60,'#faf9f6')
        this.lamps.set(i,m)
      }
    })
    const button=(target,label,fn)=>{
      const b=document.createElement('button');b.textContent=label;b.onclick=fn
      q(target).append(b);return b
    }
    this.all=button('nav','全屋',()=>this.select(null))
    this.rooms=p.rooms.map(r=>[r,button('nav',r.label,()=>this.select(r)),button('aside',r.label,()=>this.select(r))])
    this.mode=button('.tools','俯视',()=>{this.flat=!this.flat;this.draw()})
    const daylight=button('.tools','夜景',()=>{
      this.night=!this.night
      q('article').classList.toggle('night',this.night)
      daylight.textContent=this.night?'日间':'夜景'
      sun.intensity=this.night ? .35:1.9
      scene.children.find(o=>o.isHemisphereLight).intensity=this.night ? .47:1.85
      this.refresh()
    })
    button('.tools','复位',()=>{this.flat=false;this.yaw=-.38;this.select(null)})
    this.actions=p.devices.map((d,i)=>button('footer',d.label,()=>{
      if(this.offline){
        this.notice.textContent=''
        if(d.kind==='light'&&['on','off'].includes(this.sim[i])){this.sim[i]=this.sim[i]==='on'?'off':'on';this.refresh()}
      }else if(d.entity&&this.ha?.states?.[d.entity]){
        this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:d.entity},bubbles:true,composed:true}))
      }
    }))
    this.notice=q('output')
    this.preflight=q('.preflight')
    if(this.offline&&this.lamps.size){
      // Demo only: these buttons never dispatch events or call HA services.
      button('.scenes','回家',()=>{
        const first=[...this.lamps.keys()].find(i=>['off','on'].includes(this.sim[i]))
        if(first!==undefined)this.sim[first]='on'
        this.preflight.hidden=true;this.select(null)
        this.notice.textContent=first===undefined?'没有可用的灯':p.devices[first].label+'已开启 · 模拟'
      })
      const away=button('.scenes','离家',()=>{
        this.select(null);this.preflight.hidden=false;this.notice.textContent=''
        this.refresh();cancel.focus({preventScroll:true})
        this.preflight.scrollIntoView({block:'nearest'})
      })
      const cancel=button('.group','取消',()=>{
        this.preflight.hidden=true;this.notice.textContent='已取消，设备状态保持不变';away.focus()
      })
      this.confirm=button('.group','确认关灯',()=>{
        const count=this.pending.length
        for(const i of this.pending)this.sim[i]='off'
        this.preflight.hidden=true;this.refresh();away.focus()
        this.notice.textContent='已模拟关闭 '+count+' 盏灯，其他设备保持原状'
      })
      this.confirm.className='confirm'
    }
    let drag
    this.canvas.onpointerdown=e=>{
      if(this.renderer&&!this.flat){this.canvas.setPointerCapture(e.pointerId);drag=[e.clientX,this.yaw]}
    }
    this.canvas.onpointermove=e=>{if(drag){this.yaw=drag[1]-(e.clientX-drag[0])*.008;this.draw()}}
    this.canvas.onlostpointercapture=()=>{drag=null}
    this.observer=new ResizeObserver(()=>this.draw());this.observer.observe(this.view)
    this.select(null)
  }
  fallback(){
    this.renderer?.dispose();this.renderer=null
    this.canvas=document.createElement('canvas')
    this.view.querySelector('canvas').replaceWith(this.canvas)
  }
  select(room){
    this.focus=room
    this.preflight.hidden=true;this.notice.textContent=''
    this.shadowRoot.querySelector('.where').textContent=(room?.label??'全屋')+'设备'
    this.all.setAttribute('aria-pressed',String(!room))
    for(const [r,b,pin] of this.rooms){b.setAttribute('aria-pressed',String(r===room));pin.hidden=!!room}
    this.refresh()
  }
  refresh(){
    if(!this.view)return
    const lit=new Set()
    this.actions.forEach((b,i)=>{
      const d=this.plan.devices[i],s=this.offline?this.sim[i]:d.entity?this.ha?.states?.[d.entity]?.state:'unbound'
      const label=new Map([['on','已开'],['off','已关'],['unavailable','离线'],['unknown','未知'],['unbound','未绑定'],[undefined,'无数据']]).get(s)??s
      b.textContent=d.label+' · '+label
      b.dataset.lit=String(s==='on')
      b.disabled=this.offline?(d.kind!=='light'||!['on','off'].includes(s)):!d.entity||!this.ha?.states?.[d.entity]
      b.hidden=!!this.focus&&d.room!==this.focus.id
      const lamp=this.lamps.get(i)
      if(lamp){
        if(s==='on')lit.add(d.room)
        lamp.material.color.setHex(s==='on'?0xffbf59:0xd4d3cb)
        lamp.material.emissive.setHex(s==='on'?0x9c5306:0)
      }
    })
    for(const [key,floor] of this.floors)floor.material.emissive.setHex(lit.has(key)?(this.night?0x9d6927:0x53310a):0)
    if(this.offline&&!this.preflight.hidden){
      this.pending=[...this.lamps.keys()].filter(i=>this.sim[i]==='on')
      const labels=this.pending.map(i=>this.plan.devices[i].label)
      const notes=this.preflight.querySelectorAll('p')
      notes[0].textContent=labels.length?'将关闭：'+labels.join('、'):'当前没有需要关闭的灯'
      const skipped=this.plan.devices.filter((d,i)=>d.kind!=='light'||!['on','off'].includes(this.sim[i]))
      notes[1].textContent=skipped.length?'保持原状或跳过：'+skipped.map(d=>d.label).join('、'):'只模拟关灯，其他设备保持原状'
      this.confirm.disabled=!labels.length
    }
    this.draw()
  }
  draw(){
    if(!this.view)return
    const w=this.view.clientWidth,h=this.view.clientHeight
    if(!w||!h)return
    const p=this.plan,rects=(this.focus?[this.focus]:p.rooms).map(r=>r.rect)
    const x=Math.min(...rects.map(r=>r[0])),z=Math.min(...rects.map(r=>r[1]))
    const a=Math.max(...rects.map(r=>r[0]+r[2]))-x,b=Math.max(...rects.map(r=>r[1]+r[3]))-z
    const X=x+a/2,Z=z+b/2
    const flat=this.flat||!this.renderer
    this.mode.disabled=!this.renderer
    this.mode.textContent=!this.renderer?'平面图':flat?'立体':'俯视'
    this.hint.textContent=(this.offline?'离线模拟':'HA · 点设备查看详情')+(!flat?' · 横拖旋转':'')
    const dx=flat?0:Math.sin(this.yaw),dz=flat?1:Math.cos(this.yaw)
    const u=Math.abs(dx),v=Math.abs(dz),tilt=flat?Math.PI/2:.76
    const scale=.89*Math.min(w/(v*a+u*b),h/((u*a+v*b)*Math.sin(tilt)+p.height*Math.cos(tilt)))
    let project
    if(this.renderer){
      const cam=this.cam
      Object.assign(cam,{left:-w/2/scale,right:w/2/scale,top:h/2/scale,bottom:-h/2/scale})
      cam.up.set(0,flat?0:1,flat?-1:0)
      cam.position.set(X+dx*Math.cos(tilt)*200000,p.height/2+Math.sin(tilt)*200000,Z+dz*Math.cos(tilt)*200000)
      cam.lookAt(X,p.height/2,Z);cam.updateProjectionMatrix()
      for(const [m,vert] of this.walls){
        const front=!flat&&(vert?(m.position.x-X)*dx:(m.position.z-Z)*dz)>0
        m.material.opacity=front ? .16 : 1;m.material.depthWrite=!front
      }
      this.renderer.setSize(w,h,false);this.renderer.render(this.scene,cam)
      project=(x,z)=>{const q=new T.Vector3(x,p.height*.5,z).project(cam);return [(q.x+1)*w/2,(1-q.y)*h/2]}
    }else{
      const c=this.canvas.getContext('2d')
      this.canvas.width=w;this.canvas.height=h
      project=(x,z)=>[w/2+(x-X)*scale,h/2+(z-Z)*scale]
      c.translate(w/2,h/2);c.scale(scale,scale);c.translate(-X,-Z)
      for(const r of p.rooms){c.fillStyle=r.color;c.fillRect(...r.rect)}
      for(const [,x,z,,a,b,,color] of p.boxes){c.fillStyle=color;c.fillRect(x-a/2,z-b/2,a,b)}
      c.strokeStyle='#6a6254';c.lineWidth=65
      for(const [x,z,X,Z,y] of p.walls)if(!y){c.beginPath();c.moveTo(x,z);c.lineTo(X,Z);c.stroke()}
    }
    const taken=[]
    for(const [r,,pin] of this.rooms){
      if(this.focus)continue
      const [x,z,w0,h0]=r.rect,[l,t]=project(x+w0/2,z+h0/2)
      pin.hidden=false
      const d=pin.offsetWidth/2
      if(l<d||l>w-d||t<22||t>h-22||taken.some(([L,U,D])=>Math.abs(L-l)<D+d+4&&Math.abs(t-U)<46)){
        pin.hidden=true;continue
      }
      taken.push([l,t,d]);pin.style.left=l+'px';pin.style.top=t+'px'
    }
  }
}
if(!customElements.get(tag))customElements.define(tag,RoomAtlas)
