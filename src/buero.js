/* Büro: Raum, Pinnwand für den Fall, Schreibmaschine, rollender Stuhl und die Szenen BU1 bis BU5. Ergänzt RAEUME, MALER und die Klasse Film. */
RAEUME.buero={b:1560,name:'Büro',lampe:[988,292],fenster:[765,200],scheibe:600,tueren:[{nach:'flur',x:70,b:150,l:1}]};
MALER.buero=z=>buero(z);
const BSITZ=720,BROLL=622,PK=[938,500]; // Stuhl am Tisch, Stuhl zurückgerollt, Öffnung des Papierkorbs
/* Alles vom Schreibtisch, was vor den Beinen liegt: Kante, linkes Bein, Schubladen */
const SCHREIBVORN='M742 370H1058V386H1046V508H926V398H772L768 510H752L750 398V386H742Z';
function pinnwand(){return tusche(R(368,98,218,178))+K(R(374,90,212,176),'#6b431f',{rand:[-3,2],w:2.8,innen:tusche(schraff(374,90,212,176,.1,7,1.4,40))})+K(R(384,100,192,156),'#a9713a',{w:1.6,innen:tusche([R(380,96,200,8),zacken([[384,103],[576,103]],[.1,1],9,4,2.4),zacken([[384,100],[384,256]],[1,.1],9,4,2.4),...Array.from({length:150},()=>{const a=ab(386,574),b=ab(104,254);return T(a,b,a+1,b+1,a+ab(1,4),b+ab(-1,2),1)})])})}
function buero(z){return blatt('buero',z,83,(B,D)=>{let h=`<rect width="${B}" height="320" fill="#6d6a4a"/><rect y="312" width="${B}" height="134" fill="#5a3418"/>`,t='';
    for(let y=6;y<304;y+=15)for(let x=4;x<B;x+=25){const e=D(x,y)+ab(-.12,.12),n=Math.max(0,Math.round((e-.16)*7));for(let k=0;k<n;k++){const a=x+ab(-8,20),b=y+ab(-6,10);t+=T(a,b,a+9,b+4,a+ab(12,24),b+ab(5,11),ab(.9,1.4)+e*2)}if(rnd()<.06)t+=T(x,y,x+6,y+1,x+ab(8,15),y+ab(-2,3),1.1)}
    for(let x=-30;x<B;x+=78){h+=`<path d="${R(x+10,334,58,84)}" fill="#6d4120"/>`;const e=D(x+39,376);t+=T(x,322,x+.5,380,x,440,2.2)+T(x+10,334,x+10.5,376,x+10,418,2+e*3)+T(x+10,334,x+39,334.6,x+68,334,2+e*2)+T(x+68,334,x+68.4,376,x+68,418,1.4)+T(x+10,418,x+39,418.6,x+68,418,1.4);t+=zacken([[x+11,336],[x+11,416]],[1,.1],6+e*32,5,2.2)+schraff(x+2,324,74,112,1.57,14-e*7,1.3,32)}
    return [h,t]},{b:58,f:['#8a5328','#6f3d18']},(p,{z,N,tag,grp})=>{
    for(const [a,b]of[[-5,61],[234,1331]])p(K(R(a,306,b,12),'#7a4a22',{rand:[0,3],innen:tusche(schraff(a,308,b,9,0,7,1.6,40))}));
    // Lichtstreifen der Jalousie auf dem Boden
    if(tag||!z.steh){let d='';for(let i=0;i<7;i++){const y=486+i*19,x=640-i*17,b=210+i*22;d+=`M${x} ${y}H${x+b}L${x+b+7} ${y+8+i*.6}H${x-7}Z`}p(`<path d="${d}" fill="${tag?'#fff0bd':'#a9d0d2'}" opacity="${(tag?.34:.26)*(grauer()?.28:1)}"/>`)}
    // Aktenschrank, darauf steht der 3D-Drucker
    p(tusche('M246 466Q300 452 362 468V478H246Z'),K(R(256,226,92,234),'#59605a',{w:3,rand:[-3,2.4],innen:tusche([zacken([[256,228],[256,460]],[1,.05],26,3.6,3.6),zacken([[258,458],[348,458]],[.1,-1],12,4,3)])}));
    for(let i=0;i<4;i++){const y=232+i*57;p(K(R(263,y,78,50),'#6b746c',{w:1.8,rand:[-1.6,2],innen:tusche(zacken([[264,y],[264,y+50]],[1,0],16,3.6,2.8))}),K(R(286,y+9,32,11),'#e6d3a0',{licht:0,w:1.2,innen:tusche(T(290,y+15,300,y+14,313,y+15,1.6))}),K(`M288 ${y+28}H316V${y+33}H288Z`,'#d9a23c',{licht:0,w:1.4}))}
    // Pinnwand für den Fall (Inhalt kommt als eigene Ebene), darunter der Schrank für den Drucker
    p(pinnwand());druckerSchrank(p);if(!HIER('drucker'))p(K('M428 330H512V372H428Z','#b98a4a',{w:2.4,rand:[-2.4,2],innen:tusche([zacken([[428,330],[428,372]],[1,0],14,3.4,2.8),T(428,342,470,343,512,342,2)])}),K('M458 330H480V348H458Z','#d9c08a',{licht:0,w:1.4}));if(!HIER('drucker3d'))p(K('M264 194H338V226H264Z','#a97a45',{w:2.4,rand:[-2.4,2],innen:tusche([zacken([[264,194],[264,226]],[1,0],12,3.4,2.8),T(264,204,300,205,338,204,2)])}),K('M292 194H310V212H292Z','#d9c08a',{licht:0,w:1.4}));

    // Fenster mit halb heruntergelassener Jalousie
    grp(600,p=>{p(fensterBild(N,tag));let a='',b='';for(let i=0;i<9;i++){const y=106+i*11.6;a+=`M78 ${n1(y)}H250L252 ${n1(y+7)}H76Z`;b+=T(76,y+7.6,164,y+8.6,252,y+7.6,3)}p(`<path d="${a}" fill="${tag?'#d8c48e':N&&z.steh?'#a88a52':'#6f8a88'}" stroke="${I}" stroke-width="1.4"/>`,tusche([b,T(104,100,104.5,150,104,210,1.8),T(224,100,224.5,150,224,210,1.8)]),K(R(72,96,184,11),'#8d6538',{w:2,rand:[-1.6,2]}),K(R(74,210,180,6),'#8d6538',{w:1.8,rand:[-1.4,1.6]}),K('M243 214H245V262H247V270H241V262H243Z','#d9c68e',{licht:0,w:1}))});
    // Regal mit Ordnern
    p(tusche(['M1318 118H1334V470H1318Z','M1120 466Q1220 452 1334 468V478H1120Z']),K(R(1134,108,186,352),'#6b3f1b',{w:3,rand:[-3,2.4],innen:tusche(schraff(1134,108,186,352,1.57,9,1.6,40))}));
    const of=['#2f4a52','#7a4a26','#a03a22','#4b4a40','#66703c','#c9a45c'];
    for(let i=0;i<4;i++){const y=120+i*84;p(K(R(1144,y,166,72),'#1a0f08',{licht:0}));let x=1147;const bis=i==2?1232:1300;while(x<bis){const w=ab(13,18),hh=ab(54,62);if(x+w>1308)break;const y0=y+72-hh;p(K(R(x,y0,w,hh),of[Math.floor(rnd()*6)],{w:1.4,rand:[-1.8,0],innen:`<path d="${R(x+3,y0+8,w-6,20)}" fill="#e6d3a0"/>`+tusche([zacken([[x,y0],[x,y0+hh]],[1,0],6,3.6,2.2),T(x+5,y0+13,x+w/2,y0+13,x+w-5,y0+13,1.2),T(x+5,y0+19,x+w/2,y0+19,x+w-6,y0+19,1.2)])}));p(`<circle cx="${n1(x+w/2)}" cy="${y+60}" r="2.6" fill="${I}"/>`);x+=w+1.4}
      if(i==2)p(K('M1244 356V338Q1244 332 1250 332H1296Q1302 332 1302 338V356Z','#7a4a22',{w:2,rand:[-2,1.6]}),K('M1249 337H1273V351H1249Z','#c9a45c',{licht:0,w:1.2,innen:tusche([T(1251,341,1261,341,1271,341,1.4),T(1251,346,1261,346,1271,346,1.4)])}),`<circle cx="1287" cy="344" r="5.4" fill="#e6d3a0" stroke="${I}" stroke-width="1.8"/>`);p(tusche(zacken([[1144,y+2],[1310,y+2]],[0,1],12,4,2.6)))}
    // Stadtplan und Tresor
    p(tusche(R(1366,112,142,112)),K(R(1360,104,142,112),'#cdbb8c',{w:2.4,rand:[-2,2.4],innen:'<path d="M1360 176Q1396 160 1424 178T1502 164V184Q1466 194 1430 194T1360 194Z" fill="#6f9298"/>'+tusche([T(1360,132,1430,140,1502,122,2.4),T(1392,104,1398,160,1388,216,2.4),T(1452,104,1444,160,1462,216,2.4),T(1360,152,1420,150,1502,146,1.4),T(1420,104,1424,130,1418,172,1.4),T(1478,104,1476,140,1482,166,1.4),T(1360,204,1420,206,1502,200,1.4)])+'<circle cx="1440" cy="136" r="8" fill="none" stroke="#b8301a" stroke-width="2.6"/>'}));
    p(tusche('M1352 466Q1430 452 1514 468V478H1352Z'),K(R(1364,344,134,112),'#3f4a48',{w:3.2,rand:[-3.2,3],innen:tusche([zacken([[1364,346],[1364,456]],[1,.05],30,3.6,3.8),zacken([[1366,454],[1498,454]],[.1,-1],14,4,3)])}),K(R(1377,356,108,88),'#4d5a56',{w:2,rand:[-2,2]}),K('M1418 400a17 17 0 1 0 34 0a17 17 0 1 0 -34 0Z','#c9a45a',{w:2,rand:[-2,1.8],innen:`<circle cx="1435" cy="400" r="6" fill="${I}"/>`+tusche(Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return T(1435+Math.cos(a)*11,400+Math.sin(a)*11,1435+Math.cos(a)*13,400+Math.sin(a)*13,1435+Math.cos(a)*16,400+Math.sin(a)*16,1.6)}))}),K(R(1464,388,7,26),'#c9a45a',{licht:0,w:1.6}),K(R(1370,456,16,8),I,{licht:0,w:1}),K(R(1476,456,16,8),I,{licht:0,w:1}));
    // Schreibtisch
    p(tusche('M738 512Q900 494 1064 512L1076 522H728Z'));
    p(K('M766 340H1034L1056 372H744Z','#8f5626',{w:2.6,innen:tusche([schraff(768,342,270,28,0,6,1.5,46),T(760,350,900,351,1040,350,1.4)])}),K('M880 346H1010L1022 366H872Z','#3f5a48',{licht:0,w:1.6,rand:[0,1.6],rf:'#8aa07a'}));
    p(K(R(754,384,290,14),'#6b3f1b',{w:2.2,innen:tusche(zacken([[754,385],[1044,385]],[.1,1],10,4,3))}),K('M752 398H771L768 510H756Z','#6b3f1b',{w:2.4,rand:[-2.4,0],innen:tusche(zacken([[753,398],[757,510]],[1,.05],9,3.6,2.8))}),K(R(928,386,116,120),'#6b3f1b',{w:2.6,rand:[-2.4,0],innen:tusche(zacken([[928,386],[928,506]],[1,0],22,3.6,3.4))}));
    for(let i=0;i<3;i++)p(K(R(937,392+i*38,98,32),'#7a4a22',{w:1.8,rand:[-1.6,2],innen:tusche(schraff(939,394+i*38,94,28,0,7,1.3,34))}),K(R(976,406+i*38,20,5),'#d9a23c',{licht:0,w:1.2}));
    p(K(R(744,372,312,12),'#7a4a22',{w:2.6,rand:[0,3],innen:tusche(schraff(746,374,308,9,0,6,1.6,40))}));
    // Akten und Lampe auf dem Tisch
    for(const [y,f,x]of[[352,'#c9a45c',906],[345,'#a5532a',910],[338,'#cbb98a',904]])p(K(`M${x} ${y}H${x+50}V${y+7}H${x}Z`,f,{w:1.6,rand:[-1.6,1.4]}));
    const X=988;p(z.steh?`<ellipse cx="${X}" cy="318" rx="110" ry="80" fill="url(#hof)"/><ellipse cx="${X}" cy="356" rx="62" ry="12" fill="#ffe9a0" opacity=".6"/>`:'',K(`M${X-20} 360Q${X} 346 ${X+20} 360Z`,'#c9a45a',{w:2,rand:[-1.6,1.4]}),K(R(X-2,300,5,54),'#c9a45a',{licht:0,w:1.8}),K(`M${X-38} 306Q${X-38} 280 ${X-22} 278H${X+22}Q${X+38} 280 ${X+38} 306Z`,z.steh?'#4f9a5a':'#2f5a3c',{licht:0,w:2.6,rand:[-3,2],rf:z.steh?'#c8f0a0':'#6f9a7a',innen:tusche(zacken([[X-38,280],[X-38,306]],[1,0],18,3.4,3))}),z.steh?`<ellipse cx="${X}" cy="307" rx="36" ry="4" fill="#fffbe0"/>`:'');
    // Papierkorb vorn
    p(tusche('M898 556Q940 546 984 556V562H898Z'),`<ellipse cx="938" cy="500" rx="27" ry="7" fill="#1a1208" stroke="${I}" stroke-width="3"/>`,K('M922 500Q920 490 930 490Q936 484 943 491Q954 488 954 500Q940 508 922 500Z','#e6d8ae',{licht:0,w:1.6,innen:tusche([T(928,494,934,498,932,502,1.4),T(944,493,942,498,948,501,1.4)])}),K('M911 500Q938 512 965 500L958 554Q938 560 918 554Z','#8a6a38',{w:2.4,rand:[-2.4,1.6],innen:tusche([...Array.from({length:8},(_,i)=>T(914+i*6.6,504,922+i*4.6,530,920+i*5,556,1.5)),...Array.from({length:8},(_,i)=>T(962-i*6.6,504,954-i*4.6,530,956-i*5,556,1.5)),zacken([[911,502],[918,554]],[1,0],14,3.4,2.8)])}));
    })}

/* ---------- Teile und Haltungen ---------- */
Object.assign(TEILE,{
  lupe:{box:[-16,-82,86,92],d:()=>{sd=26;return K('M-3 6L15 -20L21 -16L4 10Z','#6b3a1c',{licht:0,w:2,rand:[-1.6,1.4]})+`<circle cx="32" cy="-44" r="30" fill="#e6f0e0" opacity=".14"/><circle cx="32" cy="-44" r="30" fill="none" stroke="${I}" stroke-width="8"/><circle cx="32" cy="-44" r="30" fill="none" stroke="#d9a23c" stroke-width="4"/><path d="M12 -56Q18 -68 30 -69" fill="none" stroke="#fffbe0" stroke-width="3" stroke-linecap="round" opacity=".8"/>`}},
  knaeuel:{box:[-16,-16,32,32],d:()=>{sd=27;return K('M-11 -4Q-12 -11 -4 -11Q1 -14 6 -10Q13 -8 11 -1Q13 7 6 9Q0 13 -5 10Q-13 8 -11 -4Z','#efe0b6',{licht:0,w:2,rand:[-2,1.6],rf:'#fff6d6',innen:tusche([T(-7,-6,-1,-2,-4,5,1.8),T(1,-10,3,-3,9,-3,1.6),T(-1,1,4,2,5,8,1.8),T(-10,3,-5,3,-1,1,1.4)])})}},
  blatt:{box:[-20,-30,42,60],d:()=>K('M-14 -24L15 -25L16 23L-13 25Z','#f1e6c4',{licht:0,w:1.8,innen:tusche([...Array.from({length:7},(_,i)=>T(-9,-17+i*5.4,0,-17.4+i*5.4,i==6?0:11,-18+i*5.4,1.7)),zacken([[-14,-24],[-13,25]],[1,0],5,3.4,2)])})}});
const FL=(x,y)=>knick([-18,-156],[x,y],117,118,-1),FR=(x,y)=>knick([23,-156],[x,y],117,118,-1);
Object.assign(HALTUNG,{
  bEin:h({k:[1,2,3],lehn:-6,le:[-58,-212],la:[-30,-158],re:[66,-211],ra:[40,-156],rl:FR(140,-250),rf:-30},SITZ),
  bZwei:h({k:[-2,1,-1],lehn:-11,le:[-58,-212],la:[-30,-160],re:[66,-211],ra:[38,-158],ll:FL(120,-262),lf:-34,rl:FR(214,-240),rf:-64},SITZ),
  bFuss:h({k:[-3,1,-5],lehn:-14,le:[-60,-213],la:[-12,-176],re:[66,-211],ra:[22,-174],ll:FL(196,-256),lf:-58,rl:FR(214,-240),rf:-66},SITZ),
  bKnuell:h({k:[3,3,10],le:[-62,-214],la:[2,-258],re:[74,-213],ra:[36,-260]},SITZ),
  bHol:amTisch('steh'),bWurf:amTisch('steh')});
HALTUNG.bHol=h({k:[-1,1,-2],lehn:-3,re:[112,-244],ra:[72,-312]},SITZ);HALTUNG.bWurf=h({k:[2,2,3],lehn:5,re:[112,-294],ra:[178,-338]},SITZ);
Object.assign(NAMEN,{tippen:'Der Bericht',fuesse:'Füße hoch',papier:'Alles für den Papierkorb',lupe:'Unter der Lupe',buero:'Er geht ins Büro'});
Object.assign(ORT,{tippen:'buero',spur:'buero',fuesse:'buero',papier:'buero',lupe:'buero'});

const gehVorBu=Film.prototype.geh;
Object.assign(Film.prototype,{
  bueroBauen(){const q=(g,k)=>g.querySelector(`[data-${k}]`);this.gU=el('g',{});this.svg.insertBefore(this.gU,this.gF);this.gU.innerHTML='<g data-s></g><g data-w></g><g data-m></g><clipPath id="lup"><circle r="21"/></clipPath><g data-l clip-path="url(#lup)" style="display:none"><g data-i></g></g>';
    this.uS=q(this.gU,'s');this.uW=q(this.gU,'w');this.uL=q(this.gU,'l');this.uI=q(this.gU,'i');this.uC=this.gU.querySelector('circle');sd=63;
    // Drehstuhl, Nullpunkt unter dem Sitz
    this.uS.innerHTML=tusche('M-60 -8Q-6 -18 52 -8L58 0H-66Z')+K('M-9 -100H0V-32H-9Z','#3a3a38',{licht:0,w:2,rand:[-1.6,0]})+K('M-46 -16L-8 -36H-1L40 -16L36 -11L-2 -26H-8L-42 -11Z','#4a3a28',{licht:0,w:2.2,rand:[-1.6,1.4]})+[-44,-4,38].map(x=>`<circle cx="${x}" cy="-7" r="6" fill="#26282a" stroke="${I}" stroke-width="2"/>`).join('')
      +K('M-56 -218Q-44 -224 -40 -214L-32 -112H-42Z','#6b431f',{licht:0,w:2.6,rand:[-2,1.6],innen:tusche(zacken([[-56,-216],[-42,-114]],[1,0],8,3.6,2.6))})+K('M-46 -114Q-46 -120 -38 -120H28Q36 -120 36 -112V-102H-44Z','#8a3a22',{licht:0,w:2.6,rand:[0,3],innen:tusche(zacken([[-44,-103],[34,-103]],[.1,-1],7,4,2.4))});
    // Schreibmaschine: Wagen mit Bogen, davor das Gehäuse
    this.uW.innerHTML='<g data-b></g>'+K('M824 311H884V321H824Z','#26282a',{licht:0,w:1.8,rand:[-1.4,1.6]})+K('M818 312H825V320H818Z M883 312H890V320H883Z','#8a8f86',{licht:0,w:1.4})+K('M820 312L812 303L815 300L824 309Z','#cfd2b8',{licht:0,w:1.4});this.uB=q(this.uW,'b');
    q(this.gU,'m').innerHTML=K('M800 361L804 351L828 341L834 320H876L884 361Z','#3f5a5c',{licht:0,w:2.6,rand:[-2.6,2],innen:tusche([zacken([[834,322],[828,342],[802,354]],[1,.2],12,3.4,3),zacken([[802,360],[882,360]],[.1,-1],6,4,2.6),'M838 326H872L874 338H834Z'])})+Array.from({length:12},(_,i)=>`<ellipse cx="${805+(i%4)*6+(i>>2)*1.4}" cy="${r1(352.5-(i%4)*2.6+(i>>2)*3.2)}" rx="2.3" ry="1.4" fill="#efe0b6" stroke="${I}" stroke-width=".9"/>`).join('')+K('M846 329H866V334H846Z','#d9a23c',{licht:0,w:1});
    // Schreibtischkante vor den Beinen, fliegendes Papier darüber
    this.gX=el('g',{});this.svg.insertBefore(this.gX,this.gE);this.gX.innerHTML=`<clipPath id="btv"><path d="${SCHREIBVORN}"/></clipPath><image x="738" y="366" width="324" height="146" clip-path="url(#btv)"/>`;this.xB=this.gX.querySelector('image');this.gBa=el('g',{});this.svg.insertBefore(this.gBa,this.gE);bild('knaeuel',this.gBa);this.gBa.style.display='none';
    this.roll=0;this.wagen=8;this.bogen=16;this.zeilen=0;this.stuhlOrt();this.bogenZeichnen()},
  schreibKante(b){const c=document.createElement('canvas');c.width=648;c.height=292;c.getContext('2d').drawImage(b,1476,732,648,292,0,0,648,292);this.xB.setAttribute('href',c.toDataURL())},
  stuhlOrt(){setz(this.uS,'transform',`translate(${r1(BSITZ-this.roll)} 506) scale(.92)`)},
  /* Bogen im Wagen: Höhe über der Walze, dazu die schon getippten Zeilen */
  bogenZeichnen(){const h=this.bogen;let l='';for(let i=0;i<this.zeilen;i++){const y=310-i*6;if(y>314-h+3)l+=T(840,y,852,y+.3,i%3==2?858:868,y,1.8)}this.uB.innerHTML=h>0?`<path d="M834 314L${r1(835+h*.06)} ${314-h}H${r1(874+h*.06)}L874 314Z" fill="#f1e6c4" stroke="${I}" stroke-width="2.4" stroke-linejoin="round"/><path d="${l||'M0 0'}" fill="${I}"/>`:'';setz(this.uW,'transform',`translate(${r1(this.wagen)} 0)`)},
  bueroSchritt(){const da=this.r=='buero',vorn=da&&this.f.y<530;if(vorn!==this.bv){this.bv=vorn;this.gX.style.display=vorn?'':'none'}if(!da)return;const f=this.f,an=f.haelt=='lupe'&&f.hz=='lupe';
    if(an!==this.la){this.la=an;this.uL.style.display=an?'':'none';if(an)this.uI.innerHTML=`<path d="${R(384,100,192,156)}" fill="#c58a4c"/>`+this.gFall.innerHTML}
    if(an){const m=this.gF.getCTM().inverse().multiply(f.D.lupe.getCTM()),x=m.a*32-m.c*44+m.e,y=m.b*32-m.d*44+m.f;setz(this.uC,'cx',r1(x));setz(this.uC,'cy',r1(y));setz(this.uC,'r',r1(Math.hypot(m.a,m.b)*29));setz(this.uI,'transform',`translate(${r1(x)} ${r1(y)}) scale(1.9) translate(${r1(-x)} ${r1(-y)})`)}},
  /* Um Schreibtisch und Papierkorb herum gehen */
  async geh(x,y=VORN,o={}){if(this.r=='buero'){const f=this.f,s=v=>v<895;if(s(f.x)!==s(x)){const a=s(f.x);await gehVorBu.call(this,a?690:1104,580,o);await gehVorBu.call(this,a?1104:690,580,o)}}return gehVorBu.call(this,x,y,o)},
  async buero(){await this.nach('buero');if(this.melde)this.melde(NAMEN.pause,'pause');await this.pause()},
  async rolle(z,d=1){const f=this.f,a=this.roll;await this.tween(d,q=>{this.roll=mix(a,z,q);f.x=BSITZ-this.roll;this.stuhlOrt()})},

  /* ---------- Schreibmaschine ---------- */
  tippHaltung(){const w=17,D=-149,a=-w*Math.PI/180,Z=(x,y,s)=>{const l=this.f.lokal(x,y),X=l[0],Y=l[1]-D,z=[X*Math.cos(a)-Y*Math.sin(a),D+X*Math.sin(a)+Y*Math.cos(a)],S=[s[0],s[1]+106];return mix(z,S,18/Math.hypot(z[0]-S[0],z[1]-S[1]))}, // vorgebeugt, damit beide Arme gebeugt ans Tastenfeld kommen
      q=knick([SL[0],SL[1]+106],Z(790,368,SL),OA,UA,1);return h({...greifArm(Z(808,362,SR),106),lehn:w,le:q[1],la:q[2],k:[4,3,4]},SITZ)},
  async tippe(d){const f=this.f,P=this.tippHaltung(),w=this.wagen;f.hl=f.hr='zeig';await this.haltung(P,.7);await this.tween(d,q=>{const t=q*d,s=Math.sin(t*19),g=Math.sin(t*2.6+1)>-.75?6:0;f.p={...P,ra:[P.ra[0],P.ra[1]-Math.max(0,s)*g],la:[P.la[0],P.la[1]-Math.max(0,-s)*g],k:[4,3,10+Math.sin(t*2)]};this.wagen=mix(w,w-15*d/2.6,q);this.bogenZeichnen()},gleich)},
  async umschalten(){const f=this.f;f.hl='locker';f.hr='griff';await this.tischGreif(816+this.wagen,308,.45);const w=this.wagen;await this.tween(.35,q=>{this.wagen=mix(w,8,q);f.p=this.tischPose(816+this.wagen,308);this.bogenZeichnen()});this.zeilen++;const b=this.bogen;await this.tween(.2,q=>{this.bogen=b+6*q;this.bogenZeichnen()})},
  async ziehBogen(){const f=this.f;f.hl='locker';f.hr='griff';await this.tischGreif(840+this.wagen,318-this.bogen,.7);await this.warte(.2);this.bogen=0;this.zeilen=0;this.bogenZeichnen();f.halte('blatt');await this.haltung('sNah',.8);this.gesicht('runter')},
  async neuerBogen(){this.wagen=8;const a=this.bogen;if(a<16)await this.tween(.6,q=>{this.bogen=mix(a,16,q);this.bogenZeichnen()})},

  async tippen(){const f=this.f; // BU1
    await this.platz(BSITZ);this.nah(this.handy?1.15:1.35);this.gesicht('runter');await this.neuerBogen();
    for(let i=0;i<4;i++){await this.tippe(2.6);await this.umschalten();if(i==1){f.hr='locker';this.gesicht('ernst');await this.haltung('sKinn',.8);await this.warte(1.8);this.gesicht('hoch');await this.warte(1.2);this.gesicht('runter')}}
    await this.tippe(1.2);await this.ziehBogen();await this.warte(2.6);this.gesicht('halb');await this.warte(1);this.gesicht('ernst');await this.haltung('sBrust',.8);f.halte('');f.hr='locker';await this.haltung('lehnt',.9);await this.warte(1.6);this.nah(1);await this.neuerBogen();await this.aufrecht()},

  async fuesse(){const f=this.f; // BU3
    await this.platz(BSITZ);await this.haltung('lehnt',.8);await this.warte(.6);await this.rolle(BSITZ-BROLL,1.1);this.gesicht('runter');await this.haltung('bEin',.8);await this.haltung(h({rl:HALTUNG.bZwei.rl,rf:-64},HALTUNG.bEin),.5);await this.haltung('bZwei',.8);await this.haltung('bFuss',.6);this.nah(this.handy?1.05:1.25);this.gesicht('hoch');await this.warte(2.4);
    const F=HALTUNG.bFuss;await this.tween(4.5,q=>{f.p={...F,lf:F.lf+Math.sin(q*Math.PI*9)*6,k:[-3,1,-5+Math.sin(q*Math.PI*2)*1.5]}},gleich);this.gesicht('halb');await this.warte(2);this.gesicht('zu');await this.warte(4);this.gesicht('ernst');await this.haltung(h({k:[1,1,3]},F),.4);await this.warte(1.4);this.nah(1);await this.aufrecht()},
  /* Beine vom Tisch und zurück an den Tisch rollen */
  async fuesseRunter(){if(this.f.p.rl[2][1]<-120){await this.haltung('bEin',.7);await this.haltung('sitz',.6)}if(this.roll>1)await this.rolle(0,.8)},

  async wirf(ueberRand){const f=this.f;await this.haltung('bHol',.7);await this.warte(.45);await this.haltung('bWurf',.24,gleich);const s=f.s,A=[f.x+(f.p.ra[0]+18)*s,f.y+(f.p.ra[1]-8)*s];f.halte('');f.hr='locker';const g=this.gBa;let w=0;const ort=(x,y)=>{w+=9;setz(g,'transform',`translate(${r1(x)} ${r1(y)}) rotate(${w}) scale(.72)`)};ort(...A);g.style.display='';
    const flug=(a,b,ho,d)=>this.tween(d,q=>ort(mix(a[0],b[0],q),mix(a[1],b[1],q)-4*ho*q*(1-q)),gleich),rand=[PK[0]+27,PK[1]-6],ab=this.haltung('sitz',.7);this.neben(ab);if(ueberRand){await flug(A,rand,46,.75);await flug(rand,[PK[0]-4,PK[1]-2],34,.5)}else await flug(A,[PK[0]-4,PK[1]-2],52,.78);g.style.display='none'},
  async papier(){const f=this.f; // BU4
    await this.platz(BSITZ);this.nah(this.handy?1:1.15);
    for(let i=0;i<2;i++){this.gesicht('runter');await this.neuerBogen();await this.tippe(i?1.4:2.4);await this.umschalten();await this.ziehBogen();await this.warte(i?1:1.8);this.gesicht('zu');await this.haltung(h({k:[3,3,6]},HALTUNG.sNah),.4);await this.warte(.5);this.gesicht('runter');f.hl='griff';await this.haltung('bKnuell',.6);f.halte('knaeuel');const P=HALTUNG.bKnuell;await this.tween(1.1,q=>{const b=Math.sin(q*Math.PI*7)*4;f.p={...P,ra:[P.ra[0]-b,P.ra[1]+b*.6],la:[P.la[0]+b,P.la[1]-b*.6]}},gleich);f.hl='locker';this.gesicht('ernst');await this.wirf(!i);await this.warte(.7);this.gesicht(i?'laechelt':'halb');await this.warte(1.3)}
    this.gesicht('ernst');await this.haltung('lehnt',.8);await this.warte(1.4);this.nah(1);await this.neuerBogen();await this.aufrecht()},

  async lupe(){const f=this.f,n=Math.min(this.fall,FALL.length),l=[...Array(n).keys()].map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]).slice(0,3).sort((a,b)=>FALL[b].o[0]-FALL[a].o[0]); // BU5
    await this.geh(FALL[l[0]].o[0]+116,522);f.dir=-1;this.gesicht('ernst');await this.haltung('brusttasche',.7);f.hr='griff';f.halte('lupe');await this.haltung('tasse',.7);this.nah(this.handy?1.3:1.6);
    for(const i of l){const [x,y]=FALL[i].o;if(Math.abs(f.x-x-116)>20){await this.haltung('tasse',.6);await this.geh(x+116,522,{tasse:1});f.dir=-1}const Z=(a=0,b=0)=>this.greifPose(x+25+a,y+36+b);this.gesicht(y<170?'ernst':'runter');await this.haltung(Z(),1);await this.warte(1);await this.tween(3.2,q=>{const a=q*Math.PI*2;f.p=Z(Math.sin(a)*8,(1-Math.cos(a))*3)},gleich);await this.warte(.8)}
    await this.haltung('tasse',.8);this.gesicht('halb');await this.warte(1.4);this.gesicht('ernst');await this.haltung('brusttasche',.7);f.halte('');f.hr='locker';await this.haltung('kinn',.8);await this.warte(2);this.nah(1);await this.haltung('steh',.7)}
});
/* Vor jedem Weg erst die Füße vom Tisch */
const aufrechtVorU=Film.prototype.aufrecht,ruheVorU=Film.prototype.ruhe;
Film.prototype.aufrecht=async function(){if(this.r=='buero'&&this.gU&&(this.roll>1||this.f.p.rl[2][1]<-120))await this.fuesseRunter();return aufrechtVorU.call(this)};
Film.prototype.ruhe=function(){ruheVorU.call(this);if(!this.gU)return;this.gBa.style.display='none';if(this.bogen<1){this.bogen=16;this.zeilen=0;this.bogenZeichnen()}};

function druckerSchrank(p){
    p(tusche('M390 462Q476 448 570 464V474H390Z'),K('M402 384H556V460H402Z','#6b3f1b',{w:2.8,rand:[-2.8,1.8],innen:tusche(zacken([[402,384],[402,460]],[1,0],22,3.6,3.2))}),K(R(412,392,64,60),'#7a4a22',{w:1.8,rand:[-1.6,2],innen:tusche(schraff(414,394,60,56,1.57,7,1.3,34))}),K(R(482,392,66,60),'#1a0f08',{licht:0,w:1.8}),K(R(486,430,56,21),'#e6d8ae',{licht:0,w:1.6,innen:tusche([434,438,442,446].map(y=>T(488,y,514,y+.5,541,y,1.1)))}),K(R(488,414,50,15),'#b98a4a',{licht:0,w:1.6,innen:tusche(T(492,421,512,420,534,421,1.4))}),K(R(466,416,5,14),'#d9a23c',{licht:0,w:1.2}),K('M394 372H564V384H394Z','#8f5626',{w:2.6,rand:[-1.6,2.6],innen:tusche(schraff(396,374,166,8,0,6,1.4,40))}));}
