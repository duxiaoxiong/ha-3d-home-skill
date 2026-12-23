"""Create a private project; only public/room-atlas.js belongs in HA www."""
import argparse
import hashlib
import json
import math
from pathlib import Path
import platform
import re
import shutil
import sys

ASSETS = Path(__file__).resolve().parent.parent / "assets"


def require(ok, why):
    if not ok:
        raise ValueError(why)


def numbers(values, n, where):
    require(isinstance(values, list) and len(values) == n and
            all(type(x) in (float, int) and math.isfinite(x) for x in values),
            f"{where}: 需要 {n} 个有限数值，单位 mm")
    return values


def label(s, where):
    require(isinstance(s, str) and s.strip(), f"{where}: 缺少名称")


def color(s, where):
    require(isinstance(s, str) and re.fullmatch('#[a-fA-F0-9]{6}', s), f"{where}: 颜色须为 #rrggbb")


def validate(p):
    require(isinstance(p, dict) and {"height","rooms","walls","boxes","devices"} <= set(p) <= {"height","rooms","walls","boxes","devices","scripts"},
            "home.json 需要 height, rooms, walls, boxes, devices；可选 scripts")
    H, = numbers([p["height"]], 1, "净高")
    require(1000 <= H <= 20000, "检查净高单位，2.7 米写 2700")
    for k in ("rooms", "walls", "boxes", "devices"):
        require(isinstance(p[k], list), f"{k} 应为列表")
    scripts=p.get('scripts',{})
    require(isinstance(scripts,dict) and all(isinstance(v,str) and re.fullmatch(r'script\.[a-z0-9_]+',v) for v in scripts.values()),'场景必须显式映射到 script.*')
    rooms, entities = {}, set()
    require(p["rooms"], "至少需要一间房")
    for i, r in enumerate(p["rooms"]):
        key = f"rooms[{i}]"
        name = r["id"]
        require(isinstance(name, str) and re.fullmatch('[a-z][a-z0-9_-]*', name)
                and name not in rooms, f"{key}: 房间 id 须唯一且以英文小写开头")
        label(r["label"], key)
        color(r["color"], key)
        x, z, w, d = numbers(r["rect"], 4, key)
        require(w > 0 and d > 0, f"{key}: 宽深必须大于零")
        for other, (l, t, a, b) in rooms.items():
            require(x+w <= l or x >= l+a or z+d <= t or z >= t+b,
                    f"{key}: 和 {other} 重叠，请按地面分区")
        rooms[name] = x, z, w, d
    for i, wall in enumerate(p["walls"]):
        key = f"walls[{i}]"
        require(len(wall) in (4, 6), f"{key}: [x,z,X,Z] 或再加 [底高,高度]")
        x, z, X, Z, y, h = numbers(wall + ([0, H] if len(wall)==4 else []), 6, key)
        require((x == X) != (z == Z) and y >= 0 and h > 0 and y+h <= H,
                f"{key}: 墙须水平或竖直、有长度且不超过净高")
    for i, box in enumerate(p["boxes"]):
        key = f"boxes[{i}]"
        require(len(box) in (8, 9), f"{key}: [名称,中心x,中心z,底高,宽,深,高,颜色]")
        label(box[0], key)
        color(box[7], key)
        x, z, y, w, d, h = numbers(box[1:7], 6, key)
        require(min(w, d, h)>0 and y>=0 and y+h<=H, f"{key}: 检查尺寸和底高")
        require(any(l<=x<=l+a and t<=z<=t+b for l,t,a,b in rooms.values()), f"{key}: 中心在户型外")
    for i, dev in enumerate(p["devices"]):
        key = f"devices[{i}]"
        label(dev["label"], key)
        label(dev["kind"], key)
        require(dev["room"] in rooms, f"{key}: 未知房间")
        l, t, a, b = rooms[dev["room"]]
        x,z,y = numbers(dev["at"], 3, key)
        require(l<=x<=l+a and t<=z<=t+b and 0<=y<=H, f"{key}: 锚点超出房间")
        aux=dev.get('aux',{})
        require(isinstance(aux,dict) and all(isinstance(v,str) and re.fullmatch(r'[a-z_]+\.[a-z0-9_]+',v) for v in aux.values()),f'{key}: aux 只接受实体 ID')
        e = dev["entity"]
        if e is not None:
            require(isinstance(e,str) and re.fullmatch(r"[a-z_][a-z0-9_]*\.[a-z0-9_]+",e),
                    f"{key}: 填实际 entity_id 或 null")
            require(e not in entities, f"{key}: 实体重复绑定")
            entities.add(e)
        require(isinstance(dev.get("demo",""), str), f"{key}: demo 使用字符串")
    print(f"{len(rooms)} 间，{len(p['devices'])} 个设备，其中 {len(entities)} 个填有实体 ID（未联网核验）")


def simulation(conf, devices):
    mock={'sun.sun':dict(state='above_horizon',attributes=dict(elevation=35,azimuth=152))}
    demo=json.loads(json.dumps(conf))
    demo['demo']=True
    id_map={i['id']:'sample.'+str(n) for n,i in enumerate(demo['items'])}
    for n,i in enumerate(demo['items']):
        orig_id=i['id']
        i['id']=id_map[orig_id]
        if orig_id in demo['plan']['views']:
            demo['plan']['views'][i['id']]=demo['plan']['views'].pop(orig_id)
        if i['id'] in mock and i['name'] in ('晾衣机照明','电视插座'):
            continue
        value='off'
        if i['kind']=='sensor':
            value={'温度':'24.5°C','湿度':'39%','人体存在':'无人','照度':'86 lx','电量':'82%'}.get(i['name'],'正常')
        if i['kind']=='media_player':value='idle'
        if i['kind']=='cover':value='open'
        if 'spot' in i or i['name'] in ['风扇灯']:value='on'
        mock[i['id']]={'state':value,'attributes':{'temperature':26,'current_temperature':24.5,'current_humidity':36,'hvac_modes':['off','cool','heat','dry','fan_only'],'fan_modes':['auto','level1','level2','level3','level4','level5','level6','level7'],'fan_mode':'level3','min_temp':16,'max_temp':30,'target_temp_step':1} if i['kind']=='climate' else {}}
        if i['kind']=='light' and i.get('lamp') and 'ambient' not in i['id']:
            mock[i['id']]['attributes']={'supported_color_modes':['color_temp'],'min_color_temp_kelvin':2700,'max_color_temp_kelvin':6500,'color_temp_kelvin':3800,'brightness':204 if value=='on' else 0}
        if i.get('track'):
            if i.get('single'):
                mock[i['id']]['attributes']['current_position']=100 if i.get('sheer') else 20
            else:
                mock[i['id']]['attributes']['current_position']=65 if i.get('sheer') else 35
        if i['room']=='living' and i['kind']=='climate':
            mock[i['id']]=dict(state='cool',attributes=dict(temperature=24,current_temperature=26,current_humidity=35,hvac_modes=['off','cool','heat','dry','fan_only'],fan_modes=['auto','low','medium','high'],fan_mode='medium',min_temp=16,max_temp=30,target_temp_step=1))
        if i['name']=='吊扇':mock[i['id']]=dict(state='on',attributes=dict(percentage=36,percentage_step=1,preset_modes=['Straight Wind','Natural Wind'],preset_mode='Straight Wind'))
        if i['kind']=='humidifier':mock[i['id']]=dict(state='on',attributes=dict(humidity=55,current_humidity=38,min_humidity=30,max_humidity=80,available_modes=['Auto','Silent','Constant'],mode='Auto'))
        if i['kind']=='media_player':mock[i['id']]=dict(state='idle',attributes=dict(volume_level=0.6,is_volume_muted=False))
        if i['kind']=='water_heater':mock[i['id']]=dict(state='0',attributes=dict(current_temperature=25.0,temperature=85,operation_mode='0',operation_list=['0','1','2','3']))
        if i.get('appliance')=='tv':
            mock[i['id']]=dict(state='on',attributes=dict(
                volume_level=0.18,
                source_list=['影视','音乐','本地媒体','直播','相册','游戏中心']
            ))
            aux_map={}
            for k,val in [
                ('remote',dict(state='on',attributes={})),
                ('ir',dict(state='unknown',attributes={})),
                ('power',dict(state='183.0',attributes=dict(unit_of_measurement='W'))),
                ('plug',dict(state='on',attributes={})),
            ]:
                orig_aux=i.get('aux',{}).get(k)
                aid=id_map.get(orig_aux,f'sample.{n}.{k}')
                aux_map[k]=aid; mock[aid]=val
            i['aux']=aux_map
        if i.get('appliance')=='airer':
            mock[i['id']]=dict(state='open',attributes={'current_position':65,'airer.status':3,'supported_features':15})
            orig_l=i.get('aux',{}).get('light')
            aid_l=id_map.get(orig_l,f'sample.{n}.light')
            aid_a=f'sample.{n}.alarm'
            i['aux']={'light':aid_l,'alarm':aid_a}
            mock[aid_l]=dict(state='on',attributes=dict(brightness=204,supported_color_modes=['brightness']))
            mock[aid_a]=dict(state='off',attributes={})
        if i.get('appliance')=='bath_heater':
            mock[i['id']]=dict(state='on' if i['room']=='bath' else 'off',attributes={'supported_color_modes':['onoff']})
            aux_map={}
            for k,val in [
                ('blow',dict(state='off',attributes={})),
                ('ventilation',dict(state='off',attributes={})),
                ('my',dict(state='off',attributes={})),
                ('cs',dict(state='off',attributes={})),
                ('heat_level',dict(state='High' if i['room']=='bath' else 'Off',attributes=dict(options=['Off','Low','High']))),
                ('stop',dict(state='unknown',attributes={})),
            ]:
                aid=f'sample.{n}.{k}'; aux_map[k]=aid; mock[aid]=val
            i['aux']=aux_map
        if i.get('appliance')=='vacuum':
            mock[i['id']]=dict(state='docked',attributes=dict(fan_speed='custom',fan_speed_list=['quiet','balanced','turbo','max','custom','max_plus']))
            aux_map={}
            for k,val in [
                ('status',dict(state='charging',attributes={})),
                ('battery',dict(state='100',attributes=dict(unit_of_measurement='%'))),
                ('room',dict(state=demo['names'][i['room']],attributes={})),
                ('progress',dict(state='0',attributes=dict(unit_of_measurement='%'))),
                ('area',dict(state='7',attributes=dict(unit_of_measurement='m²'))),
                ('time',dict(state='15',attributes=dict(unit_of_measurement='min'))),
                ('cleaning',dict(state='off',attributes={})),
                ('charging',dict(state='on',attributes={})),
                ('drying',dict(state='off',attributes={})),
                ('drying_left',dict(state='0',attributes=dict(unit_of_measurement='s'))),
                ('water_short',dict(state='off',attributes={})),
                ('error',dict(state='none',attributes={})),
                ('dock_error',dict(state='ok',attributes={})),
                ('map',dict(state='ok',attributes={})),
                ('mop_intensity',dict(state='custom',attributes=dict(options=['off','mild','moderate','intense','custom']))),
                ('mop_mode',dict(state='custom',attributes=dict(options=['standard','deep','custom','deep_plus']))),
                ('empty_mode',dict(state='balanced',attributes=dict(options=['smart','light','balanced','max']))),
                ('main_brush',dict(state='262',attributes=dict(unit_of_measurement='h'))),
                ('side_brush',dict(state='137',attributes=dict(unit_of_measurement='h'))),
                ('filter',dict(state='112',attributes=dict(unit_of_measurement='h'))),
                ('sensor',dict(state='24',attributes=dict(unit_of_measurement='h'))),
                ('dock_strainer',dict(state='84',attributes=dict(unit_of_measurement='h'))),
            ]:
                aid=f'sample.{n}.{k}'; aux_map[k]=aid; mock[aid]=val
            i['aux']=aux_map
        if i.get('appliance')=='washer':
            mock[i['id']]=dict(state='on',attributes={})
            aux_map={}
            for k,val in [
                ('running',dict(state='on',attributes={})),
                ('mode',dict(state='启动',attributes=dict(options=['启动','暂停']))),
                ('program',dict(state='智慧洗',attributes={})),
                ('target_program',dict(state='本地智慧洗',attributes=dict(options=['本地智慧洗','速洗/快速洗','单烘干','单脱水','智慧洗烘','混合','棉麻','羽绒','大物/大件洗','摇篮柔洗','空气洗','筒自洁']))),
                ('phase',dict(state='漂洗',attributes={})),
                ('rem_h',dict(state='0',attributes={})),
                ('rem_m',dict(state='11',attributes={})),
                ('temp',dict(state='30',attributes={})),
                ('rinse',dict(state='1',attributes={})),
                ('spin',dict(state='800',attributes={})),
                ('weight',dict(state='3',attributes={})),
                ('water',dict(state='48',attributes=dict(unit_of_measurement='L'))),
                ('elec',dict(state='0.50',attributes=dict(unit_of_measurement='kWh'))),
                ('detergent',dict(state='有',attributes={})),
                ('softener',dict(state='有',attributes={})),
                ('msg',dict(state='正常',attributes={})),
                ('door_lock',dict(state='on',attributes={})),
                ('door_status',dict(state='off',attributes={})),
                ('child_lock',dict(state='off',attributes={})),
                ('dry_level',dict(state='强',attributes=dict(options=['强','中','弱','不加热']))),
                ('dry_time',dict(state='0',attributes=dict(unit_of_measurement='min'))),
                ('total_cycles',dict(state='207',attributes={})),
                ('anticrease',dict(state='on',attributes={})),
                ('permanent_press',dict(state='off',attributes={})),
            ]:
                aid=f'sample.{n}.{k}'; aux_map[k]=aid; mock[aid]=val
            i['aux']=aux_map
        if i.get('appliance')=='fridge':
            mock[i['id']]=dict(state='5',attributes=dict(unit_of_measurement='°C'))
            aux_map={}
            for k,val in [
                ('fridge_temp',dict(state='5',attributes=dict(unit_of_measurement='°C'))),
                ('freezer_temp',dict(state='-18',attributes=dict(unit_of_measurement='°C'))),
                ('fridge_target',dict(state='5',attributes=dict(options=['1','2','3','4','5','6','7','8','9']))),
                ('freezer_target',dict(state='-18',attributes=dict(options=['-24','-23','-22','-21','-20','-19','-18','-17','-16','-15','-14']))),
                ('door',dict(state='off',attributes={})),
                ('smart',dict(state='on',attributes={})),
                ('quick_cool',dict(state='off',attributes={})),
                ('quick_freeze',dict(state='off',attributes={})),
                ('daypart',dict(state='off',attributes={})),
            ]:
                aid=f'sample.{n}.{k}'; aux_map[k]=aid; mock[aid]=val
            i['aux']=aux_map
        if i.get('appliance')=='dishwasher':
            mock[i['id']]=dict(state='off',attributes={})
            aux_map={}
            for k,val in [
                ('running',dict(state='off',attributes={})),
                ('mode',dict(state='暂停',attributes=dict(options=['启动','暂停']))),
                ('program',dict(state='强力',attributes={})),
                ('prog_sel',dict(state='智能',attributes=dict(options=['智能','日常','强力','节能','单消毒','鲜氧预存','温碟','超快','轻油','夜洗','玻璃','微蒸汽','火锅洗','自清洁']))),
                ('phase',dict(state='待机',attributes={})),
                ('rem_h',dict(state='1',attributes={})),
                ('rem_m',dict(state='32',attributes={})),
                ('temp',dict(state='68',attributes={})),
                ('uv',dict(state='on',attributes={})),
                ('hot_dry',dict(state='关',attributes={})),
                ('door_closed',dict(state='on',attributes={})),
                ('salt_lack',dict(state='on',attributes={})),
                ('rinse_lack',dict(state='on',attributes={})),
                ('detergent',dict(state='有',attributes={})),
                ('msg',dict(state='光亮剂用完',attributes={})),
                ('water',dict(state='10.82',attributes=dict(unit_of_measurement='L'))),
                ('elec',dict(state='0.90',attributes=dict(unit_of_measurement='kWh'))),
                ('total_water',dict(state='10.82',attributes=dict(unit_of_measurement='L'))),
                ('total_elec',dict(state='0.90',attributes=dict(unit_of_measurement='kWh'))),
                ('pump_rpm',dict(state='2800',attributes={})),
                ('partition_sel',dict(state='取消分区洗',attributes=dict(options=['取消分区洗','下层洗','上层洗']))),
                ('auto_open',dict(state='on',attributes={})),
                ('storage',dict(state='on',attributes={})),
                ('store_days',dict(state='1',attributes={})),
                ('side_light',dict(state='off',attributes={})),
                ('buzzer_muted',dict(state='off',attributes={})),
            ]:
                aid=f'sample.{n}.{k}'; aux_map[k]=aid; mock[aid]=val
            i['aux']=aux_map

        override=devices[n].get('demo')
        if override:
            mock[i['id']]['state']=override
            if i.get('bulb') and override=='on':
                mock[i['id']]['attributes']['brightness']=210
        if i.get('appliance')=='airer':
            child=next((j for j in conf['items'] if j['room']==i['room'] and j['name']=='晾衣机照明'),None)
            if child:i['aux']['light']=id_map[child['id']]
    return demo,mock


# Public coordinate format is millimetres. The rendering grid spans 768 x 512.
def convert(p):
    left=min(r['rect'][0] for r in p['rooms'])
    top=min(r['rect'][1] for r in p['rooms'])
    width=max(r['rect'][0]+r['rect'][2] for r in p['rooms'])-left
    depth=max(r['rect'][1]+r['rect'][3] for r in p['rooms'])-top
    unit=max(20,width/730,depth/460)
    def X(v): return round(374+(v-left-width/2)/unit,3)
    def Z(v): return round(240+(v-top-depth/2)/unit,3)
    names,rooms,objects,walls,items={},{},[],[],[]
    plan=dict(rooms=rooms,objects=objects,walls=walls,views={},mounts={},vents={},floorColors={},
              ceiling=p['height']/20,view=dict(x=374,z=240,width=width/unit+15,depth=depth/unit+15))
    for r in p['rooms']:
        x,z,w,d=r['rect']
        k=r['id']
        names[k]=r['label']
        plan['floorColors'][k]=r['color'][1:]
        rooms[k]=[X(x+w/2),Z(z+d/2),[[X(x),Z(z),X(x+w),Z(z+d)]]]
    for wall in p['walls']:
        x,z,a,b=wall[:4]
        base,h=wall[4:] or (0,p['height'])
        if not base and h>600:walls.append([X(x),Z(z),X(a),Z(b)])
        objects.append(['b',X((x+a)/2),Z((z+b)/2),abs(a-x)/unit or 5,abs(b-z)/unit or 5,
                        h/20,'f4f0e8',base/20,0])
    plan['facadeCount']=len(objects)
    for box in p['boxes']:
        _,x,z,y,w,d,h,c,*opt=box
        shape=opt[0] if opt else 'b'
        require(shape in ('b','c','s'),'家具形状用 b、c 或 s')
        objects.append([shape,X(x),Z(z),w/unit,d/unit,h/20,c[1:],y/20,0])
    # Body dimensions: width, depth, height, base, camera framing and working distance.
    specs={'tv':('121518',81,4,47,30,135,100,175),
           'fridge':('f4f3ef',40,33,95,0,88,126,158),
           'dishwasher':('181b1f',30,29,38.4,1.9,69,66,102),
           'washer':('42474c',30,30,42.5,0,66,72,113)}
    for n,d in enumerate(p['devices']):
        x,z,y=d['at']
        x,z,y=X(x),Z(z),y/20
        face=d.get('turn',0)
        require(face in (0,1,2,3), 'turn 取 0、1、2 或 3')
        a=math.pi*face/2
        kind=d['kind']
        i=dict(id='sample.'+str(n),room=d['room'],kind=kind,name=d['label'],group=d.get('group',d['label']))
        items.append(i)
        app=d.get('appliance')
        if app:i['appliance']=app
        if kind=='light' or d.get('lamp'):
            i['lamp']=True
            if not d.get('groupOnly'):i['bulb']=[x,z,d.get('radius',2000)/unit]
            if 'spot' in d:i['spot']=d['spot']
        elif kind=='cover' and not app:
            i['track']=[x,z,d.get('width',2000)/unit]
            if d.get('sheer'):i['sheer']=True
        elif kind=='climate':
            plan['vents'][d['room']]=[x,z,face]
            i['ducted']=bool(d.get('ducted'))
        else:i['pin']=[x,z,y]
        if app in specs:
            c,w,t,h,base,sw,sh,dist=specs[app]
            require(c not in plan['mounts'],'当前每种近景家电支持一台')
            px,pz=x-t*math.sin(a)/2,z-t*math.cos(a)/2
            if face%2:w,t=t,w
            plan['mounts'][c]=[x,z,a]
            i['mount']=[x,z,a]
            objects.append(['b',px,pz,w,t,h,c,base,0,False,True])
            plan['views'][i['id']]=dict(bounds=[px,base+h/2,pz,w/2+1,h/2+1,t/2+1],
                  front=[x,base+h/2,z],yaw=a+.12,pitch=.19,span=[sw,sh],distance=dist,clear=36)
        if app=='vacuum':
            if 'mapTransform' in d:
                numbers(d['mapTransform'],6,'扫地机地图变换')
            plan['dock']=[x,z]
            plan['route']=[[X(u),Z(v)] for u,v in d.get('route',[])]
    return dict(type='custom:room-atlas-card',plan=plan,items=items,names=names)


def build(root,p):
    conf=convert(p)
    demo,mock=simulation(conf,p['devices'])
    js=(root/'card.js').read_text(encoding='utf8')
    require("room-atlas-card" in js and "HomeThree" not in js,"请使用本版 card.js，旧项目先备份并更新渲染器")
    public=root/'public'
    public.mkdir(exist_ok=True)
    (public/'room-atlas.js').write_text(js,encoding='utf8')
    data=json.dumps([demo,mock],ensure_ascii=False,separators=(',',':'),allow_nan=False).replace('<',r'\u003c')
    js=re.sub(r'</script',lambda m:r'<\/script',js,flags=re.I)
    html="""<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>全屋空间 · 模拟预览</title><style>body{margin:0;background:#e7e9e4;min-height:100svh;display:grid;align-items:center}room-atlas-card{min-width:0}</style>
<body><room-atlas-card></room-atlas-card><script>"""+js+"""
const card=document.querySelector('room-atlas-card');
const [config,states]="""+data+""";
card.setConfig(config);card.hass={states}
</script></body></html>"""
    (root/'preview.html').write_text(html,encoding='utf8')
    views=conf['plan']['views']
    for i,d in zip(conf['items'],p['devices']):
        old=i['id']
        i['id']=d.get('entity') or old
        if old in views:views[i['id']]=views.pop(old)
        if d.get('aux'):i['aux']=d['aux']
        if d.get('mapTransform') and i.get('appliance')=='vacuum':
            # Map coordinates -> home millimetres -> the fitted drawing grid.
            a,b,c,x,y,z=d['mapTransform']
            view=conf['plan']['view']
            origin=min(r['rect'][0] for r in p['rooms'])
            top=min(r['rect'][1] for r in p['rooms'])
            unit=(max(r['rect'][0]+r['rect'][2] for r in p['rooms'])-origin)/(view['width']-15)
            i['mapTransform']=[a/unit,b/unit,(c-origin)/unit+374-(view['width']-15)/2,
                               x/unit,y/unit,(z-top)/unit+240-(view['depth']-15)/2]
    if p.get('scripts'):conf['scripts']=p['scripts']
    # JSON flow mappings are valid YAML. Keep the private object out of www.
    (root/'card.yaml').write_text(json.dumps(conf,ensure_ascii=False,indent=2,allow_nan=False)+'\n',encoding='utf8')
    version=hashlib.sha256((public/'room-atlas.js').read_bytes()).hexdigest()[:12]
    print('离线模拟:',(root/'preview.html').resolve())
    print('私有 card.yaml；仅发布 public/room-atlas.js，模块 URL: /local/room-atlas.js?v='+version)



def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("action", choices=["doctor","init","check","build"])
    ap.add_argument("project",nargs="?",type=Path)
    args=ap.parse_args()
    if args.action=="doctor":
        print(platform.system(),platform.machine(),"Python",platform.python_version())
        for tool in ("node","npm","docker"):
            print(tool, "找到命令" if shutil.which(tool) else "未找到（起步包不依赖）")
        return
    root=args.project
    require(root is not None,"请指定私有项目目录")
    if args.action=="init":
        require(not root.exists(),"该目录已存在。续做请用 check 或 build，新建请换目录名")
        root.mkdir(parents=True,mode=0o700)
        for name in ("home.json","card.js","progress.md"):
            shutil.copyfile(ASSETS/name,root/name)
    p=json.loads((root/"home.json").read_text(encoding="utf8"))
    validate(p)
    if args.action=="check":convert(p)
    if args.action!="check":
        build(root,p)


if __name__=="__main__":
    try:
        main()
    except (ValueError, TypeError, KeyError, OSError, OverflowError) as exc:
        sys.exit(f"未完成，请检查项目文件：{exc}")
