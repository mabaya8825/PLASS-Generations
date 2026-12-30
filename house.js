'use strict';
const $=id=>document.getElementById(id),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ROOMS={laundry:{n:'Laundry / dock',f:0,x:0,y:0,w:5.5,d:4.45,p:[3.15,3.5],fill:'#b8d8d3'},kitchen:{n:'Kitchen',f:0,x:5.5,y:0,w:6.1,d:4.45,p:[8.55,3.05],fill:'#f3dfb5'},dining:{n:'Dining room',f:0,x:11.6,y:0,w:6.1,d:4.45,p:[14.65,3.6],fill:'#e8d6bf'},toilet:{n:'Toilet',f:0,x:0,y:6.1,w:5.5,d:4.65,p:[2.75,7.05],fill:'#d0e5ef'},family:{n:'Family room',f:0,x:5.5,y:6.1,w:6.1,d:4.65,p:[8.55,7.15],fill:'#e5d9c5'},living:{n:'Living room',f:0,x:11.6,y:6.1,w:6.1,d:4.65,p:[14.65,7.2],fill:'#daddcc'},parents:{n:'Parents’ room',f:1,x:0,y:0,w:5.5,d:4.45,p:[2.75,3.35],fill:'#dfd5e8'},bath2:{n:'Bathroom 2',f:1,x:5.5,y:0,w:6.1,d:4.45,p:[8.55,3.25],fill:'#b6d4e7'},sons:{n:'Sons’ room',f:1,x:11.6,y:0,w:6.1,d:4.45,p:[14.65,3.45],fill:'#d5dfef'},baby:{n:'Baby’s room',f:1,x:0,y:6.1,w:5.5,d:4.65,p:[2.75,7.12],fill:'#f0d5df'},bath1:{n:'Bathroom 1',f:1,x:5.5,y:6.1,w:6.1,d:4.65,p:[8.55,7.12],fill:'#cce2ef'},grandma:{n:'Grandmother',f:1,x:11.6,y:6.1,w:6.1,d:4.65,p:[14.65,7.15],fill:'#e1d9ee'},entry:{n:'Entry',f:0,x:17.7,y:6.1,w:2.7,d:4.65,p:[19.15,9.45],fill:'#c7d9b6'},stairs:{n:'Staircase',f:0,x:17.7,y:0,w:2.7,d:6.1,p:[19.05,5.27],fill:'#ddc9a0'},dock:{n:'Charging dock',f:0,x:3.72,y:1.05,p:[4.15,1.71]},garage:{n:'Two-car garage',f:0,x:0,y:11.8,w:6.3,d:4.45,p:[3.15,12.23],fill:'#b8c0c4'},storage:{n:'Storage / secondary fridge & pantry',f:0,x:6.3,y:11.8,w:2.65,d:4.45,p:[7.6,12.73],fill:'#ead9b4'},workshop:{n:'Workshop',f:0,x:8.95,y:11.8,w:3.05,d:4.45,p:[10.47,12.73],fill:'#d1c6b8'},garden:{n:'Gardens',f:0,x:0,y:-6.4,w:4.75,d:4.65,p:[2.37,-5.25],fill:'#a7c58e'},pool:{n:'Swimming pool',f:0,x:4.75,y:-6.4,w:7.25,d:4.65,p:[8.3,-5.8],fill:'#b5dce5'},mailbox:{n:'Mailbox',f:0,x:19.85,y:17.15,w:.9,d:.85,p:[19.15,17.55],fill:'#cad9bd'}};
const BACKYARD_ROOMS=new Set(['garden','pool']);
// Rear access coordinates are shared by the wall openings, paving and walking routes.
const REAR={laundry:{x:3.12,w:1.00,hallX:2.75},kitchen:{x:7.12,w:1.24,hallX:8.55}};
const BACK_WALK=-1.05, GARDEN_AISLE=2.37, POOL_WALK=5.12, POOL_FAR=-5.8;
const FRONT_ROOMS=new Set(['garage','storage','workshop','mailbox']);
const roomOf=x=>ROOMS[x]||ROOMS.laundry;
function routeTo(a,room){
 if(a.target===room&&a.route.length)return;if(a.room===room&&!a.moving)return;
 const to=roomOf(room),from=roomOf(a.room),dest={f:to.f,x:to.p[0],y:to.p[1]},path=[],hall=5.28;
 const push=(f,x,y)=>{let prev=path.at(-1)||a;if(Math.abs(prev.x-x)+Math.abs(prev.y-y)+Math.abs(prev.f-f)>.05)path.push({f,x,y});};
 const floor=Math.round(a.f),outside=floor===0&&a.y<0,goingBack=BACKYARD_ROOMS.has(room);
 // The garden aisle and the narrow dry deck beside the pool connect to the rear walkway.
 function toBackWalk(){
  if(a.y<BACK_WALK){
   if(a.x<4.75){push(0,GARDEN_AISLE,a.y);push(0,GARDEN_AISLE,BACK_WALK);}
   else if(a.y<-5.2){push(0,POOL_WALK,a.y);push(0,POOL_WALK,BACK_WALK);}
   else{push(0,POOL_WALK,a.y);push(0,POOL_WALK,BACK_WALK);}
  }else push(0,a.x,BACK_WALK);
 }
 function throughRear(key,inward){
  const door=REAR[key];
  if(inward){push(0,door.x,BACK_WALK);push(0,door.x,-.15);push(0,door.x,.22);push(0,door.x,3.78);push(0,door.hallX,4.15);push(0,door.hallX,hall);}
  else{push(0,door.hallX,hall);push(0,door.hallX,4.15);push(0,door.x,3.78);push(0,door.x,.22);push(0,door.x,-.15);push(0,door.x,BACK_WALK);}
 }
 function toOutdoor(){
  if(room==='garden'){push(0,GARDEN_AISLE,BACK_WALK);push(0,GARDEN_AISLE,dest.y);}
  else{push(0,POOL_WALK,BACK_WALK);push(0,POOL_WALK,POOL_FAR);push(0,dest.x,POOL_FAR);}
 }
 if(outside){
  toBackWalk();
  if(goingBack){toOutdoor();a.route=path;a.target=room;a.moving=path.length>0;return;}
  const key=['laundry','dock'].includes(room)?'laundry':room==='kitchen'?'kitchen':a.x<4.75?'laundry':'kitchen';
  throughRear(key,true);
 }else if(floor===0&&a.x>20.4){push(0,21.05,hall);push(0,19.05,hall);}
 else if(floor===0&&a.y>10.75){push(0,a.x,11.25);push(0,19.15,11.25);push(0,19.15,9.45);push(0,19.05,hall);}
 else if(floor===0&&a.y<4.45&&a.x<5.5){push(0,REAR.laundry.x,a.y);push(0,REAR.laundry.x,3.78);push(0,2.75,4.15);push(0,2.75,hall);}
 else if(floor===0&&a.y<4.45&&a.x<11.6){ // Kitchen's island and rear counters leave a dedicated aisle.
  if(a.y<2.55){push(0,REAR.kitchen.x,a.y);push(0,REAR.kitchen.x,3.78);}else push(0,a.x,3.78);
  push(0,8.55,3.78);push(0,8.55,hall);
 }
 else if(a.moving){if(Math.abs(a.f-floor)>.005){push(floor,19.05,1.1);}push(floor,a.x,hall);}
 else if(a.room==='entry'){push(a.f,19.05,hall);}
 else{push(a.f,from.p[0],hall);}
 if(floor!==to.f){push(floor,19.05,hall);push(floor,19.05,1.1);push(to.f,19.05,1.1);push(to.f,19.05,hall);}
 if(goingBack){throughRear(room==='garden'?'laundry':'kitchen',false);toOutdoor();}
 else if(FRONT_ROOMS.has(room)){push(0,19.05,hall);push(0,19.15,9.45);push(0,19.15,11.25);push(0,dest.x,11.25);push(0,dest.x,dest.y);}
 else if(room==='entry'){push(0,19.05,hall);push(0,dest.x,dest.y);}
 else if(room==='dock'){push(0,2.75,hall);push(0,3.2,3.78);push(0,REAR.laundry.x,1.71);push(0,dest.x,dest.y);}
 else{push(to.f,to.p[0],hall);push(to.f,dest.x,dest.y);}
 a.route=path;a.target=room;a.moving=path.length>0;
}
function travel(a,dt){let amount=dt*((a.target==='mailbox'||BACKYARD_ROOMS.has(a.target))?Math.max(6+rate*1.45,rate*5.8):6+rate*1.45);while(a.route.length&&amount>0){let p=a.route[0],dx=p.x-a.x,dy=p.y-a.y,df=p.f-a.f,dist=Math.hypot(dx,dy,df*5);if(dist<amount){a.x=p.x;a.y=p.y;a.f=p.f;a.route.shift();amount-=dist;}else{a.x+=dx*amount/dist;a.y+=dy*amount/dist;a.f+=df*amount/dist;amount=0;}}a.moving=a.route.length>0;if(!a.moving)a.room=a.target;a.phase+=dt*(a.moving?14:4);}
const DINING_TABLE={x:12.85,y:1.22,w:3.55,d:1.65,z:.82};
const DINING_SEATS=[
 {id:'dad',x:12.34,y:2.045,face:'east',z:.49},
 {id:'mom',x:16.91,y:2.045,face:'west',z:.49},
 {id:'son1',x:13.75,y:.72,face:'south',z:.49},
 {id:'son2',x:15.50,y:.72,face:'south',z:.49},
 {id:'grandma',x:13.75,y:3.38,face:'north',z:.49},
 {id:'baby',x:15.50,y:3.38,face:'north',z:.68,high:true}
];
const FAMILY_COUCH={x:5.84,y:9.34,w:3.46,d:1.09,face:'north',z:.47};
const TV_TARGET={x:6.83,y:6.82};
const TV_SEATS=['dad','mom','son1','son2'].map((id,i)=>({id,x:FAMILY_COUCH.x+.58+i*.77,y:FAMILY_COUCH.y+.48,face:'north',z:FAMILY_COUCH.z,look:TV_TARGET}));
const HOMEWORK_SEATS=[
 {id:'dad',x:12.48,y:8.04,face:'east',z:.47},
 {id:'son1',x:12.48,y:9.29,face:'east',z:.47,study:true},
 {id:'mom',x:16.87,y:8.04,face:'west',z:.47},
 {id:'son2',x:16.87,y:9.29,face:'west',z:.47,study:true}
];
const GRANDMA_BED={x:12.93,y:8.59,f:1,z:.59};
const FACINGS={north:[0,-1],south:[0,1],east:[1,0],west:[-1,0]};
const cv=$('house'),ctx=cv.getContext('2d');let W=800,H=650,DPR=1,S=20,origins={},drag=null,frame=0;
const WID=20.4,FIRST_WID=32.4,DEP=10.75,wallH=.67,objects=[[],[]];
function add(f,x,y,z,w,d,h,c,typ='box'){objects[f].push({x,y,z,w,d,h,c,typ});}
function box(f,x,y,w,d,h,c,z=0){add(f,x,y,z,w,d,h,c);}
function wall(f,x,y,w,d,h=wallH){const nx=Math.max(1,Math.ceil(w/1.2)),ny=Math.max(1,Math.ceil(d/1.2));for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)box(f,x+i*w/nx,y+j*d/ny,w/nx,d/ny,h,'#edf2ee');}
function segmentDoor(f,rx,ry,rw,side){const x=rx+rw/2;wall(f,rx,ry,x-.65-rx,.10);wall(f,x+.65,ry,rx+rw-x-.65,.10);}
function bed(f,x,y,w,d,c){box(f,x,y,w,d,.36,'#b39f87');box(f,x+.05,y+.05,w-.1,d-.1,.22,'#f8f8f3',.36);box(f,x+.09,y+.68,w-.18,d-.77,.09,c,.58);box(f,x+.14,y+.11,w-.28,.45,.16,'#fbfcf9',.58);box(f,x-.035,y-.035,w+.07,.13,.8,'#b5a18e');}
function sofa(f,x,y,w,d,c,face='south'){
 box(f,x,y,w,d,.28,'#737e78');box(f,x+.08,y+.08,w-.16,d-.16,.19,c,.28);
 if(face==='north'||face==='south'){
  box(f,x,face==='south'?y:y+d-.22,w,.22,.74,c);
  box(f,x,y,.20,d,.56,c);box(f,x+w-.20,y,.20,d,.56,c);
  const n=Math.max(1,Math.round((w-.4)/.78));for(let i=1;i<n;i++)box(f,x+.2+(w-.4)*i/n-.014,y+.13,.028,d-.26,.024,'#728c81',.47);
 }else{
  box(f,face==='east'?x:x+w-.22,y,.22,d,.74,c);
  box(f,x,y,w,.20,.56,c);box(f,x,y+d-.20,w,.20,.56,c);
  const n=Math.max(1,Math.round((d-.4)/.78));for(let i=1;i<n;i++)box(f,x+.13,y+.2+(d-.4)*i/n-.014,w-.26,.028,.024,'#728c81',.47);
 }
}
function counter(f,x,y,w,d,c='#d4cebf'){box(f,x,y,w,d,.81,c);box(f,x-.02,y-.02,w+.04,d+.04,.07,'#f4f2e9',.81);}
function table(f,x,y,w,d,h=.73,c='#a98661'){for(const [dx,dy] of [[.12,.12],[w-.25,.12],[.12,d-.25],[w-.25,d-.25]])box(f,x+dx,y+dy,.13,.13,h-.08,c);box(f,x,y,w,d,.1,c,h-.1);}
function chair(f,x,y,c='#af9c84',face='south',size=.50,height=.49,backH=height+.38){
 const legH=height-.13;for(let dx of [0,size-.09])for(let dy of [0,size-.09])box(f,x+dx,y+dy,.09,.09,legH,'#827460');
 box(f,x,y,size,size,.13,c,legH);
 if(face==='south')box(f,x,y,size,.10,backH,c);
 if(face==='north')box(f,x,y+size-.10,size,.10,backH,c);
 if(face==='east')box(f,x,y,.10,size,backH,c);
 if(face==='west')box(f,x+size-.10,y,.10,size,backH,c);
}
function bookcase(f,x,y,w,d){
 const wood='#a88b70',books=['#5f849b','#b97f71','#cfb178','#668e82','#a197b9','#7d8d6a'];
 box(f,x,y,w,d,1.65,'#977d66');box(f,x+.075,y+.08,w-.15,d-.02,1.5,'#bca58c',.08);
 for(let level=0;level<3;level++){const z=.14+level*.49;box(f,x,y,w,d,.07,wood,z);let bx=x+.13;for(let j=0;bx<x+w-.24;j++){let bw=.11+(j%3)*.045;box(f,bx,y+d-.19,bw,.17,.29+(j%3)*.038,books[(j+level*2)%books.length],z+.07);bx+=bw+.035;}}
 box(f,x,y,w,d,.08,wood,1.65);box(f,x,y,.09,d,1.65,wood);box(f,x+w-.09,y,.09,d,1.65,wood);
}
function plant(f,x,y){box(f,x,y,.32,.32,.26,'#bd9a79');box(f,x+.12,y+.12,.08,.08,.43,'#63886b',.26);for(let j=0;j<4;j++){let a=j*Math.PI/2;box(f,x+.06+Math.cos(a)*.18,y+.06+Math.sin(a)*.18,.22,.22,.19,j%2?'#82a67b':'#699c78',.44+j*.03)}}
function bath(f,x,y){box(f,x+.25,y+.24,1.75,.82,.5,'#f4f7f6');box(f,x+.4,y+.37,1.45,.55,.03,'#aacedc',.5);box(f,x+.25,y+.24,.12,.82,.58,'#fff');box(f,x+2.5,y+.35,.65,.83,.43,'#f5f7f7');box(f,x+2.56,y+.49,.53,.5,.07,'#cde5e9',.43);box(f,x+2.55,y+.17,.55,.23,.73,'#fff');counter(f,x+4.3,y+.2,.95,.67,'#b2c5ca');box(f,x+4.42,y+.34,.65,.36,.06,'#b4d6e0',.88);}
function rug(f,x,y,w,d,c){add(f,x,y,.028,w,d,.002,c,'rug');}
// Composite objects share a depth anchor; their parts render in explicit physical order.
function furnitureGroup(f,x,y,w,d,build){const start=objects[f].length;build();const parts=objects[f].splice(start);objects[f].push({x,y,w,d,parts,typ:'group'});}
function furniture(){objects[0].length=0;objects[1].length=0;const furnished=!['empty','move'].includes(stageAt(year,minute));const nursery=year<2035||year>=2067&&year<2072||year===2140;for(let f=0;f<2;f++){// outer low wall and interior partitions, open door gaps at the corridor
 if(f===0){let x=0;for(const door of [REAR.laundry,REAR.kitchen]){let left=door.x-door.w/2,right=door.x+door.w/2;wall(f,x,0,left-x,.11,.85);x=right;}wall(f,x,0,WID-x,.11,.85);}else wall(f,0,0,WID,.11,.85);wall(f,0,0,.11,DEP,.65);if(f===1)wall(f,WID-.11,0,.11,DEP,.65);else{wall(f,WID-.11,0,.11,4.45,.65);wall(f,WID-.11,6.1,.11,DEP-6.1,.65);}wall(f,0,DEP-.11,18.0,.11,.38);wall(f,19.7,DEP-.11,.7,.11,.38);
 for(let x of [5.5,11.6,17.7]){wall(f,x,0,.11,4.45);wall(f,x,6.1,.11,4.65);}
 for(let r of Object.values(ROOMS).filter(r=>r.f===f&&r.w&&r.x<17.7&&r.y>=0&&r.y<DEP)){let y=r.y<5?4.45:6.1;segmentDoor(f,r.x,y,r.w);}

 for(let j=0;j<11;j++)box(f,18.12,.78+j*.37,1.82,.36,f===0?(11-j)*.11:.14,'#bcaa88');
 // windows as inset translucent panels along back wall
 for(let x of (f===0?[.28,12.6]:[1.0,6.5,12.6])){box(f,x,.04,2.2,.045,.48,'#b1d6d8',.27);box(f,x+1.05,.035,.04,.055,.48,'#e8f1ef',.27);}
 }
 // Rear doorways: cutaway walls have real gaps. The laundry leaf is hinged open
 // outward, and the sliding glass leaf is parked beside the kitchen opening.
 for(const door of [REAR.laundry,REAR.kitchen]){
  const left=door.x-door.w/2,right=door.x+door.w/2;
  box(0,left-.10,-.035,.10,.18,1.22,'#506e66');box(0,right,-.035,.10,.18,1.22,'#506e66');
  box(0,left,-.14,door.w,.30,.055,'#d2c3a1');
 }
 const ld=REAR.laundry.x-REAR.laundry.w/2;
 box(0,ld-.08,-.77,.08,.77,1.12,'#846648');box(0,ld-.13,-.67,.15,.075,.09,'#d3bb75',.62);
 const kd=REAR.kitchen.x+REAR.kitchen.w/2;
 box(0,kd+.04,-.09,1.24,.075,1.12,'#659da7');box(0,kd+.04,-.11,1.24,.055,.08,'#dfeceb',1.12);
 for(const x of [kd+.04,kd+.62,kd+1.23])box(0,x,-.12,.055,.07,1.12,'#e8f2ee');
 // downstairs laundry, charging platform, utility shelving
 for(let x of [.3,1.65]){box(0,x,.55,1.1,.96,.95,'#e9eded');box(0,x+.16,1.49,.78,.06,.61,'#aec4cb',.18);box(0,x+.27,1.52,.56,.055,.42,'#647f88',.27);box(0,x+.10,.62,.72,.3,.05,'#c1d1d3',.95);}
 counter(0,.3,2.18,1.6,.65,'#c3d1cb');box(0,.55,2.26,.63,.42,.08,'#9eb9bd',.87);box(0,3.5,.82,1.3,1.54,.12,'#225d59');box(0,3.61,.94,1.08,1.3,.04,'#8addbc',.12);box(0,3.5,.82,1.3,.2,1.18,'#3b7e79');box(0,3.75,.83,.82,.06,.34,'#82dfd0',.65);box(0,.55,3.35,1.0,.64,.6,'#a99d87');
 // kitchen counters, cooktop, sink, fridge, island, barstools
 counter(0,5.82,.2,.64,.76,'#c7b99e');counter(0,7.82,.2,2.77,.76,'#c7b99e');counter(0,5.82,1.0,.75,2.05,'#c7b99e');box(0,7.88,.32,1.24,.57,.04,'#505f65',.89);for(let x of [8.04,8.66])for(let y of [.42,.67])box(0,x,y,.22,.18,.035,'#242f35',.93);box(0,9.2,.37,.78,.43,.055,'#8babb3',.89);box(0,9.53,.31,.08,.12,.23,'#b5c7ca',.89);box(0,10.52,.22,.86,.98,1.67,'#b7c9cf');box(0,10.56,1.20,.78,.04,.73,'#d5e3e4',.82);counter(0,7.45,1.58,2.67,.89,'#baa986');for(let x of [7.72,8.65,9.58]){box(0,x,2.66,.34,.34,.5,'#a08764');box(0,x-.05,2.61,.44,.44,.1,'#e1c7a3',.5);}for(let j=0;j<3;j++)box(0,8.35+j*.29,1.75,.2,.18,.14,['#d8775b','#75a467','#d9b75a'][j],.89);
 // Dining room: six seats around a prominent, solid wood tabletop.
 if(furnished){rug(0,12.00,.32,5.32,3.67,'#c8bdac');const dt=DINING_TABLE;
 furnitureGroup(0,dt.x,dt.y,dt.w,dt.d,()=>{
  // Four sturdy legs, apron, then the tabletop; settings are always drawn on top.
  for(const dx of [.17,dt.w-.35])for(const dy of [.17,dt.d-.35])box(0,dt.x+dx,dt.y+dy,.18,.18,dt.z-.16,'#765139');
  box(0,dt.x+.10,dt.y+.10,dt.w-.20,dt.d-.20,.15,'#815d43',dt.z-.24);
  box(0,dt.x,dt.y,dt.w,dt.d,.13,'#ac7950',dt.z-.13);
  for(let i=1;i<4;i++)box(0,dt.x+.06,dt.y+i*dt.d/4,dt.w-.12,.015,.002,'#95653f',dt.z+.003);
  for(const seat of DINING_SEATS){
   const v=FACINGS[seat.face],px=seat.x+v[0]*.86,py=seat.y+v[1]*.86;
   box(0,px-.25,py-.19,.50,.38,.012,'#e6d2a9',dt.z+.01);
   add(0,px-.16,py-.16,dt.z+.025,.32,.32,.02,'#fcfaf2','plate');
   add(0,px-.105,py-.105,dt.z+.047,.21,.21,.008,'#e8ddd0','plate');
  }
  add(0,dt.x+dt.w/2-.15,dt.y+dt.d/2-.11,dt.z+.015,.30,.22,.09,'#ebd6ab','plate');
 });
 for(const seat of DINING_SEATS){
  const sz=.70,x=seat.x-sz/2,y=seat.y-sz/2;
  furnitureGroup(0,x,y,sz,sz,()=>{
   chair(0,x,y,seat.high?'#d3b88a':'#956c4c',seat.face,sz,seat.z,seat.high?1.30:1.18);
   if(seat.high){box(0,seat.x-.34,seat.y-.36,.68,.20,.065,'#f7e7c8',seat.z+.20);box(0,seat.x-.32,seat.y-.19,.075,.40,.31,'#d2b598',seat.z);box(0,seat.x+.245,seat.y-.19,.075,.40,.31,'#d2b598',seat.z);}
  });
 }
 }
 // powder room
 box(0,.36,6.43,1,.82,.49,'#fcfdfb');box(0,.48,6.58,.73,.55,.06,'#9dbec9',.49);box(0,.38,6.38,.95,.23,.76,'#f4f7f8');counter(0,4.08,6.4,1.1,.75,'#adc7cc');box(0,4.24,6.54,.68,.4,.055,'#bddce2',.88);rug(0,1.6,8.17,2.15,1.08,'#b2d1d8');
 // Family room: TV screen on the north side, four-seat couch facing it directly.
 if(furnished){rug(0,5.92,7.23,4.95,3.18,'#c7c6af');
 const fc=FAMILY_COUCH;sofa(0,fc.x,fc.y,fc.w,fc.d,'#789b91',fc.face);
 table(0,6.43,8.02,2.1,.66,.42,'#af9677');
 // The screen faces south, towards the couch. Keep the central doorway open.
 box(0,5.83,6.38,2.01,.57,.49,'#9c8a74');
 box(0,6.02,6.50,1.64,.13,.99,'#293d43',.49);
 box(0,6.11,6.64,1.46,.026,.82,'#416979',.57);
 box(0,6.18,6.671,1.32,.014,.66,'#527c88',.64);
 box(0,6.66,6.48,.35,.20,.07,'#293d43',.49);
 plant(0,10.75,6.48);box(0,10.40,9.72,.77,.62,.48,'#b6a389');

 // Guest reception living room: conversation seating + visible bookshelves, no television.
 rug(0,12.04,7.20,5.12,3.26,'#c2cfb4');
 sofa(0,11.94,7.51,1.06,2.91,'#9aafa1','east');
 sofa(0,16.34,7.51,1.06,2.91,'#9aafa1','west');
 table(0,13.72,8.35,1.99,.93,.45,'#a78d72');
 bookcase(0,11.98,6.43,1.72,.45);bookcase(0,15.64,6.43,1.72,.45);
 box(0,14.21,8.52,.43,.31,.05,'#a6b3a4',.45);
 plant(0,13.84,10.11);plant(0,16.96,6.92);box(0,18.05,9.95,.9,.65,.43,'#c9b298');
 }
 // Front garage and utility wing; transform the existing furniture into the front apron.
 const garageStart=objects[0].length;
 wall(0,26.7,0,FIRST_WID-26.7,.11,.75);wall(0,20.4,0,.15,.11,.75);wall(0,23.45,0,.18,.11,.75);wall(0,26.55,0,.15,.11,.75);
 wall(0,FIRST_WID-.11,0,.11,4.45,.65);wall(0,20.4,0,.11,4.45,.65);
 for(const x of [26.7,29.35])wall(0,x,0,.11,4.45);
 for(const [x,w] of [[20.4,6.3],[26.7,2.65],[29.35,3.05]])segmentDoor(0,x,4.45,w);
 // Two parked cars, distinct body colors and visible wheels/windscreens.
 function parkedCar(x,y,c){
  furnitureGroup(0,x,y,2.05,3.38,()=>{
   for(let yy of [y+.48,y+2.55])for(let xx of [x-.06,x+1.73])box(0,xx,yy,.38,.52,.39,'#303a3b');
   box(0,x,y,2.05,3.38,.43,c,.20);
   box(0,x+.20,y+.85,1.65,1.55,.53,c,.63);
   box(0,x+.27,y+.64,1.51,.38,.09,'#688b9a',.69);
   box(0,x+.27,y+2.25,1.51,.39,.09,'#688b9a',.69);
   for(let xx of [x+.13,x+1.58]){box(0,xx,y+.02,.32,.13,.10,'#e5e4c7',.48);box(0,xx,y+3.25,.32,.10,.09,'#b94c51',.48);}
  });
 }
 if(furnished&&year<2135||year===2140&&stageAt(year,minute)==='occupied'){parkedCar(20.93,.48,'#7798ac');parkedCar(24.08,.48,'#b9b7ae');}
 // Shelves, cabinet, secondary fridge and organized pantry.
 bookcase(0,26.98,.24,1.22,.55);bookcase(0,27.03,1.08,1.12,.54);
 box(0,28.26,.24,.90,1.02,1.78,'#c0d0d3');box(0,28.30,1.25,.82,.04,.72,'#e7eeec',1.01);
 box(0,28.41,1.29,.10,.05,.48,'#869c9f',.84);
 for(let j=0;j<3;j++)box(0,27.1+j*.34,2.30,.29,.52,.42,'#c5ac7e');
 // Workbench, tool cabinet and visibly arranged tools.
 counter(0,29.62,.22,2.43,.80,'#a99985');box(0,29.62,.22,2.43,.10,.72,'#89745d',.89);
 for(let j=0;j<5;j++)box(0,29.85+j*.41,.35,.16,.28,.08,['#6d858b','#c6a35d','#80938d'][j%3],.92);
 box(0,31.30,1.45,.85,.65,1.18,'#9babb3');for(let j=0;j<3;j++)box(0,31.40,2.11,.60,.04,.07,'#d5dddd',.22+j*.28);
 chair(0,30.02,1.34,'#a69b8b');
 // Move the front wing forward, with its internal doors facing the home.
 const transformFront=o=>{o.x-=20.4;o.y=16.25-o.y-o.d;if(o.parts)o.parts.forEach(transformFront);};
 objects[0].slice(garageStart).forEach(transformFront);
 const backyardStart=objects[0].length;
 // Garden beds and flowers with open paths for the android.
 for(const x of [20.75,23.48]){rug(0,x,7.85,1.25,2.45,'#a78b68');rug(0,x+.08,7.93,1.09,2.29,'#765e43');
 for(let y=8.08;y<10.05;y+=.52){for(let j=0;j<2;j++){const px=x+.21+j*.51;box(0,px,y,.32,.32,.27,'#68975f',.18);box(0,px+.08,y+.08,.16,.16,.15,['#d9b85f','#d8848b','#8eb087'][Math.round(y*5+j)%3],.45);}}}
 // Visible gravel garden aisle, stepping stones, and a paved dry walkway around the pool.
 // Pool coping, blue water surface, gentle tile lines, deck furniture and steps.
 rug(0,25.32,6.27,6.91,4.31,'#e4d9be');
 rug(0,25.62,7.15,6.40,3.06,'#eee9d7');
 rug(0,25.84,7.37,5.96,2.62,'#4eb4cb');
 for(let j=0;j<9;j++)rug(0,26.0+j*.62,7.58,.38,.035,'#95dce7');
 for(let j=0;j<3;j++)box(0,25.92,7.48+j*.27,.91,.24,.045,'#b8e3e8',.09);
 for(const x of [30.8,31.52]){box(0,x,6.34,.57,.54,.14,'#aaa18e');box(0,x,6.35,.57,.12,.38,'#f0eee2',.14);}
 // Backyard furnishings sit beyond the rear facade, not beside the house.
 const transformBack=o=>{o.x-=20.4;o.y-=12.5;o.backyard=true;if(o.parts)o.parts.forEach(transformBack);};
 objects[0].slice(backyardStart).forEach(transformBack);
 rug(0,GARDEN_AISLE-.45,-6.16,.90,5.76,'#e2d6b7');
 for(let y=-5.98;y<-.6;y+=.55)rug(0,GARDEN_AISLE-.33,y,.66,.37,'#f4e6ce');
 rug(0,POOL_WALK-.20,-6.15,.44,5.72,'#d9cbb0');
 rug(0,POOL_WALK-.20,POOL_FAR-.35,6.6,.70,'#e8ddc3');
 for(const door of [REAR.laundry,REAR.kitchen])rug(0,door.x-door.w/2,-1.55,door.w,1.55,'#d9c8a9');
 // Curbside mailbox beside the front walkway, with a post, box and red flag.
 box(0,20.12,17.43,.17,.17,1.02,'#786b5d');
 box(0,19.87,17.23,.66,.62,.32,'#4c6267',1.02);
 box(0,19.92,17.27,.56,.54,.10,'#657b80',1.34);
 box(0,19.94,17.85,.52,.045,.24,'#9aaeb1',1.06);
 box(0,20.50,17.48,.055,.09,.38,'#bb494b',1.14);
 box(0,20.50,17.48,.055,.22,.10,'#bb494b',1.42);
 // upstairs bedrooms: distinct beds in sons' room, bathrooms between rooms
 if(furnished){rug(1,.45,1.0,4.55,3.15,'#cec0d6');bed(1,.52,.42,2.1,2.63,'#adc3c3');box(1,3.82,.35,1.22,2.75,1.45,'#c6b69c');box(1,.15,2.5,.55,.55,.51,'#b79f86');box(1,2.75,.4,.62,.55,.48,'#b79f86');plant(1,4.64,3.65);bath(1,5.5,0);rug(1,6.85,2.3,3.28,.86,'#b6d3dc');
 rug(1,12.05,.66,5.13,3.33,'#c0cfe2');bed(1,11.86,.42,1.52,2.55,'#85a7bd');bed(1,15.98,.42,1.54,2.55,'#b0b6cf');table(1,13.8,.31,1.8,.82,.72,'#a38b70');chair(1,14.43,1.28,'#9fafa9');box(1,13.95,.49,.55,.42,.05,'#668bae',.72);box(1,14.65,.47,.57,.4,.045,'#c1a978',.72);box(1,16.83,3.31,.67,.73,.8,'#b9c1c9');
 // baby's nursery and grandmother, lower hall-adjacent accessible bathroom
 if(nursery){rug(1,.36,6.55,4.7,3.75,'#e7c8d7');box(1,.4,7.37,1.53,2.28,.4,'#e7d6b8');box(1,.49,7.47,1.35,2.1,.17,'#fff1ee',.4);for(let y=7.37;y<9.7;y+=.26){box(1,.4,y,.075,.065,.75,'#d6beae');box(1,1.86,y,.075,.065,.75,'#d6beae');}box(1,.4,7.37,1.53,.08,.75,'#d6beae');box(1,.4,9.57,1.53,.08,.75,'#d6beae');counter(1,3.75,8.57,1.25,.8,'#d2adbf');box(1,3.88,8.7,.96,.55,.12,'#f2e6df',.88);sofa(1,4.03,6.53,.96,.9,'#cbb6c8');plant(1,.25,10.05);}else{rug(1,.36,6.55,4.7,3.75,'#dfd6e2');bed(1,.44,7.1,1.75,2.6,'#9b8dba');table(1,3.25,7.1,1.60,.75,.76);chair(1,3.75,8.03,'#ae9c8d','north');bookcase(1,3.55,9.9,1.4,.45);}
 bath(1,5.5,6.1);rug(1,6.75,8.18,3.6,1.26,'#a9cad5');box(1,6.25,6.39,.12,1.16,.65,'#b1c2c8');
 rug(1,12.0,6.5,5.3,3.95,'#d0c6e2');bed(1,12.0,7.43,1.86,2.66,'#9f96bd');box(1,14.06,9.5,.7,.7,.55,'#bfae91');sofa(1,16.15,8.8,1.05,1.05,'#b4a5c4');box(1,16.4,6.55,1.0,1.15,1.34,'#bfae91');plant(1,12.0,6.45);}
else{bath(1,5.5,0);bath(1,5.5,6.1);}
// The small tree planted in 2032 grows into a mature landmark.
if(year>=2032){const age=Math.min(55,year-2032),size=.55+age*.028,height=.45+age*.029;box(0,14.25,-3.65,.19+age*.005,.19+age*.005,height,'#80664b');for(let i=0;i<5;i++){let a=i*Math.PI*2/5;box(0,14.25+Math.sin(a)*size*.45-size*.45,-3.65+Math.cos(a)*size*.45-size*.45,size*.90,size*.9,.48+age*.009,i%2?'#679759':'#78a46a',height*.82);}}
}
function rgb(hex){let h=hex.replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function shade(h,k){let [r,g,b]=rgb(h);return `rgb(${clamp(Math.round(r*k),0,255)},${clamp(Math.round(g*k),0,255)},${clamp(Math.round(b*k),0,255)})`;}
function raw(x,y,z=0){return [(x-WID/2)*Math.cos(angle)-(y-DEP/2)*Math.sin(angle),((x-WID/2)*Math.sin(angle)+(y-DEP/2)*Math.cos(angle))*.54-z*.91];}
function project(x,y,z,f){let p=raw(x,y,z),o=origins[f]||origins[0]||origins[1];return [o[0]+p[0]*S,o[1]+p[1]*S];}
function poly(points,fill,stroke=null,width=.6){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}}
function rect3(f,x,y,w,d,fill,z=0,stroke=null){poly([[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(p=>project(p[0],p[1],z,f)),fill,stroke);}
function depth(o){return (o.x+o.w/2-WID/2)*Math.sin(angle)+(o.y+o.d/2-DEP/2)*Math.cos(angle);}
function cube(o,f){if(o.parts){for(const part of o.parts)cube(part,f);return;}if(o.typ==='plate'){let points=[];for(let i=0;i<24;i++){let a=i*Math.PI/12;points.push(project(o.x+o.w/2+Math.cos(a)*o.w/2,o.y+o.d/2+Math.sin(a)*o.d/2,o.z+o.h,f));}poly(points,o.c,'#a28c73',.45);return;}let {x,y,z,w,d,h,c}=o;const p=[project(x,y,z,f),project(x+w,y,z,f),project(x+w,y+d,z,f),project(x,y+d,z,f)],q=[project(x,y,z+h,f),project(x+w,y,z+h,f),project(x+w,y+d,z+h,f),project(x,y+d,z+h,f)];let faces=[{idx:0,dd:depth({x:x,y:y,w,d:0}),k:.89},{idx:1,dd:depth({x:x+w,y,w:0,d}),k:.76},{idx:2,dd:depth({x,y:y+d,w,d:0}),k:.82},{idx:3,dd:depth({x,y,w:0,d}),k:.78}].sort((a,b)=>a.dd-b.dd);for(let v of faces.slice(2)){let i=v.idx,j=(i+1)%4;poly([p[i],p[j],q[j],q[i]],shade(c,v.k),null);}poly(q,shade(c,1.035),shade(c,.83),.42);}
function textP(txt,x,y,style={}){ctx.save();ctx.font=style.font||'600 12px Segoe UI,Arial';ctx.textAlign=style.align||'center';ctx.textBaseline='middle';if(style.bg){let w=ctx.measureText(txt).width;ctx.fillStyle=style.bg;ctx.beginPath();ctx.roundRect(x-w/2-5,y-8,w+10,16,4);ctx.fill();}ctx.fillStyle=style.color||'#385557';ctx.fillText(txt,x,y);ctx.restore();}
function calculate(){let r=cv.getBoundingClientRect();DPR=Math.min(window.devicePixelRatio||1,2);W=r.width;H=r.height;if(cv.width!==Math.round(W*DPR)||cv.height!==Math.round(H*DPR)){cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);}ctx.setTransform(DPR,0,0,DPR,0,0);let pts=[];for(let x of [0,show==='1'?WID:23.0])for(let y of [show==='1'?0:-6.4,show==='1'?DEP:18.15])for(let z of [-.34,2.75])pts.push(raw(x,y,z));let minX=Math.min(...pts.map(p=>p[0])),maxX=Math.max(...pts.map(p=>p[0])),minY=Math.min(...pts.map(p=>p[1])),maxY=Math.max(...pts.map(p=>p[1]));let dual=show==='both',areaH=H,tileH=dual?areaH/2:areaH;S=Math.min((W-25)/(maxX-minX), (tileH-25)/(maxY-minY))*zoom;const cx=W/2-(minX+maxX)*S/2,baseY=-(minY+maxY)*S/2;origins[1]=[cx,(dual?tileH/2:areaH/2)+baseY];origins[0]=[cx,(dual?tileH*1.5:areaH/2)+baseY];if(show==='0')origins[1]=[cx,origins[0][1]-tileH];if(show==='1')origins[0]=[cx,origins[1][1]+tileH];return tileH;}
function floorDraw(f){const dark=minute<360||minute>1170;const width=WID;const back=f===0;cube({x:0,y:0,z:-.28,w:width,d:DEP,h:.28,c:'#90a8a0'},f);rect3(f,0,0,width,DEP,dark?'#d3e1da':'#e1e8df',.01,'#9eb1a7');if(f===0){
 rect3(0,0,DEP,20.4,.5,'#c3c9c1',.015,'#9eb1a7');
 rect3(0,0,11.25,12,5,'#b9c2c0',.015,'#9eb1a7');
 rect3(0,0,16.25,6.3,.9,'#b9c2c0',.015,'#9eb1a7');
 rect3(0,12,16.25,8.4,1.9,'#b5cba0',.012,'#a1b79c');
 rect3(0,18.5,16.25,1.3,1.9,'#d5d8cb',.015);
 rect3(0,12,11.25,8.4,1.25,'#d5d8cb',.015);
 rect3(0,18.5,12.5,1.3,3.75,'#d5d8cb',.015);
 rect3(0,20.4,4.7,1.2,1.4,'#cfd9cd',.015);
 if(back){rect3(0,0,-6.4,20.4,6.4,'#a5c38e',.012,'#a1b79c');rect3(0,20.4,-1.55,1.2,6.25,'#cfd9cd',.015);rect3(0,0,-1.55,20.4,1.05,'#d5d8cb',.019);}
}
Object.entries(ROOMS).filter(([id,r])=>r.f===f&&r.w&&(back||!BACKYARD_ROOMS.has(id))).map(([,r])=>r).forEach(r=>{rect3(f,r.x+.04,r.y+.04,r.w-.08,r.d-.08,r.fill,.022,'#a5b5ad');});if(f===1)rect3(f,17.7,0,2.7,DEP,'#ddc9a0',.024,'#a5b5ad');
// fine plank seams and room activity highlight
for(let r of Object.values(ROOMS).filter(r=>r.f===f&&r.w&&['kitchen','dining','family','living','parents','sons','baby','grandma'].includes(Object.keys(ROOMS).find(k=>ROOMS[k]===r)))){for(let i=1;i<r.w;i+=.7){let a=project(r.x+i,r.y+.04,.027,f),b=project(r.x+i,r.y+r.d-.04,.027,f);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.strokeStyle='#52685b13';ctx.lineWidth=.5;ctx.stroke();}}
let target=roomOf(robot.target==='dock'?'laundry':robot.target);if(robotPresent&&target.f===f&&target.w&&(back||!BACKYARD_ROOMS.has(robot.target))){rect3(f,target.x+.16,target.y+.16,target.w-.32,target.d-.32,'#1ca78d15',.038,'#2aab97');}
// Foundation and rugs must never be painted over raised furniture.
for(const o of objects[f].filter(o=>o.typ==='rug'&&(back||!o.backyard)))rect3(f,o.x,o.y,o.w,o.d,o.c,o.z,'#9d9b8d');
for(let o of objects[f].filter(o=>o.typ!=='rug'&&(back||!o.backyard)).sort((a,b)=>depth(a)-depth(b)))cube(o,f);
// Dock state glow remains visible without an overlaid label.
if(f===0&&robotPresent){let p=project(4.18,1.58,.13,f);ctx.beginPath();ctx.ellipse(p[0],p[1],S*.53,S*.24,0,0,Math.PI*2);ctx.fillStyle=current?.room==='dock'?'#36d6a56b':'#84a7a631';ctx.fill();}
}
function ellipse(x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();}
function pointAt(a,f){const floor=Math.round(a.f);return project(a.x,a.y,floor===0?Math.max(0,a.f)*1.2:0,floor);}
function seatedPersonDraw(a){
 const seat=a.seat,f=Math.round(a.f),h=Math.max((a.height??1)*1.27,16/S),z=seat.z,body=a.color,edge=shade(body,.65);
 let [dx,dy]=FACINGS[seat.face];if(seat.look){const mx=seat.look.x-seat.x,my=seat.look.y-seat.y,len=Math.hypot(mx,my);dx=mx/len;dy=my/len;}
 const sx=-dy,sy=dx,pt=(forward,lateral,height)=>project(seat.x+dx*forward+sx*lateral,seat.y+dy*forward+sy*lateral,height,f);
 const stroke=(p,q,c,w)=>{ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.lineCap='round';ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();};
 const size=S*h;
 const footAnchor=project(seat.x,seat.y,.045,f);humanHalo(footAnchor[0],footAnchor[1],Math.max(18,size),body);
 // Hips at seat height, bent legs pointing toward the table or TV.
 for(let side of [-1,1]){const hip=pt(.02,side*.11*h,z+.06*h),knee=pt(.27*h,side*.12*h,z+.045*h),foot=pt(.36*h,side*.12*h,Math.max(.06,z-.36*h));stroke(hip,knee,edge,size*.12);stroke(knee,foot,edge,size*.11);stroke(foot,pt(.43*h,side*.12*h,Math.max(.06,z-.36*h)),edge,size*.10);}
 const torso=pt(0,0,z+.24*h),shoulder=pt(0,0,z+.42*h);
 stroke(torso,shoulder,edge,size*.44);stroke(pt(0,0,z+.09*h),torso,edge,size*.40);stroke(torso,shoulder,body,size*.34);stroke(pt(0,0,z+.09*h),torso,body,size*.30);
 for(let side of [-1,1]){const sh=pt(.02,side*.16*h,z+.4*h),el=pt(.13*h,side*.20*h,z+.23*h),hand=pt(.29*h,side*.14*h,z+.20*h);stroke(sh,el,edge,size*.09);stroke(el,hand,'#d5aa89',size*.075);}
 const head=pt(.01,0,z+.58*h);ellipse(head[0],head[1],size*.18+1,size*.20+1,'#574b42');ellipse(head[0],head[1],size*.18,size*.20,'#d5aa89');const hair=pt(-.035*h,0,z+.645*h);ellipse(hair[0],hair[1],size*.15,size*.087,pplHair(a.id));
 const face=pt(.105*h,0,z+.58*h);ellipse(face[0],face[1],Math.max(1,size*.026),Math.max(1,size*.022),'#705d54');
 if(seat.study){
  const laptopZ=z+.15*h,back=.23*h,front=.48*h,width=.24*h;
  poly([pt(back,-width,laptopZ),pt(front,-width,laptopZ),pt(front,width,laptopZ),pt(back,width,laptopZ)],'#a9b8bf','#536970',.5);
  poly([pt(front,-width,laptopZ),pt(front,width,laptopZ),pt(front-.035*h,width,laptopZ+.28*h),pt(front-.035*h,-width,laptopZ+.28*h)],'#345c6b','#536970',.5);
 }

}
function bedriddenGrandmaDraw(a){
 const f=1,z=.66, x=GRANDMA_BED.x, y=GRANDMA_BED.y;
 // A pillow, head, and covered body make the resident visibly reclined in the actual bed.
 const head=project(x,y-.80,z+.12,f),hair=project(x,y-.88,z+.13,f);
 humanHalo(head[0],head[1]+S*.48,Math.max(S,22),a.color);ellipse(head[0],head[1],Math.max(4.4,S*.23),Math.max(3.2,S*.18),'#d4ad96');
 ellipse(hair[0],hair[1],S*.19,S*.10,'#d8d8d7');
 rect3(f,x-.36,y-.56,.72,1.38,a.color,z+.055,'#665b78');
 const shoulder=project(x,y-.54,z+.09,f);
 ellipse(shoulder[0],shoulder[1],S*.29,S*.115,'#b4aacb');
}
function humanHalo(x,y,s,color){ctx.save();ctx.beginPath();ctx.ellipse(x,y,Math.max(7,s*.46),Math.max(3.6,s*.23),0,0,Math.PI*2);ctx.fillStyle=color+'33';ctx.fill();ctx.lineWidth=2.3;ctx.strokeStyle='#fff';ctx.stroke();ctx.lineWidth=1.5;ctx.strokeStyle=color;ctx.stroke();ctx.restore();}
function personDraw(a,isRobot=false){if(Math.round(a.f)!==Number(show))return;if(!isRobot&&!a.visible)return;if(!isRobot&&a.bed&&!a.moving){bedriddenGrandmaDraw(a);return;}if(!isRobot&&a.seat&&!a.moving){seatedPersonDraw(a);return;}if(!isRobot&&!a.moving&&a.room==='pool'){const p=project(a.x,a.y,.16,0),z=Math.max(S*a.height*1.3,20),wave=Math.sin(frame*2+a.x)*z*.09;humanHalo(p[0],p[1]+wave,z,a.color);ellipse(p[0],p[1]+wave,z*.43,z*.16,'#d0f0f0');ellipse(p[0],p[1]+wave-z*.08,z*.24,z*.12,a.color);ellipse(p[0]+z*.11,p[1]+wave-z*.22,z*.13,z*.15,'#d5aa89');ellipse(p[0]+z*.11,p[1]+wave-z*.29,z*.13,z*.07,pplHair(a.id));return;}let [x,y]=pointAt(a),s=isRobot?S*1.08:Math.max(S*(a.height??1)*1.35,(a.height??1)<.65?18:26),moving=a.moving,phase=a.phase||0,leg=moving?Math.sin(phase)*s*.11:0,bodyY=y-s*.49,headY=y-s*.92;ellipse(x,y,s*.30,s*.13,'#203b3d31');if(!isRobot)humanHalo(x,y,s,a.color);if(isRobot){ellipse(x,y,s*.53,s*.25,'#13c5b02b');ctx.strokeStyle='#0cae9d';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,y,s*.43,s*.20,0,0,Math.PI*2);ctx.stroke();}
function line(x1,y1,x2,y2,c,w){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.stroke();}
let main=isRobot?'#f3f7f6':a.color, edge=isRobot?'#234e58':shade(a.color,.62);line(x-s*.105,bodyY+s*.13,x-s*.12-leg,y-s*.06,edge,s*.135);line(x+s*.105,bodyY+s*.13,x+s*.12+leg,y-s*.06,edge,s*.135);line(x-s*.13-leg,y-s*.06,x-s*.19-leg,y,edge,s*.12);line(x+s*.13+leg,y-s*.06,x+s*.18+leg,y,edge,s*.12);ctx.fillStyle=main;ctx.beginPath();ctx.roundRect(x-s*.18,bodyY-s*.2,s*.36,s*.42,s*.09);ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=Math.max(.7,s*.028);ctx.stroke();let arm=moving?Math.sin(phase)*s*.12:isRobot?Math.sin(phase)*s*.055:0;line(x-s*.15,bodyY-s*.12,x-s*.26,bodyY+s*.18+arm,edge,s*.1);line(x+s*.15,bodyY-s*.12,x+s*.26,bodyY+s*.18-arm,edge,s*.1);if(isRobot){ctx.fillStyle='#f0f5f4';ctx.beginPath();ctx.roundRect(x-s*.17,headY-s*.06,s*.34,s*.29,s*.075);ctx.fill();ctx.strokeStyle='#214c57';ctx.stroke();ctx.fillStyle='#214c57';ctx.fillRect(x-s*.125,headY+s*.015,s*.25,s*.12);ellipse(x-s*.055,headY+s*.08,s*.028,s*.03,'#6cf5e6');ellipse(x+s*.055,headY+s*.08,s*.028,s*.03,'#6cf5e6');ellipse(x,bodyY-s*.02,s*.055,s*.055,'#10bcab');}else{ellipse(x,headY+s*.09,s*.20+1,s*.22+1,'#655347');ellipse(x,headY+s*.09,s*.20,s*.22,'#d5aa89');ellipse(x,headY+s*.009,s*.20,s*.11,pplHair(a.id));}
}
function pplHair(id){const p=personBy(id);return p&&year-p.born>68?'#d9dadd':id==='maya'||id==='newbaby'?'#ba8a68':'#675348';}
function pathDraw(){if(!robot.route.length)return;let path=[{x:robot.x,y:robot.y,f:robot.f},...robot.route];ctx.save();ctx.strokeStyle='#0c9f91';ctx.lineWidth=2;ctx.setLineDash([4,5]);ctx.beginPath();let started=false;for(let a of path){if(Math.round(a.f)!==Number(show)){started=false;continue;}let p=pointAt(a);if(!started){ctx.moveTo(...p);started=true;}else ctx.lineTo(...p);}ctx.stroke();ctx.setLineDash([]);ctx.restore();}
function activityDraw(){if(!robotPresent||robot.moving||!current||Math.round(robot.f)!==Number(show))return;let t=current, p=pointAt(robot),s=S;ctx.save();ctx.globalAlpha=.7+.3*Math.sin(frame*4);if(t.k==='meal'){for(let i=0;i<3;i++){let x=p[0]+s*.4+i*5,y=p[1]-s*.65-(frame*9+i*8)%15;ctx.beginPath();ctx.arc(x,y,2.5,0,Math.PI*2);ctx.fillStyle='#e3b85e';ctx.fill();}}else if(t.k==='care'||t.k==='alert'){textP(t.k==='alert'?'!':'+',p[0]+s*.45,p[1]-s*.64,{font:'800 16px Segoe UI',bg:'#f6e8fa',color:t.k==='alert'?'#bd4350':'#8c69b9'});}else if(t.monitor){textP('◉',p[0]+s*.4,p[1]-s*.75,{font:'800 16px Segoe UI',color:'#128c70',bg:'#dbf8e9'});}else if(t.room==='dock'){textP('ϟ',p[0]+s*.4,p[1]-s*.75,{font:'800 18px Segoe UI',color:'#128c70',bg:'#dbf8e9'});}else if(t.room==='garden'){const tip=[p[0]+s*.50,p[1]-s*.35];line(p[0]+s*.20,p[1]-s*.45,...tip,'#487d70',Math.max(1,s*.09));for(let i=0;i<5;i++){let v=(frame*2+i*.19)%1;ellipse(tip[0]+v*s*.43,tip[1]+v*s*.48,s*.035,s*.05,'#39a7da');}}else if(t.room==='pool'){line(p[0]+s*.18,p[1]-s*.48,p[0]+s*.83,p[1]+s*.25,'#506c77',Math.max(1,s*.055));ellipse(p[0]+s*.83,p[1]+s*.25,s*.19,s*.075,'#a4d8e7');}else if(t.room==='laundry'){textP('↻',p[0]+s*.4,p[1]-s*.65,{font:'700 17px Segoe UI',color:'#4d8ca5',bg:'#e3f0f3'});}ctx.restore();}

function line(x1,y1,x2,y2,c,w){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.stroke();}
function babyInCrib(a){const f=1,head=project(1.1,7.85,.69,f);humanHalo(head[0],head[1]+5,Math.max(20,S),a.color);ellipse(head[0],head[1],Math.max(3.8,S*.15),Math.max(4.2,S*.16),'#d5aa89');rect3(f,.84,8.0,.52,.75,a.color,.68,'#b59aaf');}
function truckDraw(kind){const start=kind==='collection'?300:kind==='delivery'?480:240;const t=year===2140?(kind==='collection'?(minute-300)/240:kind==='delivery'?(minute-1020)/180:(minute-780)/240):(kind==='delivery'?(minute-480)/240:(minute-240)/240);const pct=clamp(t,0,1);const x=14.1+Math.abs(pct-.5)*8.5,y=16.0;const col=kind==='collection'?'#748e87':kind==='delivery'?'#679b95':'#d6b17b';const shapes=[{x,y,z:.18,w:3.2,d:1.25,h:1.36,c:col},{x:x+3.2,y,z:.18,w:1.15,d:1.25,h:.98,c:'#f1f4ee'},{x:x+3.79,y:y+.12,z:.74,w:.48,d:1.01,h:.08,c:'#8bafb9'}];for(const q of shapes)cube(q,0);for(const xx of [x+.56,x+2.76,x+3.82])for(const yy of [y+.03,y+1.0])cube({x:xx,y:yy,z:0,w:.42,d:.26,h:.38,c:'#303c3e'},0);}
function memorialDraw(){if(!funeralYears.has(year)||minute<600||minute>=1170||show!=='0')return;for(let i=0;i<6;i++){let x=13.1+i*.42,y=8.15;cube({x,y,z:.48,w:.24,d:.23,h:.25,c:i%2?'#e5dedf':'#d8b3c4'},0);}}
function moversDraw(){const s=stageAt(year,minute);if(show!=='0'||!['move','settle','collect'].includes(s))return;const t=s==='collect'?'collection':s==='settle'?'delivery':'moving';truckDraw(t);
if(s==='move'){for(let j=0;j<4;j++){const v=(frame*.4+j*.25)%1;const x=19.05-v*4.7,y=10.5+v*2.7;cube({x,y,z:.06,w:.62,d:.62,h:.56,c:'#c6a477'},0);}}
}
function drawHouse(){calculate();ctx.clearRect(0,0,W,H);const night=minute<360||minute>=1170;const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,night?'#d9e7e9':'#e7f0ed');g.addColorStop(1,night?'#b8cfd3':'#cfdfdb');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.strokeStyle='#496c7210';ctx.lineWidth=.65;for(let x=0;x<W;x+=22){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}for(let y=0;y<H;y+=22){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}floorDraw(+show);moversDraw();memorialDraw();if(robotPresent)pathDraw();[...actors].sort((a,b)=>a.y-b.y).forEach(a=>{if(a.visible&&a.crib&&!a.moving&&show==='1')babyInCrib(a);else personDraw(a)});if(robotPresent){personDraw(robot,true);activityDraw();}}

