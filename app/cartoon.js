// Cartoon people and places. One man and one woman play every part.
// scene(place, cast, talker) returns an SVG string.
const CAST={
 kamala:{n:'Kamala 卡玛拉',g:'f'},helen:{n:'Helen 海伦',g:'f'},wenli:{n:'Wenli 文丽',g:'f'},meijing:{n:'Meijing 美京',g:'f'},missma:{n:'Miss Ma 马小姐',g:'f',o:'blazer'},waiter:{n:'Waitress',g:'f',o:'apron'},
 xiaoming:{n:'Xiaoming 小明',g:'m'},owen:{n:'Owen 欧文',g:'m'},wang:{n:'Teacher Wang 王老师',g:'m',o:'teacher'},mawen:{n:'Ma Wen 马文',g:'m',o:'blazer'},mark:{n:'Mark 马克',g:'m'},mrgao:{n:'Mr. Gao 高先生',g:'m',o:'blazer'},driver:{n:'Driver 师傅',g:'m',o:'driver'},seller:{n:'Shop assistant',g:'m',o:'apron'}
};
const DEFS=`<defs><linearGradient id="skF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbdcc0"/><stop offset="1" stop-color="#efbd97"/></linearGradient><linearGradient id="skM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3cba6"/><stop offset="1" stop-color="#dfa67b"/></linearGradient><linearGradient id="hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b3237"/><stop offset=".5" stop-color="#1d181c"/><stop offset="1" stop-color="#120f12"/></linearGradient></defs>`;
const mouths=(x,y,f)=>{const lip=f?'#c94f55':'#a8574a',d='#6d1a20';return `<g class="mouth" transform="translate(${x} ${y})">
 <g class="v0"><path d="M-8-1Q0 6 9-2" stroke="${lip}" stroke-width="${f?3:2.6}" fill="none" stroke-linecap="round"/></g>
 <g class="v1"><path d="M-7-1Q0-3 8-1 5 5 0 5T-7-1Z" fill="${d}" stroke="${lip}" stroke-width="2" stroke-linejoin="round"/><path d="M-5-.5Q0-2 6-.5L5 1H-4Z" fill="#fff"/></g>
 <g class="v2"><path d="M-8-2Q0-5 9-2 7 9 0 9T-8-2Z" fill="${d}" stroke="${lip}" stroke-width="2" stroke-linejoin="round"/><path d="M-6-1.500Q0-4 7-1.500L6 1H-5Z" fill="#fff"/><path d="M-4 7Q0 3 5 7 0 9-4 7Z" fill="#e2777a"/></g>
 <g class="v3"><path d="M-7-4Q0-7 8-4 9 12 0 12T-7-4Z" fill="${d}" stroke="${lip}" stroke-width="2" stroke-linejoin="round"/><path d="M-5-3.500Q0-6 6-3.500L6-1H-5Z" fill="#fff"/><path d="M-5 9Q0 4 6 9 0 12-5 9Z" fill="#e2777a"/></g></g>`};
const eye=(x,y,f,s=1)=>`<g transform="translate(${x} ${y}) scale(${s} 1)"><g class="eyes"><path d="M-6.800 1.500Q-1.500-7 7-.5 2 6-6.800 1.500Z" fill="#fff"/><circle cx=".6" cy="-.4" r="3.700" fill="#3a2318"/><circle cx=".6" cy="-.4" r="1.700" fill="#120b08"/><circle cx="1.900" cy="-1.700" r="1.050" fill="#fff"/><path d="M-7.200 1.600Q-1.800-7.400 ${f?'8.600-1.800':'7.300-.6'}" stroke="#1d181c" stroke-width="${f?2.4:2}" fill="none" stroke-linecap="round"/></g></g>`;
const CLOTHES={
 f:{'':['#f0705f','#d95547','#fff'],apron:['#33323b','#24232b','#fff'],blazer:['#3f4f78','#2f3c5f','#fff']},
 m:{'':['#2f6db5','#245891','#fff'],apron:['#2d7d6f','#215f55','#fff'],blazer:['#39435a','#2a3244','#fff'],teacher:['#7a6a58','#5f5143','#eaf1f7'],driver:['#4d7f9f','#3a647f','#eaf1f7']}
};
function person(id,x,flip,on){
 const c=CAST[id],f=c.g=='f',o=c.o||'',[A,B,S]=CLOTHES[c.g][o]||CLOTHES[c.g][''],sk=f?'url(#skF)':'url(#skM)',sh=f?'#e0a57d':'#c98a61',w=f?47:56,suit=o=='blazer'||o=='teacher';
 const arm=(cls,X)=>`<g class="${cls}" transform="translate(${X} 34)"><path d="M0 0Q10 24 5 50" stroke="${B}" stroke-width="${f?17:21}" stroke-linecap="round" fill="none"/><g class="fore" transform="translate(5 50)"><g class="lift"><path d="M0 0 20-24" stroke="${A}" stroke-width="${f?15:18}" stroke-linecap="round"/><path d="M20-24 25-30" stroke="${sh}" stroke-width="10" stroke-linecap="round"/><path d="M21-31Q21-42 27-45L30-52Q33-54 34-50L33-45 38-50Q41-51 41-47L37-41 41-42Q44-41 42-38L34-29Q28-24 22-27Z" fill="${sk}" stroke="${sh}" stroke-width=".8"/></g></g></g>`;
 return `<g class="p m0${on?' talk':''}" data-who="${id}" transform="translate(${x} ${CAST[id].o=='driver'?142:134})"><g transform="scale(${flip?-1.06:1.06} 1.06)"><g class="body">
 ${f?`<g class="headg"><path d="M-33-51C-40-101 34-116 35-66 36-40 42-16 36 6 20 16-24 16-38 6-42-16-34-36-33-62Z" fill="url(#hr)"/></g>`:''}
 <path d="M-${w} 104C-${w+2} 40-${w-6} 26-20 17L-10 11H12L22 17C${w-6} 26 ${w+2} 40 ${w} 104Z" fill="${A}"/>
 <path d="M-${w} 104C-${w+2} 40-${w-6} 26-24 19-38 40-36 70-34 104Z" fill="${B}" opacity=".55"/>
 <path d="M-14 13 1 ${suit?52:32} 16 13 10 8H-8Z" fill="${S}"/>
 ${suit?`<path d="M-15 12-24 30-12 34-16 42 1 66 18 42 14 34 26 30 17 12 1 52Z" fill="${B}"/>`:o==''?(f?`<path d="M-14 13-8 104M16 13 10 104" stroke="${B}" stroke-width="3" fill="none"/><path d="M-13 14Q1 40 15 14L10 104H-8Z" fill="#fff"/><circle cx="14" cy="52" r="2.200" fill="#fff"/><circle cx="13" cy="72" r="2.200" fill="#fff"/>`:`<path d="M-12 14Q1 34 14 14L10 104H-9Z" fill="#fff"/><path d="M-15 11-22 28-9 38M17 11 24 28 11 38" fill="${A}" stroke="${B}" stroke-width="2.500" stroke-linejoin="round"/>`):`<path d="M-15 11-20 26-4 30 1 22 6 30 22 26 17 11 1 22Z" fill="${S}" stroke="#c9ced6" stroke-width="1"/>`}
 ${o=='teacher'||(o=='blazer'&&!f)?`<path d="M1 22 6 28 4 32 8 58 1 66-6 58-2 32-4 28Z" fill="${o=='teacher'?'#3f6f9f':'#c8392b'}"/>`:''}
 ${o=='apron'?`<path d="M-22 44H24L28 104H-26Z" fill="#fff"/><path d="M-22 44-17 18M24 44 19 18" stroke="#fff" stroke-width="5"/><path d="M-10 66H12V82H-10Z" fill="none" stroke="#c8392b" stroke-width="2"/>`:''}
 <path d="M-9-28H11V10Q1 22-9 10Z" fill="${sk}"/><path d="M-9-20Q4-6 11-18V-8Q2 4-9-6Z" fill="#7a3b1e" opacity=".28"/>
 <g transform="translate(0 11)"><g class="headg"><ellipse cx="-28" cy="-56" rx="6" ry="9" fill="${sk}"/><path d="M-30-56Q-26-60-26-54" stroke="${sh}" stroke-width="1.500" fill="none"/>
 <path d="${f?'M-29-66C-31-104 32-104 31-66 31-48 25-34 13-25Q3-18-7-25C-21-35-28-48-29-66Z':'M-29-68C-31-106 33-106 32-68 32-50 29-34 17-24Q4-15-9-23C-23-33-28-50-29-68Z'}" fill="${sk}"/>
 <ellipse cx="-13" cy="-44" rx="7" ry="4.500" fill="#f0705f" opacity="${f?.3:.16}"/><ellipse cx="22" cy="-44" rx="6" ry="4.500" fill="#f0705f" opacity="${f?.3:.16}"/>
 ${eye(-8,-60,f)}${eye(17,-60,f,.92)}
 <path d="${f?'M-16-71Q-9-76-1-72M11-72Q18-76 25-71':'M-17-71Q-9-77-1-72M10-72Q18-77 26-71'}" stroke="#2a2226" stroke-width="${f?2.2:3.4}" fill="none" stroke-linecap="round"/>
 <path d="M7-57Q11-48 7-46 4-45 3-46.500" stroke="${sh}" stroke-width="1.800" fill="none" stroke-linecap="round"/>
 ${mouths(6,f?-35:-34,f)}
 ${f?`<path d="M-31-52C-42-112 20-118 32-84 36-74 34-62 33-56 31-72 22-82 8-88-2-76-20-72-27-66-29-60-30-56-31-52Z" fill="url(#hr)"/><path d="M-22-86Q-6-102 14-97" stroke="#7a6a72" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".6"/><path d="M-31-56Q-36-20-30 0" stroke="url(#hr)" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="-26" cy="-45" r="2.300" fill="#ffc93c"/>`
 :`<path d="M-31-56C-38-86-32-104-14-107 0-116 34-110 36-84 37-74 35-64 33-58 31-68 29-74 24-80 10-76-6-78-16-84-20-76-27-72-28-58Z" fill="url(#hr)"/><path d="M-20-95Q-2-106 20-100M-14-89Q2-96 24-92" stroke="#6b5d64" stroke-width="2.200" fill="none" stroke-linecap="round" opacity=".6"/>`}
 ${o=='teacher'?`<g fill="#fff" fill-opacity=".18" stroke="#2a2226" stroke-width="2.200"><rect x="-18" y="-68" width="20" height="16" rx="6"/><rect x="8" y="-68" width="19" height="16" rx="6"/><path d="M2-62H8M-18-62-28-60" fill="none"/></g>`:''}
 ${o=='driver'?`<path d="M-33-80C-34-116 36-118 36-82Z" fill="#23405c"/><path d="M-33-84H36V-77H-33Z" fill="#182c40"/><path d="M4-78H38Q50-74 50-68 30-74 4-74Z" fill="#122233"/><circle cx="6" cy="-96" r="5" fill="#ffc93c"/>`:''}
 </g></g>${arm('arm',f?36:43)}</g></g></g>`}
const W=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${r?` rx="${r}"`:''}/>`;
const T=(x,y,s,t,f='#fff')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${f}" font-family="Noto Sans SC,Noto Sans CJK SC,PingFang SC,Microsoft YaHei,sans-serif">${t}</text>`;
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${W(-4,-10,8,34,'#7b5236')}<circle cy="-34" r="28" fill="#4ba46a"/><circle cx="-18" cy="-20" r="18" fill="#3d915b"/><circle cx="18" cy="-18" r="19" fill="#57b377"/></g>`;
const shop=(x,w,y,c,t)=>W(x,y,w,170-y,'#fff4e3')+W(x,y,w,26,c)+T(x+w/2,y+19,16,t)+W(x+8,y+36,w/2-14,40,'#bfe4f2')+W(x+w/2+4,y+36,w/2-12,170-y-36,'#8c5a3a');
const PLACES={
 classroom:()=>W(0,0,400,240,'#ffe6bf')+W(70,22,260,104,'#7b5236',4)+W(77,29,246,90,'#1f5b4c',3)+T(200,84,34,'汉语课')+W(0,188,400,52,'#d99a5e')+W(10,40,36,60,'#a9dcf0',3)+W(354,40,36,60,'#a9dcf0',3),
 campus:()=>W(0,0,400,240,'#a9dcf0')+`<circle cx="350" cy="38" r="20" fill="#ffc93c"/>`+W(90,46,220,122,'#e98a5b')+W(90,46,220,12,'#b3532d')+[0,1,2,3,4].map(i=>W(104+i*41,70,26,24,'#ffe6bf',2)+W(104+i*41,106,26,24,'#ffe6bf',2)).join('')+W(158,56,84,24,'#d8361f')+T(200,74,16,'教学楼')+W(0,166,400,74,'#8ccf86')+`<path d="M170 166H230L290 240H110Z" fill="#efe3cd"/>`+tree(44,160,1.1)+tree(358,160,1.1),
 office:()=>W(0,0,400,240,'#dfeaf2')+[0,1,2].map(i=>W(24+i*126,22,100,92,'#a9dcf0')+W(38+i*126,62,26,52,'#7fb3cc')+W(70+i*126,46,24,68,'#6aa1bd')+W(96+i*126,74,20,40,'#7fb3cc')).join('')+W(0,180,400,60,'#8893a5')+W(130,166,140,12,'#7b5236')+W(140,178,8,30,'#5c3a24')+W(252,178,8,30,'#5c3a24')+W(180,138,46,28,'#33363f',3),
 library:()=>W(0,0,400,240,'#f4dfc0')+[14,72].map(y=>W(10,y,380,52,'#8c5a3a')+Array.from({length:28},(_,i)=>W(16+i*13.3,y+6+(i*7%5)*2,10,40-(i*7%5)*2,['#d8361f','#2f6fe0','#ffc93c','#0b8f88','#f3f1ee'][i*3%5])).join('')).join('')+W(150,128,100,26,'#d8361f',4)+T(200,147,17,'图书馆')+W(0,190,400,50,'#c98d56'),
 street:()=>W(0,0,400,240,'#a9dcf0')+shop(0,96,50,'#d8361f','四川饭店')+shop(102,96,34,'#b01e2e','中国银行')+shop(204,92,54,'#1a8f4e','超市')+shop(302,98,40,'#2f6fe0','书店')+W(0,170,400,14,'#d9d6cf')+W(0,184,400,56,'#5d6370')+[0,1,2,3].map(i=>W(20+i*105,208,56,6,'#fff')).join(''),
 restaurant:()=>W(0,0,400,240,'#c8402c')+W(0,0,400,30,'#8f2415')+[60,200,340].map(x=>`<path d="M${x} 30V44" stroke="#ffc93c" stroke-width="3"/><ellipse cx="${x}" cy="60" rx="21" ry="17" fill="#ff5a3c"/><rect x="${x-9}" y="41" width="18" height="5" fill="#ffc93c"/><rect x="${x-9}" y="74" width="18" height="5" fill="#ffc93c"/>`).join('')+W(110,88,180,40,'#fff4e3',4)+T(200,115,22,'牛肉  青菜  米饭','#8f2415')+W(0,196,400,44,'#7b3a20'),
 teashop:()=>W(0,0,400,240,'#ffdcc2')+W(30,14,340,40,'#0b8f88',6)+T(200,43,26,'奶 茶')+[0,1,2].map(i=>W(46+i*110,66,88,52,'#fff',4)+`<g transform="translate(${70+i*110} 74)"><path d="M0 6H22L19 36H3Z" fill="${['#c98d56','#7b4a2b','#ffc93c'][i]}"/><path d="M12 6 16-4" stroke="#d8361f" stroke-width="3"/></g>`+T(112+i*110,100,17,['奶茶','咖啡','茶'][i],'#1c1b20')).join('')+W(0,190,400,50,'#e0a878'),
 home:()=>W(0,0,400,240,'#ffe9c9')+W(36,26,86,78,'#a9dcf0',4)+W(77,26,4,78,'#fff')+W(36,62,86,4,'#fff')+`<g>${W(168,24,104,76,'#8c5a3a',3)}${W(175,31,90,62,'#cdebf7')}<circle cx="198" cy="60" r="9" fill="#f3c9a5"/><circle cx="222" cy="58" r="9" fill="#e2a982"/><circle cx="244" cy="66" r="7" fill="#f7d3b5"/>${W(188,70,22,23,'#d8361f',6)}${W(212,68,22,25,'#2f6fe0',6)}${W(237,74,16,19,'#ffc93c',6)}</g>`+W(324,40,40,108,'#c98d56')+W(330,48,28,20,'#d8361f')+W(330,74,28,20,'#0b8f88')+W(330,100,28,20,'#ffc93c')+W(60,134,280,66,'#0b8f88',18)+W(0,196,400,44,'#d99a5e'),
 birthday:()=>W(0,0,400,240,'#ffd4dd')+`<path d="M0 14Q100 50 200 18T400 14" fill="none" stroke="#7a5bd0" stroke-width="3"/>`+['生','日','快','乐'].map((t,i)=>`<circle cx="${98+i*68}" cy="${[46,36,34,38][i]}" r="24" fill="${['#d8361f','#0b8f88','#ff9d2e','#7a5bd0'][i]}"/>`+T(98+i*68,[54,44,42,46][i],24,t)).join('')+W(0,196,400,44,'#e29aa8'),
 cinema:()=>W(0,0,400,240,'#31264f')+W(80,22,240,100,'#fff',4)+T(200,82,34,'电影院','#31264f')+W(20,14,40,150,'#b01e2e')+W(340,14,40,150,'#b01e2e')+W(0,188,400,52,'#b01e2e')+[0,1,2,3,4,5,6].map(i=>W(6+i*57,178,46,30,'#7f1420',9)).join(''),
 taxi:()=>W(0,0,400,240,'#a9dcf0')+`<g class="car">${[0,1,2,3,4,5,6,7].map(i=>W(i*60,60+(i%3)*18,46,140,['#e98a5b','#7fb3cc','#ffc93c'][i%3])+W(i*60+10,78+(i%3)*18,10,12,'#fff')+W(i*60+26,78+(i%3)*18,10,12,'#fff')).join('')}</g>`+W(0,196,400,44,'#5d6370')
};
const FRONT={
 taxi:()=>`<path d="M0 34C60 20 340 20 400 34V18H0Z" fill="#ffc93c"/><rect x="160" y="0" width="80" height="24" rx="6" fill="#d8361f"/>${T(200,18,17,'出租车')}<rect x="194" y="26" width="12" height="150" fill="#e0a800"/><path d="M0 168H400V240H0Z" fill="#ffc93c"/><path d="M0 178H400" stroke="#1c1b20" stroke-width="6" stroke-dasharray="14 10"/><rect x="60" y="196" width="34" height="8" rx="4" fill="#a87c00"/><rect x="290" y="196" width="34" height="8" rx="4" fill="#a87c00"/>`,
 restaurant:()=>W(120,196,160,12,'#7b3a20',4)+`<ellipse cx="170" cy="192" rx="26" ry="8" fill="#fff"/><ellipse cx="170" cy="188" rx="18" ry="6" fill="#9b4a26"/><ellipse cx="228" cy="192" rx="26" ry="8" fill="#fff"/><ellipse cx="228" cy="187" rx="18" ry="6" fill="#4ba46a"/>`,
 teashop:()=>W(0,206,400,34,'#0b8f88')+`<path d="M186 176H214L210 206H190Z" fill="#c98d56"/><path d="M200 176 206 162" stroke="#d8361f" stroke-width="4"/>`,
 birthday:()=>W(156,184,88,32,'#fff',5)+W(156,184,88,10,'#f06a8b',5)+[176,200,224].map(x=>W(x-2,168,4,16,'#0b8f88')+`<circle cx="${x}" cy="164" r="4" fill="#ff9d2e"/>`).join('')+W(136,214,128,8,'#7a5bd0',3)
};
function scene(place,cast,on,crop){
 const n=cast.length,xs=n==1?[200]:[112,288];
 return `<svg class="stage${on?' busy':''}" viewBox="0 0 400 ${crop||232}" role="img" aria-label="Cartoon: ${cast.map(c=>CAST[c].n).join(', ')}" preserveAspectRatio="xMidYMid slice">${DEFS}${PLACES[place]()}${cast.slice(0,2).map((c,i)=>person(c,xs[i],i==1,on==c)).join('')}${(FRONT[place]||(()=>''))()}</svg>`}
