/* Bewegliche Figur im Noir-Stil. Fußsohle y=0, nach oben negativ, Blick nach rechts, Licht von vorn (rechts).
   Arme und Beine sind Röhren, deren Schraffur an der Röhre festklebt: Sie läuft bei jeder Bewegung ruhig mit. */
const NS='http://www.w3.org/2000/svg';
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append(e);return e};
const setz=(e,k,v)=>{const s='_'+k;if(e[s]!==v){e[s]=v;e.setAttribute(k,v)}};
const r1=n=>Math.round(n*10)/10,klemm=(v,a,b)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>mix(v,b[i],t)):a+(b-a)*t;
/* Bildflächen im Arbeitsspeicher statt in der Grafikkarte: Sie überleben, wenn der Browser den Grafikspeicher leert (Hintergrund, Standby, wenig Speicher) */
const flaeche=c=>c.getContext('2d',{willReadFrequently:true});
/* Ein Raumbild ist überall deckend. Sind alle Stichproben durchsichtig, ist es verloren gegangen */
const bildLeer=c=>{if(!c||!c.width||!c.height)return true;const x=flaeche(c);if(!x)return true;return [[.1,.2],[.5,.5],[.9,.3],[.3,.9],[.7,.8]].every(([a,b])=>x.getImageData(Math.floor(c.width*a),Math.floor(c.height*b),1,1).data[3]===0)};
/* halten: Gezeichnet wird schnell in der Grafikkarte, das fertige Bild kommt als Kopie in den Arbeitsspeicher */
async function rastern(svg,b,h,halten){const u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));try{const i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas');c.width=b;c.height=h;c.getContext('2d').drawImage(i,0,0,b,h);if(!halten)return c;const k=document.createElement('canvas');k.width=b;k.height=h;flaeche(k).drawImage(c,0,0);c.width=c.height=0;return k}finally{URL.revokeObjectURL(u)}}

/* ---------- Vorgerenderte Teile ---------- */
const HAUT='#df964c';
function rumpfBild(){const V='#6a6836',H='#e6c78d';let o='';const p=(...a)=>o+=a.join('');sd=77;
  p(tusche('M380 188L425 187L420 212L408 224L388 214Z'),K('M382 150L408 156L413 184L421 200L409 224L380 204Z',HAUT,{licht:0,w:2,rand:[-1.6,0],innen:tusche(['M374 146H424L419 194L404 198L396 216H374Z',zacken([[420,194],[404,198],[397,212]],[.5,1],8,2.2,2.2),T(415,198,412,208,408,218,1.6)])}));
  p(K('M376 192L408 226L426 189L452 201L460 350H350L352 204Z',H,{licht:0,w:2,innen:tusche(['M346 190H378L388 260H346Z',T(424,214,418,236,414,262,2)])}));
  p(K('M402 222L415 221L419 232L426 300L412 316L400 300L400 234Z','#a3301c',{licht:0,w:2,rand:[-2,0],rf:'#f08a3c',innen:tusche([R(396,216,9,104),zacken([[404,236],[405,304]],[1,.1],10,3,2.4),T(400,234,410,238,420,232,2.4)])}));
  p(K('M378 188L372 204L394 236L407 220Z',H,{licht:0,w:2,innen:tusche(['M370 186H382L388 230L370 214Z',zacken([[382,192],[388,226]],[1,.2],8,2.6,2)])}),K('M424 187L433 201L422 235L408 220Z',H,{licht:0,w:2,rand:[-1.8,0],rf:'#fff3cc',innen:tusche(T(424,196,421,210,416,220,1.6))}));
  p(K('M372 202C364 206 356 210 352 216C348 250 354 280 354 304L350 348L382 364L406 350L428 364L460 346L457 302C458 270 462 244 452 208L433 199L412 288L406 288Z',V,{licht:0,w:2.8,rand:[-3,1],innen:tusche(['M340 196H370C362 240 370 290 366 366H340Z',zacken([[369,206],[366,250],[369,300],[366,356]],[1,.14],20,3,3.4),T(376,206,392,250,407,290,5),T(434,204,424,250,412,290,4),T(408,290,407,320,406,352,3.4),zacken([[410,296],[409,346]],[1,.15],9,3.2,2),zacken([[405,292],[405,348]],[-1,.15],9,3.2,2),T(456,296,444,308,428,310,3),T(458,312,446,322,430,322,2.4),T(457,328,446,336,432,336,2.2),T(374,322,384,326,394,322,3),T(424,330,434,332,446,326,3.4),schraff(424,220,28,90,1.25,9,1.1,8)])}));
  for(const y of[300,318,336])p(`<circle cx="413" cy="${y}" r="2.8" fill="#e0a02e" stroke="${I}" stroke-width="1.5"/>`);
  return `<g transform="scale(.87 1) translate(-403 -600)">${o}</g>`}
/* Dunkler Lederschuh mit Schnürung, Absatz und heller Kante */
const schuh=(f,l)=>()=>{sd=31;return K('M-12 -22H14V-2H-13Z','#24211f',{licht:0,w:2})+K('M-15 -10Q-4 -4 11 -13Q17 -7 23 -2Q38 2 47 9Q53 14 51 21H-17Q-20 4 -15 -10Z',f,{licht:0,w:2.4,rand:[-1.6,1.8],rf:l,innen:tusche(['M-26 -16H-9L-10 6L-6 24H-26Z',zacken([[-10,-8],[-10,6],[-6,20]],[1,.1],10,2.8,2.4),T(24,1,22,10,27,20,2),T(-6,-5,-1,8,-3,20,1.8),zacken([[-10,21],[50,21]],[.1,-1],5,3.4,2.2)])+tusche([T(9,-7,14,-7,18,-3,1.8),T(13,-3,18,-3,22,1,1.8),T(17,1,22,0,26,3,1.6)],'#d9b877')+tusche(T(33,7,42,8,47,14,3),l,.85)})+K('M-18 20H51Q54 24 49 27H12L9 24H5L4 28H-18Z','#17120f',{licht:0,w:1.8,rand:[0,-1.4],rf:'#8a5a2c'})};
/* Hände: erst alle Umrisse, dann die Hautflächen, so geht der Handrücken fließend in die Finger über.
   Finger = [[Knöchel, Gelenk, Spitze], Breite, Nagel 0|1]: läuft spitz zu, am Gelenk etwas kräftiger, Schatten auf der linken Seite. */
const fingerForm=([[a,m,e],b])=>{const L=[],P=[],q=t=>[0,1].map(i=>(1-t)*(1-t)*a[i]+2*t*(1-t)*(m[i]*1.12-(a[i]+e[i])*.06)+t*t*e[i]),N=12;for(let i=0;i<=N;i++){const t=i/N,p=q(t),v=q(Math.min(1,t+.02)),u=q(Math.max(0,t-.02)),l=Math.hypot(v[0]-u[0],v[1]-u[1])||1,d=[(v[0]-u[0])/l,(v[1]-u[1])/l],w=b/2*(1.04-.36*t**1.5+.1*Math.exp(-(((t-.5)/.12)**2)));L.push({p,d,w})}
  const pt=(o,s,f=0)=>[n1(o.p[0]-o.d[1]*o.w*s+o.d[0]*f),n1(o.p[1]+o.d[0]*o.w*s+o.d[1]*f)],z=L[N],s=(k,l)=>L.map(o=>pt(o,k)),A=s(1),B=s(-1).reverse();
  const rund=`Q${pt(z,.85,b*.3)} ${pt(z,0,b*.36)}Q${pt(z,-.85,b*.3)} ${pt(z,-1)}`;return {d:'M'+A.join('L')+rund+'L'+B.join('L')+'Z',offen:'M'+A.slice(1).join('L')+rund+'L'+B.slice(0,-1).join('L'),sch:'M'+A.join('L')+'L'+L.map((o,i)=>pt(o,1-.65*Math.min(1,i/5))).reverse().join('L')+'Z',gel:L[6],spitze:z,pt}};
const handBild=(hinten,palm,vorn,linien=[])=>()=>{sd=53;const rand=(f,w)=>`<path d="${f.d}" fill="${I}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round"/>`,haut=(f,nagel,b)=>{const g=f.gel,z=f.spitze;return `<path d="${f.d}" fill="${HAUT}"/><path d="${f.sch}" fill="#b06a30"/>`+tusche(T(...f.pt(g,.75),...f.pt(g,0,.4),...f.pt(g,-.35),.9))+(nagel?`<path d="M${f.pt(z,-.62,-b*.3)}L${f.pt(z,.12,-b*.3)}Q${f.pt(z,.1,b*.16)} ${f.pt(z,-.3,b*.18)}Q${f.pt(z,-.66,b*.1)} ${f.pt(z,-.62,-b*.3)}Z" fill="#f6cf94" stroke="${I}" stroke-width=".45"/>`:'')};
  const H=hinten.map(q=>[fingerForm(q),q[2],q[1]]),V=vorn.map(q=>[fingerForm(q),q[2],q[1]]);
  // Der Umriss bleibt am Handgelenk offen, sonst zieht sich dort ein Querstrich über den Arm
  return H.map(f=>rand(f[0],2.2)).join('')+`<path d="${palm.replace(/Z$/,'')}" fill="${HAUT}" stroke="${I}" stroke-width="2.4" stroke-linejoin="round"/>`+H.map(f=>haut(...f)).join('')+`<clipPath id="ph"><path d="${palm}"/></clipPath><path d="${palm}" fill="${HAUT}"/><g clip-path="url(#ph)">${tusche(['M-20 -10H-5.4C-7 2 -7 10 -5.6 16H-20Z',zacken([[-5.6,-6],[-6.6,4],[-5.6,13]],[1,.15],5,2.2,1.5)])}<path d="M5.6 -8C7.6 0 8 8 6.4 16H12V-8Z" fill="#f3b768"/></g>`+tusche(linien.map(q=>T(...q)))+V.map(f=>`<path d="${f[0].offen}" fill="none" stroke="${I}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`+haut(...f)).join('')};
const TEILE={
  rumpf:{box:[-60,-458,124,232],d:rumpfBild},
  sockeR:{box:[-24,-22,80,56],d:schuh('#4a2a18','#c98a4a')},sockeG:{box:[-24,-22,80,56],d:schuh('#5a3420','#e0a45c')},
  locker:{box:[-20,-12,44,58],d:handBild([[[[-5,12],[-7.8,20],[-5.4,27]],3.5,0],[[[-1.8,13],[-3.4,24],[-1,32.4]],3.9,1],[[[1.9,13],[1.8,25],[3.6,34.6]],4,1],[[[5.3,12],[7,22],[7.4,30.4]],3.8,1]],'M-6 -9C-7.6 0 -8 8 -6.8 14Q0 18 7 14C8.4 8 8 0 6 -9Z',[[[[5,1],[11.6,8],[10.8,18.4]],4.4,1]],[[-3.4,9,-3.9,13,-3.5,18,1],[.2,10,-.2,14,-.2,19,1],[3.6,9,3.6,13,3.9,18,1]])},
  griff:{box:[-20,-12,44,48],d:handBild([],'M-6 -9C-8.6 0 -9.4 8 -7.4 15Q-4 21.4 1.4 19.6L7 12L6 -9Z',[[[[-2.4,17],[7,22],[8.2,17.4]],3.7,0],[[[-2,13],[10.8,18],[12,12.8]],4,0],[[[-1,8.8],[13.4,12.8],[14.2,8]],4.2,0],[[[0,4.6],[13.6,7.4],[14.8,3.4]],4.1,0],[[[2.6,-1.4],[9,-4.4],[13.6,.4]],4.3,1]],[])},
  zeig:{box:[-20,-12,44,60],d:handBild([[[[4,12],[5.6,24],[5.4,36.4]],4.1,1]],'M-6 -9C-7.6 0 -8 8 -6.8 14Q0 18 7 14C8.4 8 8 0 6 -9Z',[[[[-5,12],[-7.8,22.4],[-2.8,20.4]],3.5,0],[[[-2.2,13],[-4.2,25.6],[1,22.2]],3.8,0],[[[1,13],[-.4,26.6],[3.8,22.8]],3.9,0],[[[5,1],[12,9],[5.6,16.6]],4.3,0]],[])},
  tasse:{box:[-22,-24,46,46],d:()=>{sd=5;return K('M12 -10Q24 -12 22 0T10 8','none',{licht:0,w:1.8})+K('M-14 -16H14V14Q0 20 -14 14Z','#cfd2b8',{licht:0,w:2.2,rand:[-3,0],innen:tusche([R(-16,-18,8,40),zacken([[-9,-16],[-9,16]],[1,0],9,2.8,2.4)])})+`<ellipse cy="-16" rx="14" ry="3.6" fill="#3a1d0c" stroke="${I}" stroke-width="1.8"/>`}},
  zeitung:{box:[-92,-66,184,136],d:()=>{sd=19;let t=[];for(const [x,s]of[[-78,.09],[-42,.09],[10,-.09],[46,-.09]])for(let i=0;i<9;i++){const y=-16+i*7.4+(x+80)*(s>0?s:0)+(x>0?(88-x)*.09:0);if((x==-78&&i<4)||(x==46&&i>4))continue;t.push(T(x,y,x+15,y+s*15,x+ab(24,31),y+s*28,2.3))}
    return K('M-84 -54L0 -44L84 -54V46L0 58L-84 46Z','#dcc48f',{licht:0,w:2.6,rand:[-2.4,2],rf:'#fff0c0',innen:'<path d="M-78 -14L-46 -10V14L-78 10ZM46 18L78 14V40L46 44Z" fill="#9a8a62"/>'+tusche([zacken([[-86,-54],[-86,46]],[1,.1],16,3.4,3),zacken([[2,-44],[2,58]],[1,.05],15,3.2,3),T(0,-46,1.5,6,0,60,4),'M-76 -46L-8 -38V-26L-76 -34Z','M-78 10L-66 -4L-58 4L-50 -4L-46 0V14Z','M46 44L56 26L66 34L78 22V40Z',...t,T(-76,-24,-40,-20,-6,-16,2)])+'<text x="-42" y="-31" font-family="Georgia,serif" font-weight="700" font-size="11" fill="#dcc48f" text-anchor="middle" transform="rotate(6.6 -42 -31)" textLength="60">ABENDBLATT</text>'})}},
  platte:{box:[-34,-34,68,68],d:()=>{sd=8;return `<circle r="29" fill="${I}" stroke="${I}" stroke-width="3"/><g fill="none" stroke="#4a4038" stroke-width=".9"><circle r="25"/><circle r="21"/><circle r="17"/></g><path d="M0 0L24 -16A29 29 0 0 0 14 -25ZM0 0L-24 16A29 29 0 0 0 -14 25Z" fill="#c98a3a" opacity=".45"/><circle r="10" fill="#b8391f"/><circle r="1.8" fill="${I}"/>`}},
  zettel:{box:[-16,-14,32,28],d:()=>K('M-11 -9L10 -10L11 8L-10 9Z','#efe0b6',{licht:0,w:1.6,innen:tusche([T(-7,-4,0,-4,7,-5,1.4),T(-7,0,0,0,7,-1,1.4),T(-7,4,-2,4,3,3,1.4)])})},
  loeffel:{box:[-10,-8,20,64],d:()=>K("M-2.4 -4H2.4L3 32Q9 38 7 47Q0 55 -7 47Q-9 38 -3 32Z","#b97a3a",{licht:0,w:1.8,rand:[-1.6,0],innen:tusche(T(-2,40,0,46,3,48,2))})},
  streuer:{box:[-14,-18,28,36],d:()=>K("M-8 -8H8L10 14H-10Z M-7 -8Q0 -17 7 -8Z","#cfd2b8",{licht:0,w:1.8,rand:[-1.8,0],innen:tusche(zacken([[-9,-8],[-9,14]],[1,0],7,3,2.2))})},
  flasche:{box:[-16,-40,32,64],d:()=>K("M-5 -36H5V-22Q11 -16 11 -8V18H-11V-8Q-11 -16 -5 -22Z","#e6e2cc",{licht:0,w:2,rand:[-2,0],innen:tusche([zacken([[-10,-14],[-10,18]],[1,0],8,3,2.4),R(-6,-38,12,5)])})},
  schuessel:{box:[-30,-16,60,34],d:()=>K('M-25 -8H25Q23 12 10 14H-10Q-23 12 -25 -8Z','#cbb98a',{licht:0,w:2.2,rand:[-2.4,1.6],innen:tusche(zacken([[-24,-8],[-12,14]],[1,0],14,3,2.6))})+`<ellipse cy="-8" rx="25" ry="5" fill="#a5561e" stroke="${I}" stroke-width="2"/>`},
  foto:{box:[-24,-20,48,40],d:()=>K('M-20 -16H20V16H-20Z','#efe0b6',{licht:0,w:1.8,innen:'<path d="M-16 -12H16V9H-16Z" fill="#8fa09a"/>'+tusche(['M-16 9V2L-4 -3L4 2L16 -4V9Z','M-3 4Q-3 -2 1 -3Q-3 -5 -1 -9Q3 -12 5 -8Q6 -5 3 -3Q8 -1 8 4Z'])})},
  brief:{box:[-22,-16,44,32],d:()=>K("M-17 -11H17V11H-17Z","#efe0b6",{licht:0,w:1.8,innen:tusche([T(-17,-11,-6,0,0,3,1.8),T(17,-11,6,0,0,3,1.8)])+`<circle cy="3" r="3.4" fill="#b8301a"/>`})},
  schluessel:{box:[-10,-8,20,34],d:()=>K("M0 -5a5 5 0 1 0 .1 0Z M-1.6 5H1.6V22H-1.6Z M1.6 15H6V18H1.6Z","#d9a23c",{licht:0,w:1.4})}
};
const KOEPFE={ernst:{},zu:{lid:1},halb:{lid:.5},runter:{lid:.5,by:2.6},links:{bx:-4.5},rechts:{bx:3},hoch:{by:-2.4,bx:1},laechelt:{mund:1},laechelzu:{mund:1,lid:1},gaehnt:{mund:2,lid:1}};
for(const n in KOEPFE)TEILE['k_'+n]={box:[-86,-144,156,258],d:()=>kopf(0,0,1,0,{...KOEPFE[n],lw:4.6}),f:1.35};
async function teileLaden(f=2.6){await Promise.all(Object.values(TEILE).filter(t=>t.d).map(async t=>{const q=t.f||f,b=Math.round(t.box[2]*q),h=Math.round(t.box[3]*q);t.url=(await rastern(`<svg xmlns="${NS}" viewBox="${t.box.join(' ')}" width="${b}" height="${h}">${t.d()}</svg>`,b,h)).toDataURL()}))}
const bild=(n,p)=>{const t=TEILE[n];return el('image',{href:t.url,x:t.box[0],y:t.box[1],width:t.box[2],height:t.box[3]},p)};

/* ---------- Haltungen ----------
   Jeder Arm hat Ellbogen (le/re) und Handgelenk (la/ra) als feste Punkte. So beugt sich kein Gelenk falsch herum;
   zeigt ein Unterarm nach vorn, wird er in der Ansicht einfach kürzer. */
const SL=[-33,-391],SR=[41,-391],OA=82,UA=80;
const STEH={fern:0,k:[0,0,0],dy:0,lehn:0,flach:0,le:[-52,-311],la:[-42,-234],re:[49,-309],ra:[60,-232],hinten:0,ll:[[-18,-262],[-22,-146],[-26,-27]],rl:[[23,-262],[30,-146],[34,-27]],lf:0,rf:0};
const h=(x,b=STEH)=>({...b,...x});
const TASCHE={le:[-68,-318],la:[-36,-248]};
const SITZ=h({k:[2,2,1],dy:106,le:[-58,-212],la:[-36,-156],re:[66,-211],ra:[54,-154],ll:[[-20,-156],[-36,-126],[-34,-27]],rl:[[25,-156],[46,-122],[50,-27]]});
const HOCH=h({k:[7,4,8],dy:80,lehn:17,le:[-56,-238],la:[-30,-184],re:[62,-237],ra:[54,-182],ll:[[-20,-182],[-32,-132],[-31,-27]],rl:[[25,-182],[44,-130],[46,-27]]});
const HALTUNG={steh:STEH,sitz:SITZ,hoch:HOCH,
  tasche:h(TASCHE),
  tasse:h({...TASCHE,re:[55,-312],ra:[90,-348]}),trink:h({...TASCHE,k:[-1,1,-7],re:[106,-343],ra:[42,-389]}),
  hinten:h({k:[3,2,4],le:[-62,-316],la:[2,-260],re:[66,-316],ra:[6,-266],hinten:1}),
  schraenk:h({k:[1,1,2],le:[-54,-312],la:[20,-324],re:[60,-312],ra:[-14,-330]}),
  kinn:h({k:[2,3,5],le:[-54,-312],la:[18,-296],re:[48,-312],ra:[29,-366]}),
  lies:h({k:[4,3,9],le:[-64,-214],la:[-78,-243],re:[74,-213],ra:[90,-243]},SITZ),
  lehnt:h({k:[-4,0,-6],lehn:-4,le:[-58,-212],la:[-14,-168],re:[66,-211],ra:[24,-166]},SITZ),
  brust:h({k:[1,1,3],le:[-66,-320],la:[-42,-372],re:[76,-320],ra:[52,-372]}),
  streck:h({k:[-3,-2,-12],lehn:-2,le:[-68,-456],la:[-38,-522],re:[78,-456],ra:[48,-524]}),
  krawatte:h({k:[1,2,3],le:[-68,-318],la:[-4,-364],re:[78,-317],ra:[14,-366]}),
  beide:h({k:[2,2,8],...TASCHE,re:[76,-317],ra:[46,-248]}),
  brusttasche:h({k:[2,2,9],...TASCHE,re:[74,-317],ra:[10,-338]}),
  kosten:h({k:[1,2,3],...TASCHE,re:[100,-335],ra:[64,-376]}),
  stirn:h({k:[4,4,10],...TASCHE,re:[82,-358],ra:[33,-396]}),
  uhr:h({k:[3,3,11],...TASCHE,re:[58,-314],ra:[42,-360]})};
function knick(a,z,l1,l2,s){let dx=z[0]-a[0],dy=z[1]-a[1],d=Math.hypot(dx,dy)||1;const m=l1+l2-.5;if(d>m){dx*=m/d;dy*=m/d;d=m}const e=(l1*l1-l2*l2+d*d)/(2*d),q=Math.sqrt(Math.max(0,l1*l1-e*e))*s,ux=dx/d,uy=dy/d;return [a,[a[0]+ux*e-uy*q,a[1]+uy*e+ux*q],[a[0]+dx,a[1]+dy]]}
/* Zwei Haltungen mischen: Arme drehen sich in Schulter und Ellbogen, statt dass die Hand geradlinig wandert.
   Winkel 0 = hängt, positiv = nach vorn. Der erlaubte Bereich verhindert Drehungen gegen das Gelenk. */
const GRENZE={l:[[-270,90],[-60,300]],r:[[-90,270],[-120,240]]};
const winkel=(a,b,[u,o])=>{let w=Math.atan2(b[0]-a[0],b[1]-a[1])*180/Math.PI;while(w<u)w+=360;while(w>=o)w-=360;return w};
/* Der Unterarm nimmt den kürzeren Weg, vor dem Körper entlang statt außen herum */
const kurzweg=(a,b)=>b-a>180?b-360:b-a<-180?b+360:b;
function mischen(a,b,q){const r={};for(const k in b)r[k]=mix(a[k],b[k],q);
  for(const [s,S]of[['l',SL],['r',SR]]){const e=s+'e',H=s+'a',G=GRENZE[s],pol=p=>{const s0=[S[0],S[1]+p.dy];return [winkel(s0,p[e],G[0]),Math.hypot(p[e][0]-s0[0],p[e][1]-s0[1]),winkel(p[e],p[H],G[1]),Math.hypot(p[H][0]-p[e][0],p[H][1]-p[e][1])]},A=pol(a),B=pol(b),g=Math.PI/180;B[2]=kurzweg(A[2],B[2]);const m=mix(A,B,q);if(Math.abs(B[2]-A[2])>100)m[3]*=1-.42*Math.sin(q*Math.PI)*Math.min(1,(Math.abs(B[2]-A[2])-100)/40);
    r[e]=[S[0]+m[1]*Math.sin(m[0]*g),S[1]+r.dy+m[1]*Math.cos(m[0]*g)];r[H]=[r[e][0]+m[3]*Math.sin(m[2]*g),r[e][1]+m[3]*Math.cos(m[2]*g)]}
  return r}
/* Größte Drehung in Schulter oder Ellbogen, damit weite Bewegungen mehr Zeit bekommen */
function drehung(a,b){let m=0;for(const [s,S]of[['l',SL],['r',SR]]){const G=GRENZE[s],w=p=>[winkel([S[0],S[1]+p.dy],p[s+'e'],G[0]),winkel(p[s+'e'],p[s+'a'],G[1])],x=w(a),y=w(b);m=Math.max(m,Math.abs(x[0]-y[0]),Math.abs(x[1]-kurzweg(x[1],y[1])))}return m}
/* Greifen: Ellbogen auf der unteren, hinteren Seite. Bei nahen Zielen bleibt der Oberarm am Körper, statt nach hinten über die Brust
   zu ziehen; der Unterarm zeigt dann schräg nach vorn und wirkt kürzer (mindestens 50). */
/* Ziele unter Brusthöhe: Der Ellbogen bleibt unten und der Arm nur leicht gebeugt, dafür wirkt er etwas kürzer, weil er nach vorn zeigt.
   Ein stark geknickter Arm mit dem Ellbogen am Körper sieht verdreht aus, den Abstand dafür hält greif() ein.
   Nur wenn das Ziel fast senkrecht unter der Schulter liegt, wird der Arm gerade (aus = 1), nie rückwärts gebeugt. Fließend, damit nichts springt. */
const greifArm=(z,dy)=>{const s=[SR[0],SR[1]+dy],tx=z[0]-s[0],ty=z[1]-s[1],unten=klemm((ty-66)/16,0,1),aus=unten*klemm((26-Math.atan2(tx,ty)*180/Math.PI)/14,0,1),k=mix(1,klemm(Math.hypot(tx,ty)/((OA+UA)*.95),.8,1),unten),q=knick(s,z,OA*k,UA*k,1-aus),w=Math.atan2(q[1][0]-s[0],q[1][1]-s[1]);
  if(w<-.1&&w>-1.6)for(let a=-.1;a>w;a-=.004){const E=[s[0]+OA*Math.sin(a),s[1]+OA*Math.cos(a)];if(Math.hypot(q[2][0]-E[0],q[2][1]-E[1])>=50)return {re:E,ra:q[2]}}return {re:q[1],ra:q[2]}};
const SCHRITT=56*4;
function gang(ph,o={}){const S=56,q0=((ph%.5)+.5)%.5,x0=S*(1-4*q0),hy=-27-Math.sqrt(233*233-x0*x0),dy=hy+262;
  const fu=q=>{q=(q%1+1)%1;if(q<.5)return [S*(1-4*q),-27,q<.08?-10*(1-q/.08):q>.38?(q-.38)*190:0];const t=(q-.5)*2;return [-S+2*S*(t*t*(3-2*t)),-27-22*Math.sin(Math.PI*t),23*(1-t)*(1-t)-10*t*t*Math.sin(Math.PI*t/2)]};
  const v=fu(ph),n=fu(ph+.5),c=Math.cos(ph*2*Math.PI),P={rl:knick([14,hy],[14+v[0],v[1]],117,118,-1),ll:knick([-10,hy],[-10+n[0],n[1]],117,118,-1),rf:v[2],lf:n[2],dy,lehn:1.5,k:[2,1,1]};
  const mit=a=>{const r={};for(const i of['le','la','re','ra'])if(a[i])r[i]=[a[i][0],a[i][1]+dy];return r};
  if(o.hinten)return h({...HALTUNG.hinten,...P,...mit(HALTUNG.hinten),k:[3,3,o.senk?9:4]});
  // Arme pendeln gegengleich zu den Beinen, Unterarm immer nach vorn gebeugt. rl ist das nahe Bein, L (links im Bild) der nahe Arm:
  // beide gehören zur rechten Körperseite. Der ferne Arm R schwingt kaum zurück, sonst kreuzt er vor der Brust.
  const pendel=(sch,k)=>{const a=k,b=a+.24+.2*Math.max(0,Math.min(1,(k+.4)/.75)),E=[sch[0]+OA*Math.sin(a),sch[1]+dy+OA*Math.cos(a)];return [E,[E[0]+UA*Math.sin(b),E[1]+UA*Math.cos(b)]]};
  const l=pendel(SL,-.1-.27*c),r=pendel(SR,.13+.2*c),L={le:l[0],la:l[1],re:r[0],ra:r[1]};if(o.tasse)Object.assign(L,mit({re:HALTUNG.tasse.re,ra:HALTUNG.tasse.ra}));if(o.tasche)Object.assign(L,mit(TASCHE));if(o.trag)Object.assign(L,mit(HALTUNG.wTrag));if(o.pack)Object.assign(L,mit(HALTUNG.pTrag));if(o.leucht)Object.assign(L,mit({le:TASCHE.le,la:TASCHE.la,re:HALTUNG.daLeucht.re,ra:HALTUNG.daLeucht.ra}));return h({...P,...L,fern:o.tasse||o.trag||o.pack||o.leucht?0:1})}

/* ---------- Röhre mit fester Schraffur ---------- */
class Rohr{
  constructor(p,farbe,saat,falten,zaehne=30,kappe=false){this.kappe=kappe;sd=saat;this.um=el('path',{fill:I,stroke:I,'stroke-width':5,'stroke-linejoin':'round'},p);this.fl=el('path',{fill:farbe},p);this.li=el('path',{fill:'#ffc65a'},p);this.tu=el('path',{fill:I},p);
    this.z=Array.from({length:zaehne},()=>[ab(.75,1.9),ab(-.5,.5)]);this.falten=falten}
  /* p = drei Gelenkpunkte, w = drei Breiten, a..b = sichtbarer Abschnitt */
  zeichne(p,w,a=0,b=1){const kappe=this.kappe, [A,M,E]=p,N=16,P=[],r=.34,X=mix(M,A,r),Y=mix(M,E,r);
    const ort=u=>{if(u<.35)return mix(A,X,u/.35);if(u>.65)return mix(Y,E,(u-.65)/.35);const t=(u-.35)/.3,q=1-t;return [q*q*X[0]+2*q*t*M[0]+t*t*Y[0],q*q*X[1]+2*q*t*M[1]+t*t*Y[1]]};
    const punkt=u=>{const c=ort(u),d1=ort(Math.max(0,u-.02)),d2=ort(Math.min(1,u+.02));let tx=d2[0]-d1[0],ty=d2[1]-d1[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;const br=(u<.5?mix(w[0],w[1],u*2):mix(w[1],w[2],u*2-1))/2*(kappe&&u<.1?Math.sqrt(1-((.1-u)/.1)**2*.92):1);return {c,tx,ty,nx:-ty,ny:tx,br}};
    for(let i=0;i<=N;i++)P.push(punkt(a+(b-a)*i/N));
    const s=(o,k)=>r1(o.c[0]+o.nx*k)+' '+r1(o.c[1]+o.ny*k),g='M'+P.map(o=>s(o,o.br)).join('L')+'L'+P.slice().reverse().map(o=>s(o,-o.br)).join('L')+'Z';
    setz(this.um,'d',g);setz(this.fl,'d',g);
    // Licht kommt von rechts oben; jede Kante bekommt so viel Schwarz, wie sie abgewandt ist
    let tu='',li='';for(const v of[1,-1]){const hell=o=>(o.nx*v*.86-o.ny*v*.5),ti=o=>Math.max(0,-hell(o))*o.br*.62;
      const n=this.z.length;let zz='';if(P.some(o=>ti(o)>.6)){for(let i=n-1;i>=0;i--){const o=punkt(a+(b-a)*(i+.5)/n),t=ti(o),[l,sch]=this.z[i],e=(b-a)*.5/n,o2=punkt(Math.min(b,a+(b-a)*(i+.5)/n+e)),k=v*(o.br-t*.8),sp=v*(o.br-t*(.8+l*.75));zz+='L'+s(o2,v*(o2.br-ti(o2)*.8))+'L'+r1(o.c[0]+o.nx*sp+o.tx*sch*6)+' '+r1(o.c[1]+o.ny*sp+o.ty*sch*6)}
        tu+='M'+P.map(o=>s(o,v*o.br)).join('L')+zz+'Z'}
      if(P.some(o=>hell(o)>.1))li+='M'+P.map(o=>s(o,v*o.br)).join('L')+'L'+P.slice().reverse().map(o=>s(o,v*(o.br-Math.max(0,hell(o))*2.6))).join('L')+'Z'}
    const beug=1-Math.abs(((M[0]-A[0])*(E[0]-M[0])+(M[1]-A[1])*(E[1]-M[1]))/((Math.hypot(M[0]-A[0],M[1]-A[1])*Math.hypot(E[0]-M[0],E[1]-M[1]))||1));
    for(const [u,v,l,d,im]of this.falten){if(u<a||u>b)continue;const o=punkt(u),k=im?1:.45+beug*1.1,x=v*o.br;tu+=T(o.c[0]+o.nx*x,o.c[1]+o.ny*x,o.c[0]+o.nx*x*(1-l*.5)+o.tx*5,o.c[1]+o.ny*x*(1-l*.5)+o.ty*5,o.c[0]+o.nx*x*(1-l)+o.tx*2,o.c[1]+o.ny*x*(1-l)+o.ty*2,d*k,1)}
    setz(this.tu,'d',tu||'M0 0');setz(this.li,'d',li||'M0 0')}
}

/* Rasierschaum in drei Stücken, von unten nach oben weg */
const SCHAUM=['M2 66Q-4 82 8 94Q22 108 42 104Q62 98 60 78Q56 70 46 74Q40 68 30 70Q18 64 14 58Q6 58 2 66Z','M-22 16Q-32 34 -22 54Q-16 72 0 84Q14 84 16 70Q22 58 12 48Q14 36 4 30Q0 14 -10 12Q-18 10 -22 16Z','M34 48Q24 46 20 56Q26 62 36 60Q48 66 58 70Q68 62 64 48Q62 38 54 38Q46 42 42 48Q38 44 34 48Z'];
/* Hände etwas größer als gezeichnet: am Handgelenk genau so breit wie der Unterarm dort */
const HANDMASS=1.16;
/* Die Faust greift nach vorn und unten mit dem Handrücken oben, die Finger liegen darunter (-1). Hängt der Arm oder ist der Unterarm
   angehoben, zeigen die Finger nach vorn oder zum Körper (1). Dazwischen dreht sich die Hand, w = Richtung des Unterarms, 0 = nach unten, 90 = nach vorn */
const griffSeite=w=>{const v=1-2*klemm((w-18)/14,0,1)*klemm((118-w)/16,0,1);return Math.abs(v)<.45?(v<0?-.45:.45):v};
/* Weitere Dinge für die Hand: Abstand x, y und Drehung unten, oben */
const HALTORT={};
class Figur{
  constructor(g){Object.assign(this,{x:470,y:580,dir:1,p:{...STEH},blinz:0,kopf:'ernst',haelt:'',blatt:0});
    const d=el('defs',{},g);d.innerHTML='<radialGradient id="sch"><stop offset="0" stop-color="#050708" stop-opacity=".85"/><stop offset=".6" stop-color="#050708" stop-opacity=".6"/><stop offset="1" stop-color="#050708" stop-opacity="0"/></radialGradient>';
    this.schatten=el('ellipse',{fill:'url(#sch)'},g);this.g=el('g',{id:'fig'},g);
    const G=p=>el('g',{},p),fB=[[.4,1,.9,3],[.45,-1,.8,3],[.5,1,1,3.4],[.55,-1,.9,2.8],[.6,1,.8,2.6],[.9,1,1.1,3,1],[.94,-1,.9,2.6,1],[.97,1,1,2.4,1],[.08,1,.9,3,1],[.14,1,.7,2.4,1]],fA=[[.3,1,.8,2.6],[.36,-1,.8,3],[.42,1,1,3],[.47,-1,.9,2.8],[.52,1,.9,2.6],[.12,1,.6,2,1]];
    this.o1=G(this.g);this.sl=G(this.g);bild('sockeR',this.sl);this.ll=new Rohr(this.g,'#4d4a49',101,fB);this.sr=G(this.g);bild('sockeG',this.sr);this.rl=new Rohr(this.g,'#59554f',202,fB);
    this.o2=G(this.g);this.rumpf=G(this.o2);bild('rumpf',this.rumpf);
    const arm=(saat)=>{const a=G(this.o2),u=G(a);return {g:a,u,ha:new Rohr(u,HAUT,saat,[],16),h:G(u),ae:new Rohr(a,'#e0bf84',saat+1,fA,22,true),um:new Rohr(a,'#e0bf84',saat+2,[],7)}};
    this.k=G(this.o2);this.koepfe={};for(const n in KOEPFE)this.koepfe[n]=bild('k_'+n,this.k);this.hutK=el('g',{transform:'translate(26 -18) rotate(80) scale(2.5)'},this.k);bild('hut',this.hutK);this.schK=SCHAUM.map(d=>el('path',{d,fill:'#f4efdc',stroke:I,'stroke-width':3.4,'stroke-linejoin':'round'},this.k));
    this.maskeG=el('g',{},this.k);this.maskeG.innerHTML=maskeBild();this.L=arm(303);this.D={};this.D.zeitung=G(this.o2);bild('zeitung',this.D.zeitung);this.seite=el('path',{fill:'#cdb37c',stroke:I,'stroke-width':2.4,'stroke-linejoin':'round'},this.D.zeitung);
    this.D.tasse=G(this.o2);bild('tasse',this.D.tasse);this.dampf=el('path',{fill:'#d9cfae',opacity:.6,stroke:I,'stroke-width':.9},this.D.tasse);
    this.D.platte=G(this.o2);bild('platte',this.D.platte);this.D.zettel=G(this.o2);bild('zettel',this.D.zettel);for(const n of["loeffel","streuer","flasche","brief","schluessel","schuessel","foto","hemd","hut","stein0","stein1","stein2","buchzu","buch","pinsel","rasierer","zahn","becher","tuch","lupe","knaeuel","blatt","eisen","stueck","buendel","einzel","zange","stablampe","briefe","album","albumauf","opahut","flachstahl","schraube","handlampe","grillzange","wurst","kanne","rechen",...Object.keys(HALTORT)]){this.D[n]=G(this.o2);bild(n,this.D[n])}
    this.R=arm(404);for(const a of[this.L,this.R]){a.b={};for(const n of['locker','griff','zeig'])a.b[n]=bild(n,a.h)}this.hl='locker';this.hr='locker';this.halte('')}
  hutBauen(){if(this.hutKo)return;this.hutKo={};for(const n in KOEPFE)this.hutKo[n]=bild('h_'+n,this.k);this.kn=''}
  halte(n){this.haelt=n} // sichtbar wird es erst in zeichne, wenn der Ort stimmt
  get s(){return (this.y-250)/350}
  lokal(x,y){return [(x-this.x)/(this.s*this.dir),(y-this.y)/this.s]}
  kopfOrt(){const s=this.s;return [this.x,this.y+(this.p.dy-449)*s]}
  dreh(){const v=this.dv??this.dir,d=this.dir-v;this.dv=Math.abs(d)<.3?this.dir:v+Math.sign(d)*.3;return Math.sign(this.dv||1)*Math.max(.6,Math.abs(this.dv))}
  zeichne(t){if(this.haelt!==this.hz){this.hz=this.haelt;for(const k in this.D)this.D[k].style.display=k===this.haelt?'':'none'}const p=this.p,s=this.s,at=Math.sin(t*1.7)*1.3;
    setz(this.g,'transform',`translate(${r1(this.x)} ${r1(this.y)}) scale(${(s*this.dreh()).toFixed(4)} ${s.toFixed(4)})`);
    setz(this.schatten,'cx',r1(this.x+18*s));setz(this.schatten,'cy',r1(this.y+1));setz(this.schatten,'rx',r1(105*s));setz(this.schatten,'ry',r1(13*s));
    const ob=`translate(0 ${r1(at*.5)}) rotate(${r1(p.lehn)} 0 ${r1(-255+p.dy)}) scale(${(1-.24*p.flach).toFixed(3)} 1)`;setz(this.schatten,'opacity',(1-p.flach).toFixed(2));setz(this.o1,'transform',ob);setz(this.o2,'transform',ob);
    const hi=p.hinten>.5;if(hi!==this.hi){this.hi=hi;if(hi)this.o1.append(this.L.g,this.R.g);else{this.o2.insertBefore(this.L.g,this.D.zeitung);this.o2.append(this.R.g)}this.zv=null}
    const ki=this.haelt=='geschenk'||this.haelt=='paket',bu=ki||this.haelt=='buch'||this.haelt=='albumauf',zv=this.haelt=="zeitung"||bu?1:p.fern>.4&&!this.haelt?2:0; // Beim Gehen schwingt der ferne Arm hinter Körper und Beinen
    if(!hi&&zv!==this.zv){this.zv=zv;if(zv==2)this.o1.append(this.R.g);else if(zv)this.o2.insertBefore(this.R.g,this.D.zeitung);else this.o2.append(this.R.g)}
    // Offenes Buch: liegt vor beiden Armen, nur die Finger greifen an den Rändern darüber. Lange Ärmel enden über der Hand, sonst liegt die Hand vorn.
    const lang=!!this.mantel||this.anzug=='schlaf',ha=(bu?'b':'')+(lang?'l':'')+(this.anzug=='bad'?'n':'');if(ha!==this.hand0){this.hand0=ha;this.L.vorn=this.R.vorn=null}
    const sitzt=p.dy>60?1:0,w=sitzt?[52,50,37]:[53,43,36];this.ll.zeichne(p.ll,w);this.rl.zeichne(p.rl,w);
    setz(this.sl,'transform',`translate(${r1(p.ll[2][0])} ${r1(p.ll[2][1])}) rotate(${r1(p.lf)})`);setz(this.sr,'transform',`translate(${r1(p.rl[2][0])} ${r1(p.rl[2][1])}) rotate(${r1(p.rf)})`);
    setz(this.rumpf,'transform',`translate(0 ${r1(p.dy)})`);
    const A=(a,S,e,z,hand)=>{const kurz=(A,B,l)=>{const d=Math.hypot(B[0]-A[0],B[1]-A[1]);return d>l?mix(A,B,l/d):B},s0=[S[0],S[1]+p.dy],e0=kurz(s0,e,OA+2),q=[s0,e0,kurz(e0,z,UA+2)];a.gel=q;const nahe=Math.hypot(q[2][0]-s0[0],q[2][1]-s0[1])<45&&Math.abs(q[1][0]-s0[0])>45,vorn=nahe?2:q[2][1]<q[1][1]-4?1:0;if(vorn!==a.vorn){a.vorn=vorn;if(lang)a.u.prepend(a.h);else a.u.append(a.h);if(vorn==1)a.g.insertBefore(a.u,a.um.um);else a.g.prepend(a.u);if(bu)this.o2.append(a.h);else if(vorn==2||this.anzug=='bad')a.g.append(a.h)}a.ha.zeichne(q,this.mantel||this.anzug=='schlaf'?[38,34,25]:[30,27,13.6],.5,1);a.ae.zeichne(q,this.anzug=='bad'?[34,28,13.6]:[36,33,29],0,this.anzug=='bad'?1:.6);a.um.zeichne(q,[40,36,32],.5,.62);
      const l=Math.hypot(q[2][0]-q[1][0],q[2][1]-q[1][1])||1,ux=(q[2][0]-q[1][0])/l,uy=(q[2][1]-q[1][1])/l;setz(a.h,'transform',`translate(${r1(q[2][0]+ux*3)} ${r1(q[2][1]+uy*3)}) rotate(${r1(Math.atan2(uy,ux)*180/Math.PI-90)}) scale(${(HANDMASS*(hand=='griff'?griffSeite(Math.atan2(ux,uy)*180/Math.PI):1)).toFixed(3)} ${HANDMASS})`);if(ki)setz(a.h,'transform',a==this.L?`translate(${r1(q[2][0]-5)} ${r1(q[2][1]+8)}) rotate(-142) scale(${-HANDMASS} ${HANDMASS})`:`translate(${r1(q[2][0]+5)} ${r1(q[2][1]+8)}) rotate(142) scale(${HANDMASS})`);else if(bu)setz(a.h,'transform',a==this.L?`translate(${r1(q[2][0]-1)} ${r1(q[2][1]+4)}) rotate(152) scale(${-HANDMASS} ${HANDMASS})`:`translate(${r1(q[2][0]+1)} ${r1(q[2][1]+4)}) rotate(208) scale(${HANDMASS})`);for(const n in a.b)a.b[n].style.display=n===hand?'':'none';return [q[2][0]+ux*15,q[2][1]+uy*15]};
    const tief=!sitzt&&!hi&&Math.hypot(p.la[0]+36,p.la[1]-p.dy+248)<9; // Hand steckt in der Tasche
    this.L.h.style.display=tief?'none':'';this.R.h.style.display=!sitzt&&!hi&&!this.haelt&&this.hr=='locker'&&Math.hypot(p.ra[0]-46,p.ra[1]-p.dy+248)<9?'none':'';A(this.L,SL,p.le,p.la,this.hl);const f=A(this.R,SR,p.re,p.ra,this.hr);
    if(this.haelt=='tasse'){setz(this.D.tasse,'transform',`translate(${r1(f[0]+5)} ${r1(f[1]-5)}) rotate(${r1(klemm((-350-p.ra[1])*.7,0,24)*-1)})`);const q=i=>Math.sin(t*1.6+i*1.1)*(3+i*1.7);let l='M-2 -18',r='';for(let i=1;i<=6;i++){l+=`L${r1(q(i)-3.6+i*.5)} ${-18-i*13}`;r=`L${r1(q(i)+3.6-i*.4)} ${-18-i*13}`+r}setz(this.dampf,'d',l+r+'L2 -18Z')}
    if(this.haelt=='zeitung'){setz(this.D.zeitung,'transform',`translate(${r1((p.la[0]+p.ra[0])/2)} ${r1((p.la[1]+p.ra[1])/2-22)})`);const b=this.blatt;this.seite.style.display=b>0&&b<1?'':'none';if(b>0&&b<1){const c=Math.cos(b*Math.PI),u=Math.sin(b*Math.PI);setz(this.seite,'d',`M0 -44Q${r1(42*c)} ${r1(-50-u*14)} ${r1(84*c)} ${r1(-54-u*20)}V${r1(46-u*14)}Q${r1(42*c)} ${r1(52-u*8)} 0 58Z`)}}
    if(this.haelt=='platte')setz(this.D.platte,'transform',`translate(${r1(f[0]+8)} ${r1(f[1]-10)})`);
    {const n=this.haelt,D={zettel:[8,-10,0,0],loeffel:[2,2,0,117],streuer:[5,4,this.kippe||0,this.kippe||0],flasche:[6,-6,0,-40],brief:[9,-6,-8,-8],schluessel:[3,4,0,0],schuessel:[14,-4,0,0],foto:[10,-12,0,0],hemd:[2,2,-p.lehn,-p.lehn],hut:[6,6,-p.lehn,-p.lehn],stein0:[6,4,-p.lehn,-p.lehn],stein1:[6,4,-p.lehn,-p.lehn],stein2:[6,4,-p.lehn,-p.lehn],buchzu:[8,-14,8,8],buch:[-40,-16,0,0],pinsel:[-2,-4,0,0],rasierer:[-2,-4,0,0],zahn:[0,5,0,0],becher:[5,-6,0,-40],tuch:[-16,-26,0,0],lupe:[-2,2,this.kippe||0,this.kippe||0],knaeuel:[4,2,0,0],blatt:[6,-14,-4,-4],eisen:[2,8,-p.lehn,-p.lehn],stueck:[4,10,-p.lehn,-p.lehn],buendel:[-22,-8,-p.lehn,-p.lehn],einzel:[4,4,-p.lehn,-p.lehn],zange:[2,2,this.kippe||0,this.kippe||0],stablampe:[2,0,this.kippe||0,this.kippe||0],briefe:[6,-6,-p.lehn,-p.lehn],album:[4,-6,-p.lehn,-p.lehn],albumauf:[-40,-18,0,0],opahut:[6,2,-p.lehn,-p.lehn],flachstahl:[2,0,-p.lehn,-p.lehn],schraube:[8,2,-p.lehn,-p.lehn],handlampe:[2,0,8,8],grillzange:[2,0,14,14],wurst:[4,0,-p.lehn,-p.lehn-20],kanne:[0,2,(this.kippe||0)-p.lehn,(this.kippe||0)-p.lehn]}[n]||(typeof HALTORT[n]=="function"?HALTORT[n](p):HALTORT[n]);if(ki)setz(this.D[n],'transform',`translate(${r1((p.la[0]+p.ra[0])/2)} ${r1((p.la[1]+p.ra[1])/2+18)}) rotate(${r1(-p.lehn)})`);else if(bu)setz(this.D[n],'transform',`translate(${r1((p.la[0]+p.ra[0])/2)} ${r1((p.la[1]+p.ra[1])/2-(n=='buch'?12:14))})`);else if(D)setz(this.D[n],'transform',`translate(${r1(f[0]+D[0])} ${r1(f[1]+D[1])}) rotate(${r1(mix(D[2],D[3],klemm((-300-p.ra[1]+(p.dy>60?p.dy:0))/65,0,1)))})`)}
    this.hutK.style.display=this.hutAuf?'':'none';const mk=!!this.maske;if(mk!==this.mk0){this.mk0=mk;this.maskeG.style.display=mk?'':'none'}if((this.schaum||0)!==this.sz){this.sz=this.schaum||0;this.schK.forEach((e,i)=>e.style.display=i<(this.schaum||0)?'':'none')}setz(this.k,'transform',`translate(${r1(p.k[0]-1)} ${r1(-408+p.k[1]+p.dy)}) rotate(${r1(p.k[2])}) translate(0 -41) scale(.385)`);
    const n=this.blinz>0&&!KOEPFE[this.kopf].lid?(this.kopf=='laechelt'?'laechelzu':'zu'):this.kopf;const kh=!!(this.hutT&&this.hutKo),nk=n+kh;if(nk!==this.kn){this.kn=nk;for(const k in this.koepfe)this.koepfe[k].style.display=k===n&&!kh?'':'none';if(this.hutKo)for(const k in this.hutKo)this.hutKo[k].style.display=k===n&&kh?'':'none'}}
}
