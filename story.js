'use strict';
const START=2030,END=2140;
const events=[
[2030,'Home','The empty house','A young California family finds a new home. Moving trucks arrive, furniture is assembled, and their first household android is delivered.'],
[2031,'Family','First steps','Maya takes her first steps between her mother and the sofa; her grandmother watches from the upstairs bedroom.'],
[2032,'Home','A tree in the garden','Daniel plants a young tree beside the backyard path. He imagines the children playing beneath its shade.'],
[2033,'Vacation','The first road trip','The family drives to the Grand Canyon together. They return with photographs, dusty shoes and new memories.'],
[2034,'Vacation','A week in Hawaii','Seven days of beaches, swimming and sunsets. The house is quiet while the family is away.'],
[2035,'School','Maya starts school','The nursery is converted to a schoolgirl’s room. Her brothers help her practice reading.'],
[2036,'Education','A first departure','Ethan leaves for engineering college in another state. His childhood bed is kept ready for holiday visits.'],
[2037,'Family','Summer by the pool','Ethan returns from university with stories about his first robotics projects. The family hosts a backyard barbecue.'],
[2038,'Education','A second departure','Noah enters an aerospace military academy. Maya and her parents watch him pack and drive away.'],
[2039,'Vacation','Christmas in the mountains','The brothers come home for the holidays and the family takes a winter trip together.'],
[2040,'Career','A robotics engineer','Ethan completes his engineering degree and begins developing autonomous construction systems.'],
[2041,'Family','An anniversary dinner','Daniel and Grace celebrate their wedding anniversary at the dining table with their children.'],
[2042,'Career','A space officer','Noah graduates from the academy and begins his service in space transport safety and rescue.'],
[2043,'Career','The lunar assignment','Ethan accepts a position developing robots for an emerging lunar habitat.'],
[2044,'Family','Grandmother’s 104th birthday','The family gathers around Evelyn and records her stories about her childhood.'],
[2045,'Loss','Remembering Evelyn','Evelyn dies peacefully at 105. Both sons return for her funeral. Her family gathers in the receiving room. The original android is retired after fifteen years.'],
[2046,'Home','The guest room','The family keeps Evelyn’s photographs and converts her room into a guest bedroom.'],
[2048,'Education','Maya leaves for university','At eighteen, Maya moves to another state to study education. Her parents experience an empty nest.'],
[2050,'Family','A wedding off-world','Ethan marries his partner Lila. They plan a life around the developing lunar settlement.'],
[2052,'Migration','A family on the Moon','Ethan establishes a lunar household with Lila. Maya graduates and starts teaching in a city.'],
[2053,'Family','The first lunar grandchild','Ethan and Lila welcome their son Ari. Daniel and Grace receive an early recording from the Moon.'],
[2054,'Career','Noah’s Mars assignment','Noah is stationed on Mars, where he supports emergency response and transport safety.'],
[2055,'Family','A long-distance wedding','Noah marries his partner Sofia. The family joins their celebration remotely from the living room.'],
[2056,'Vacation','A quiet retirement trip','Daniel and Grace travel together. They return home to an immaculate house.'],
[2057,'Family','A Martian granddaughter','Noah and Sofia welcome their daughter Leena on Mars. Family photographs now span three worlds.'],
[2058,'Love','A life in the city','Maya is established in her teaching career and shares a city apartment with her partner.'],
[2059,'Love','A difficult goodbye','Maya’s relationship ends. She begins thinking about returning to her childhood home.'],
[2060,'Home','Maya returns home','At thirty, Maya moves back to live with her parents, finds a nearby teaching job and purchases the household’s third android.'],
[2061,'Family','Learning to live together again','Maya and her parents settle into a new rhythm of cooking, gardening, work and evening conversation.'],
[2062,'Family','Visitors from the Moon','Ethan brings his family to Earth. Ari sees the ocean and rain for the first time.'],
[2063,'Love','A new friendship','Maya meets Julian, a local civil engineer. Their friendship grows slowly.'],
[2064,'Family','The Martian visit','Noah and Sofia arrive with Leena. The cousins spend summer days by the pool.'],
[2065,'Love','A garden wedding','Maya and Julian marry in the backyard under Daniel’s growing tree. The new couple decides to live in the family house.'],
[2067,'Family','The nursery comes alive again','Maya and Julian welcome their daughter, Nova. The parents become grandparents on Earth.'],
[2068,'Home','An interplanetary connection','The receiving room gains a communications terminal. Relatives on the Moon and Mars join the family dinner remotely.'],
[2070,'Family','Nova’s third birthday','Maya watches her own little girl run through the same rooms where she grew up.'],
[2072,'School','Nova’s first school day','Nova starts school and discovers a fascination with stars, inspired by her uncles.'],
[2075,'Home','A new android','A fourth unit arrives to help with childcare, housework and the aging original parents.'],
[2076,'Family','A reunion across three worlds','Both brothers visit with their families. Children and grandparents gather in the garden.'],
[2078,'Home','An accessible home','The house receives updated medical monitoring and accessible fittings as Daniel and Grace enter their late eighties.'],
[2080,'Education','A telescope in the workshop','Nova uses the workshop to study astronomy with her grandfather. She dreams of going much farther than her uncles.'],
[2082,'Family','A rare reunion','The extended family visits Earth. The garden tree now shelters several generations.'],
[2085,'Education','Nova leaves for the academy','At eighteen, Nova enters the Interstellar Exploration Service academy. Her parents keep her childhood room ready for visits.'],
[2089,'Career','An exploration officer','Nova graduates as a spacecraft systems officer. Maya proudly saves the ceremony recording.'],
[2090,'Migration','The final departure','Nova comes home for one last visit before accepting a deep-space assignment. She promises to stay in touch, but never returns to this house. A fifth android arrives.'],
[2092,'Career','Beyond Mars','Nova sends her family a message from a research vessel beyond Mars.'],
[2094,'Family','A century of life','Daniel and Grace share photographs and reminisce about the children’s first years in the house.'],
[2095,'Loss','Farewell to Daniel','Daniel dies at 105. Maya and Julian host a funeral at home; family from the Moon and Mars joins as travel permits. Nova sends a recorded tribute.'],
[2097,'Loss','Farewell to Grace','Grace dies at 105. The house becomes much quieter. Maya keeps her parents’ photographs in the receiving room.'],
[2100,'Career','Toward Saturn','Nova’s vessel begins a distant assignment. Family communications arrive with ever longer delays.'],
[2102,'Home','A quieter household','Maya and Julian maintain the garden and the old furniture. The brothers’ families remain off-world.'],
[2105,'Home','A sixth android','A new household unit is installed. Maya and Julian are retired and increasingly depend on its practical help.'],
[2108,'Migration','The interstellar mission','Nova joins an expedition beyond the solar system. Her mother saves her final live Earth-orbit recording.'],
[2110,'Society','A changing neighborhood','Many neighbors have migrated to settlements outside Earth. Automated delivery and property services become commonplace.'],
[2115,'Family','Old holiday traditions','Maya and Julian decorate the house for the holidays. Their relatives join through delayed messages instead of in-person visits.'],
[2120,'Home','The seventh android','An upgraded android arrives and helps Maya and Julian with the routines of old age.'],
[2123,'Loss','Remembering Ethan','Ethan dies at 105 on the Moon. His descendants send a memorial recording and photographs of their lunar home.'],
[2125,'Loss','Remembering Noah','Noah dies at 105 on Mars. The last of Maya’s brothers is gone. A message from Nova reaches Earth from a faraway stellar expedition.'],
[2128,'Loss','Julian’s farewell','Julian passes away at 98. Maya is now the only human resident in the place she has called home since infancy.'],
[2130,'Home','The last household android','At 100, Maya replaces the seventh unit early with a new care android. It will be the last unit belonging to the original family.'],
[2132,'Family','The old photographs','Maya spends an afternoon reviewing her childhood vacations, her brothers’ weddings and her daughter’s first days on Earth.'],
[2134,'Family','One hundred and four years','Maya watches the garden through the windows. The android reads an old message from Nova; no family member is close enough to visit.'],
[2135,'Loss','The final resident','Maya dies at 105. Nova remains far beyond Earth and cannot return. The last original resident is gone; a small funeral is held and the android continues its maintenance assignment.'],
[2136,'Home','A house without residents','The android still cleans, checks the mail, waters the garden and maintains the pool. The dining table remains empty.'],
[2137,'Society','An automated neighborhood','There are fewer people on the street. The garden stays green because the android has never stopped caring for it.'],
[2138,'Home','A property in trust','The distant descendants authorize an estate review. Personal memories are protected in a private family archive. The old android remains on duty.'],
[2139,'Home','A home ready for someone new','The estate places the house on the market. Prospective buyers discover a fully maintained property with a mature tree.'],
[2140,'Home','A new beginning','A recycling truck collects the original family’s last android. Another moving truck arrives with a new family, two children, a baby, an elderly relative and their own new android. The house comes alive again.']
].map(([year,category,title,description])=>({year,category,title,description}));
const people=[
{id:'grandma',name:'Evelyn',role:'Grandmother',born:1940,death:2045,color:'#9886b3',generation:0,home:'Earth',birthPlace:'Earth'},
{id:'dad',name:'Daniel',role:'Father',born:1990,death:2095,color:'#5078af',generation:1,home:'Earth'},
{id:'mom',name:'Grace',role:'Mother',born:1992,death:2097,color:'#c77994',generation:1,home:'Earth'},
{id:'son1',name:'Ethan',role:'Eldest son · Robotics engineer',born:2018,death:2123,color:'#b88a3e',generation:2,home:'Moon',move:2052},
{id:'son2',name:'Noah',role:'Younger son · Space officer',born:2020,death:2125,color:'#769fc3',generation:2,home:'Mars',move:2054},
{id:'maya',name:'Maya',role:'Daughter · Teacher',born:2030,death:2135,color:'#db91b2',generation:2,home:'Earth'},
{id:'lila',name:'Lila',role:'Ethan’s spouse',born:2020,death:2124,reveal:2050,color:'#af9c73',generation:2,home:'Moon',move:2052},
{id:'sofia',name:'Sofia',role:'Noah’s spouse',born:2022,death:2126,reveal:2055,color:'#a56c93',generation:2,home:'Mars',move:2054},
{id:'julian',name:'Julian',role:'Maya’s husband · Engineer',born:2030,death:2128,reveal:2063,color:'#739a84',generation:2,home:'Earth'},
{id:'ari',name:'Ari',role:'Ethan & Lila’s son',born:2053,color:'#82a0ab',generation:3,home:'Moon',move:2053},
{id:'leena',name:'Leena',role:'Noah & Sofia’s daughter',born:2057,color:'#cf9e75',generation:3,home:'Mars',move:2057},
{id:'nova',name:'Nova',role:'Maya & Julian’s daughter · Explorer',born:2067,color:'#a18cbf',generation:3,home:'Deep space',move:2090},
{id:'newdad',name:'Adrian',role:'Father',born:2100,reveal:2140,color:'#547fa2',generation:4,home:'Earth'},
{id:'newmom',name:'Elise',role:'Mother',born:2102,reveal:2140,color:'#bd7c97',generation:4,home:'Earth'},
{id:'newson1',name:'Leo',role:'Older child',born:2128,reveal:2140,color:'#b18c4d',generation:4,home:'Earth'},
{id:'newson2',name:'Owen',role:'Younger child',born:2130,reveal:2140,color:'#6bafa9',generation:4,home:'Earth'},
{id:'newbaby',name:'Iris',role:'Baby',born:2140,reveal:2140,color:'#d993ad',generation:4,home:'Earth'},
{id:'newelder',name:'Rose',role:'Grandmother',born:2050,reveal:2140,color:'#9b8cb8',generation:4,home:'Earth'}
];
const units=[
{number:1,start:2030,end:2045,job:'Grandmother care, childcare and housekeeping'},
{number:2,start:2045,end:2060,job:'Empty-nest household assistance'},
{number:3,start:2060,end:2075,job:'Returning daughter, aging parents and nursery'},
{number:4,start:2075,end:2090,job:'Three generations under one roof'},
{number:5,start:2090,end:2105,job:'Elderly parents and a quieter household'},
{number:6,start:2105,end:2120,job:'Retirement assistance'},
{number:7,start:2120,end:2130,job:'Advanced elderly care · replaced early'},
{number:8,start:2130,end:2140,job:'Maya’s final years and estate maintenance'},
{number:9,start:2140,end:2155,job:'New family · a new ownership cycle'}
];
const personBy=id=>people.find(p=>p.id===id);
const known=(p,y)=>y>=Math.max(p.born,p.reveal||p.born);
const alive=(p,y)=>known(p,y)&&(!p.death||y<p.death);
const eventAt=y=>events.find(e=>e.year===y);
const vacationYears=new Set([2033,2034,2039,2056]);
const reunionYears=new Set([2037,2039,2041,2044,2045,2062,2064,2065,2076,2082,2090,2095,2097]);
const funeralYears=new Set([2045,2095,2097,2135]);
const stageAt=(y,m)=>y===2030?(m<240?'empty':m<480?'move':m<720?'settle':'occupied'):y===2140?(m<300?'estate':m<540?'collect':m<780?'empty':m<1020?'move':m<1200?'settle':'occupied'):'ordinary';
function residentsAt(y,m){const s=stageAt(y,m);if(y===2030&&['empty','move'].includes(s))return [];if(y===2140){return ['settle','occupied'].includes(s)?people.filter(p=>p.generation===4):[];}
let ids=['dad','mom','grandma'];if(y<2036)ids.push('son1');if(y<2038)ids.push('son2');if(y<2048||y>=2060)ids.push('maya');if(y>=2065)ids.push('julian');if(y>=2067&&y<2085)ids.push('nova');return ids.map(personBy).filter(p=>alive(p,y));}
function visitorsAt(y,m){if(!reunionYears.has(y)||m<600||m>=1260)return [];let ids=[];if(y<2052||[2062,2065,2076,2082,2095,2097].includes(y))ids.push('son1');if(y<2054||[2064,2065,2076,2082,2095,2097].includes(y))ids.push('son2');if([2062,2065,2076,2082].includes(y))ids.push('lila','ari');if([2064,2065,2076,2082].includes(y))ids.push('sofia','leena');if(y===2090)ids.push('nova');const homes=new Set(residentsAt(y,m).map(p=>p.id));return ids.map(personBy).filter(p=>alive(p,y)&&!homes.has(p.id));}
function unitAt(y,m){const s=stageAt(y,m);if(y===2030&&s!=='occupied')return null;if(y===2140){if(s==='estate'||s==='collect'&&m<420)return units[7];return s==='occupied'?units[8]:null;}return units.find(u=>y>=u.start&&y<u.end)||null;}
function placeOf(p,y,m){if(p.death&&y>=p.death)return 'Deceased · '+p.death;if(residentsAt(y,m).some(x=>x.id===p.id))return 'Family home · Earth';if(p.id==='son1'&&y>=2036&&y<2040||p.id==='son2'&&y>=2038&&y<2042||p.id==='maya'&&y>=2048&&y<2052)return 'University / academy · Earth';if(p.id==='nova'&&y>=2085&&y<2090)return 'Exploration academy';if(p.id==='maya'&&y>=2052&&y<2060)return 'City apartment · Earth';if(y>=(p.move||9999))return p.home;return 'Earth';}
function eraAt(y){return y<2045?'The growing family':y<2060?'The empty nest':y<2075?'Homecoming & new life':y<2090?'Three generations':y<2105?'A changing family':y<2135?'The quiet years':y<2140?'The empty home':'A new beginning';}
function ordinaryAt(y){if(y<2036)return {title:'Childhood at home',description:'School days, homework, shared meals and a busy household. Evelyn receives daily care.'};if(y<2048)return {title:'Growing independence',description:'The children pursue their education while the family continues its familiar routines.'};if(y<2060)return {title:'Life after the children leave',description:'Daniel and Grace enjoy quieter days, stay in touch with their children and preserve family traditions.'};if(y<2067)return {title:'A home shared again',description:'Maya teaches locally, reconnects with her parents and rebuilds her life.'};if(y<2085)return {title:'Life with Nova',description:'The house is lively again, with school routines, garden time and the original parents enjoying their grandchildren.'};if(y<2097)return {title:'The aging parents',description:'Maya and Julian care for the aging original parents while the next generation explores distant worlds.'};if(y<2128)return {title:'Retirement at home',description:'Maya and Julian enjoy quiet meals, old memories and the garden as their family moves farther away.'};if(y<2135)return {title:'Maya’s quiet days',description:'Maya lives alone, receiving android assistance and occasionally listening to delayed messages from her daughter.'};return {title:'The quiet house',description:'No human residents remain. The android maintains the estate while the family is far away.'};}
