"""Rebuild the fictional sample, in a 20 mm drafting grid. No external input."""
import json, math
from pathlib import Path

rooms, walls, boxes, devices = [], [], [], []
def mm(*values): return [round(v*20) for v in values]
def room(key,name,x,z,w,d,tint='e5dac8'):
    rooms.append(dict(id=key,label=name,rect=mm(x,z,w,d),color='#'+tint))
def b(x,z,w,d,h,c,y=0,name='柜体',shape='b'):
    boxes.append([name,*mm(x,z,y,w,d,h),'#'+c]+([shape] if shape!='b' else []))
def disc(x,z,r,h,c,y=0,name='圆几'):
    b(x,z,2*r,2*r,h,c,y,name,'c')
def plant(x,z,r=10,y=0):
    disc(x,z,r*.72,r*1.65,'efe3cc',y,'花盆')
    for j in range(11):
        a=j*2.4
        b(x+r*.68*math.cos(a),z+r*.68*math.sin(a),r*.96,r*1.1,r*.72,
          ['3d6550','658659','88a56f'][j%3],y+r*(1.43+j*.17),'绿植','s')
def table(x,z,w,d,h,c='c49465'):
    for a in (-1,1):
        for k in (-1,1): b(x+a*(w/2-4),z+k*(d/2-4),2,2,h-3,'634636',0,'桌腿')
    b(x,z,w,d,3,c,h-3,'桌面')
def cabinet(x,z,w,d,h,n=4,y=0,c='eeeae2'):
    b(x,z,w,d,h,'9d8874',y)
    for j in range(n):
        delta=(j+.5)/n-.5
        if w>d:b(x+w*delta,z,w/n-.55,d+.5,h,c,y+.4,'柜门')
        else:b(x,z+d*delta,w+.5,d/n-.55,h,c,y+.4,'柜门')
def book(x,z,y,n=5):
    for j in range(n): b(x+j*2.5,z,2.2,8,10+j%3*1.5,['bb713d','5c887f','edd7a6','86433e'][j%4],y,'书')
def wall(x,z,u,v,y=0,h=135):walls.append(mm(x,z,u,v,y,h))
def window(x,X,z):
    wall(x,z,X,z,0,18)
    for a in (x,(x+X)/2,X):b(a,z,2.2,3,91,'8e9790',18,'窗框')
    b((x+X)/2,z,X-x,3,2.4,'f5eee4',109,'窗楣')

room('living','客厅',0,165,350,187)
room('dining','餐厅',168,0,182,165)
room('kitchen','厨房',0,0,168,165,'dbceba')
room('entry','玄关',350,165,290,60)
room('bath','浴室',350,0,120,165,'d3c0a5')
room('master','卧室',350,225,290,187,'c6a887')
room('study','书房',470,0,170,165,'c6a887')
room('balcony','阳台',0,352,350,76,'dac8ae')
for x,z,u,v in [(0,0,0,428),(0,0,45,0),(120,0,210,0),(315,0,510,0),(604,0,640,0),
 (640,0,640,172),(640,217,640,412),(640,412,570,412),(398,412,350,412),
 (350,428,350,225),(350,225,350,212),(350,165,350,0),(470,0,470,165),
 (0,165,168,165),(168,0,168,74),(168,122,168,165),(350,165,373,165),
 (421,165,508,165),(552,165,640,165),(350,225,545,225),(590,225,640,225),
 (0,352,46,352),(303,352,350,352)]:
    wall(x,z,u,v)
for x,X,z in [(45,120,0),(210,315,0),(510,604,0),(398,570,412),(0,350,428)]:window(x,X,z)
# Lounge, modular sectional sofa and media wall.
b(185,264,203,135,.9,'a5b9b0',0,'羊毛地毯')
for k in range(6):b(90+k*2,264,.8,131,.4,'e5e2ce',1,'织纹')
b(77,258,46,135,15,'82452f',4,'沙发底')
for i in range(3):
    z=216+i*42
    b(83,z,39,41,10,'ba7350',17,'皮革坐垫')
    b(62,z,10,41,24,'a45b3d',19,'靠背')
    for x in (64,94):b(x,z,3,3,5,'393936',0,'沙发脚')
for z in (192,324):b(77,z,46,7,30,'b86d4e',5,'扶手')
for z,c in [(205,'f6eddf'),(233,'e6a8b7'),(308,'dce4ea')]:
    b(72,z,12,18,16,c,26,'抱枕','s')
b(122,302,40,38,22,'ba7350',5,'脚榻')
disc(180,255,24,4,'563d2e',18)
disc(180,255,12,18,'a67951')
disc(202,277,15,3,'f8f2e9',12)
disc(202,277,8,12,'936143')
disc(181,255,11,1,'cb925b',22)
for j in range(3):disc(177+j*4,255,1.7,3,'faf3e1',23,'茶盏')
cabinet(335,282,21,116,21,6)
b(334,282,23,119,2,'b58355',21,'木台')
b(336,282,6,32,4,'272d31',23,'音箱')
for z in (236,328):b(333,z,10,10,14,'373a38',23,'音箱')
plant(284,337,8)
plant(31,319,14)
plant(313,185,10)
table(23,254,25,101,38)
for z in (221,244,268):
    b(24,z,13,17,2,'e9c28d',38,'书本')
for j,c in enumerate(['537868','aa5845','daa96c']):
    b(5,223+j*38,3,32,48,'faf2df',56,'边框')
    b(7,223+j*38,1,27,41,c,59,'画芯')
# Dining area with a bench, a fluted island and four armchairs.
cabinet(259,20,151,26,42,7)
b(259,20,154,28,2,'bf8d64',42,'台面')
plant(199,20,6,44)
b(316,20,20,15,18,'343634',44,'咖啡机')
book(225,16,44,7)
table(259,100,89,48,38)
b(259,100,19,51,.6,'8a9c71',38,'桌旗')
for x in (231,287):
    for z in (62,138):
        table(x,z,24,22,22,'c6a888')
        b(x,z,22,21,4,'e9ddc4',22,'坐垫')
        b(x,z+(-10 if z<100 else 10),23,3,21,'946044',24,'椅背')
        disc(x,87 if z<100 else 113,8,1.5,'fff4dc',38,'餐盘')
plant(259,100,5,39)
# Kitchen with a cabinet opening for a front-facing dishwasher.
cabinet(30,19,51,28,40,3)
cabinet(103,19,26,28,40,2)
cabinet(59,19,109,31,2,3,41,'43494c')
b(24,20,26,18,1,'bcc4c0',44,'水槽')
b(24,20,22,14,1,'72817b',45,'水槽')
b(25,10,2,2,12,'b5b9bb',44,'龙头')
b(25,14,2,9,2,'b5b9bb',56,'龙头')
cabinet(18,98,26,113,41,5)
b(18,98,29,115,2,'343536',41,'台面')
b(18,96,24,42,2,'919999',43,'灶台')
for z in (85,107):disc(18,z,8,2,'282c2a',45,'炉头')
b(14,96,24,50,10,'606463',84,'油烟机')
cabinet(17,57,21,29,43,2,84)
cabinet(17,139,21,31,43,2,84)
plant(97,18,5,43)

# Bedroom with a low upholstered bed, side tables and a window seat.
b(470,316,142,133,1.2,'d7b995',0,'地毯')
b(470,242,111,9,55,'806041',0,'软包床头')
b(470,302,102,115,20,'bb8250',4,'床架')
b(470,303,104,115,8,'f6eddf',24,'床垫')
b(470,322,105,78,9,'a7b7c8',30,'被面')
b(470,345,106,17,3,'f6eedf',39,'床尾毯')
for x in (447,493):
    b(x,264,41,21,10,'dce4ea',31,'枕头')
for x in (398,542):
    cabinet(x,251,26,26,30,1)
    disc(x,251,4,11,'965733',31,'床头灯')
    disc(x,251,8,9,'eacb9d',42,'灯罩')
cabinet(618,320,31,169,130,7)
cabinet(370,304,20,100,40,4)
plant(375,380,12)
table(576,366,48,25,38)
disc(575,341,11,22,'b89269',0,'软凳')
# Home office
table(553,31,116,38,38,'946044')
for x in (528,579):
    b(x,28,47,3,25,'252d35',45,'显示器')
    b(x,30,43,1,22,'495c71',47,'屏幕')
    b(x,29,3,4,8,'3d4743',38,'支架')
    b(x,43,25,8,1,'e6e7e2',38,'键盘')
b(555,77,28,26,5,'444d49',20,'转椅')
b(555,91,27,4,32,'33443e',22,'椅背')
disc(555,77,3,20,'222c26',0,'转轴')
disc(555,77,12,3,'282828',0,'底座')
for h in (2,24,46,68,90):
    b(622,95,22,102,2,'654532',h,'书架')
    for z in (59,86,116):
        for i in range(5):b(621,z+3*i,13,2.5,12+i*1.5,['e2c3a4','a55b3a','588180'][i%3],h+2,'图书')
for z in (45,145):b(622,z,22,3,93,'654532',0,'立板')
plant(489,124,10)
# Bathroom
cabinet(447,119,28,67,40,3)
disc(446,112,12,5,'fdfdfa',41,'台上盆')
disc(447,112,10,1,'b4d1d1',46,'盆底')
b(463,119,3,55,46,'a3c2bf',53,'镜子')
b(371,93,22,36,17,'fdfdf8',0,'坐便器')
b(370,96,20,28,5,'e7e6df',17,'盖板','s')
b(361,94,8,30,37,'faf7f1',0,'水箱')
b(410,35,103,56,2,'adbbb9',0,'淋浴区')
b(412,8,2,2,95,'879697',0,'淋浴杆')
disc(412,18,8,2,'adb5b9',95,'顶喷')
for x in (357,407,463):b(x,65,1.3,1.3,105,'63716e',0,'隔断')
b(410,65,107,2,2,'728080',104,'隔断')
b(410,65,107,2,2,'728080',0,'隔断')
b(409,137,29,19,1,'657e73',0,'浴垫')
# Foyer and laundry balcony
cabinet(486,213,99,17,47,5)
plant(451,212,5,48)
b(598,194,47,41,1,'836141',0,'门垫')
b(414,180,23,20,22,'ecece7',0,'基站')
b(20,390,33,60,3,'ccbfac',45,'洗衣台')
cabinet(17,412,26,22,42,2)
cabinet(16,391,24,62,36,4,92)
for x,z,r in [(63,407,8),(217,401,11),(324,402,14),(313,369,9)]:plant(x,z,r)
for x in (238,291):
    table(x,382,29,28,20)
    b(x,382,27,26,6,'e6dac7',20,'藤椅')
    b(x,369,28,3,24,'ae7c47',21,'椅背')
disc(264,400,13,3,'b98559',24)
disc(264,400,4,24,'765130')
plant(264,400,4,27)
def dev(zone,label,kind,x,z,y,**extra):
    devices.append(dict(room=zone,label=label,kind=kind,at=mm(x,z,y),entity=None,**extra))
def light(zone,name,x,z,on=False,**extra):
    dev(zone,name,'light',x,z,130,demo='on' if on else 'off',**extra)
def curtain(room,x,z,width,sheer=False):
    dev(room,'纱帘' if sheer else '布帘','cover',x,z,65,width=width*20,sheer=sheer)
light('living','客厅主灯',182,268)
dev('living','电视','media_player',329,282,54,appliance='tv',turn=3)
dev('living','空调','climate',181,342,124,ducted=True,turn=2)
curtain('living',175,345,248)
curtain('living',175,349,248,True)
light('living','射灯灯组',57,250,True,groupOnly=True)
for j,z in enumerate((207,262,317)):light('living','射灯 '+str(j+1),47,z,True,spot=j+1,radius=1150)
dev('living','音箱','media_player',309,230,36)
dev('living','温度','sensor',283,190,45)
light('dining','风扇灯',259,99,True)
dev('dining','吊扇','fan',259,99,109)
dev('dining','饮水机','water_heater',287,21,58)
dev('dining','人体存在','sensor',198,127,48)
light('kitchen','厨房灯',91,93)
dev('kitchen','冰箱','sensor',140,40,49,appliance='fridge')
dev('kitchen','洗碗机','switch',73,34,22,appliance='dishwasher')
dev('kitchen','水浸卫士','binary_sensor',46,47,8)
light('master','卧室主灯',479,298)
dev('master','空调','climate',605,366,115,turn=3)
curtain('master',484,404,164)
dev('master','加湿器','humidifier',397,357,20)
dev('master','湿度','sensor',531,371,42)
light('study','书房吸顶灯',552,86,True)
dev('study','空调','climate',482,58,116,turn=1)
curtain('study',556,9,91)
light('study','显示器挂灯',532,33)
dev('study','落地扇','fan',584,126,30,demo='off')
dev('study','电脑插座','switch',585,42,35,demo='on')
light('bath','浴室照明',402,104)
light('bath','浴霸',405,44,True,appliance='bath_heater')
light('entry','玄关筒灯',551,195)
dev('entry','扫地机','vacuum',412,197,11,appliance='vacuum',
    route=[mm(x,z) for x,z in [(412,197),(456,197),(456,182),(524,182),(524,196),(540,196),(540,181),(586,181),(586,208),(550,208)]])
dev('entry','门磁','binary_sensor',633,195,65)
dev('entry','摄像机','camera',495,177,108,demo='unavailable')
dev('balcony','洗衣机','switch',34,383,23,appliance='washer',turn=1)
dev('balcony','晾衣机','cover',137,386,84,appliance='airer')
light('balcony','晾衣机照明',137,386,True)
light('balcony','阳台筒灯',256,392)
data=dict(height=2700,rooms=rooms,walls=walls,boxes=boxes,devices=devices)
dest=Path(__file__).resolve().parents[1]/'skills/ha-3d-home/assets/home.json'
dest.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print(len(rooms),'zones,',len(boxes),'parts,',len(devices),'controls')
