/* Bad: Raum, Spiegel, Wanne, Dusche und die Szenen BA1 bis BA5. Ergänzt RAEUME, MALER und die Klasse Film. */
RAEUME.bad={b:1500,name:'Bad',lampe:[530,128],fenster:[765,200],scheibe:600,tueren:[{nach:'flur',x:70,b:150,l:1}]};
MALER.bad=z=>badezimmer(z);
const VH={l:1012,r:1230,auf:1192,o:102,u:474},WX=702; // Duschvorhang, Sitzplatz in der Wanne
function wannenFront(){sd=41;return K('M632 480Q624 494 634 500H648Q656 492 652 480Z M876 480Q880 492 888 500H902Q908 492 896 480Z','#b98a3c',{w:2.2,rand:[-2,1.4]})+K('M618 422H908Q904 478 856 485H670Q624 478 618 422Z','#d8d2b4',{w:2.8,rand:[-3,2.6],innen:tusche([zacken([[618,424],[632,464],[672,486]],[1,-.2],20,4.4,3.6),zacken([[672,485],[856,485]],[.1,-1],8,5,3),zacken([[618,424],[908,424]],[.1,1],7,5,2.8)])})+K('M612 410H914Q922 410 922 417T914 425H612Q604 425 604 417T612 410Z','#ece6c8',{w:2.6,rand:[-2,2.6]})}
function badezimmer(z){return blatt('bad',z,53,(B,D)=>{let h=`<rect width="${B}" height="170" fill="#48696a"/>`,t='';const q=()=>ab(-.7,.7);
    for(let y=6;y<160;y+=15)for(let x=4;x<B;x+=26){const e=D(x,y)+ab(-.12,.12),n=Math.max(0,Math.round((e-.14)*7));for(let k=0;k<n;k++){const a=x+ab(-8,20),b=y+ab(-6,10);t+=T(a,b,a+9,b+4,a+ab(12,24),b+ab(5,11),ab(.9,1.4)+e*2)}}
    for(let r=0;r<8;r++)for(let c=0;c<B/34;c++){const x=c*34,y=182+r*32,e=D(x+17,y+14)+ab(-.1,.1);h+=`<path d="M${n1(x+1+q())} ${n1(y+1+q())}H${n1(x+33+q())}V${n1(y+31+q())}H${n1(x+1+q())}Z" fill="${['#c3cbb2','#b7c1a8','#ccd3bb','#adb9a2'][Math.floor(rnd()*4)]}"/>`;t+=T(x+1,y+31,x+17,y+31.6+q(),x+34,y+31,1.1+e*2.2)+T(x+1,y+1,x+1.4,y+16,x+1,y+31,1.1+e*2);const n=Math.max(0,Math.round((e-.22)*10));for(let k=0;k<n;k++){const a=x+ab(2,18),b=y+ab(3,26);t+=T(a,b,a+7,b+q()*2,a+ab(10,20),b+q()*2,ab(1,1.5)+e*2)}if(e<.4&&rnd()<.22)t+=T(x+7,y+ab(8,12),x+12,y+7,x+19,y+ab(5,9),1)}
    h+=`<rect y="168" width="${B}" height="14" fill="#2c4244"/>`;t+=T(0,168,B/2,168.8,B,168,2.4)+T(0,182,B/2,182.6,B,182,2.4);
    return [h,t]},{b:46,f:['#cfc9ac','#33474a']},(p,{z,N,tag,grp})=>{
    // Handtuchring links vom Spiegel
    p(K('M250 238H286V244H250Z','#b98a3c',{licht:0,w:2}));
    // Spiegel, Lampe darüber, Ablage
    p(tusche(R(350,118,106,166)),K(R(344,112,112,164),'#8a5a2c',{w:2.8,rand:[-3,2.6],innen:tusche(zacken([[346,114],[346,274]],[1,0],16,3.4,2.6))}),K(R(353,121,94,146),N?'#22343a':'#7d9894',{w:2,innen:tusche([T(362,206,384,160,410,130,3),T(374,216,396,174,422,138,2)],'#d6e4de',.35)}));
    p(tusche(R(346,300,112,8)),K(R(342,292,116,9),'#d8d2b4',{w:2.2,rand:[0,2.4]}));
    // Waschbecken auf Säule
    p(tusche('M352 466Q400 456 456 466V474H352Z'),K('M382 352H420L426 464H376Z','#d8d2b4',{w:2.6,rand:[-3,2],innen:tusche(zacken([[381,354],[376,464]],[1,0],20,3.8,3.4))}),K('M344 332H458Q456 362 424 368H380Q346 362 344 332Z','#e4dec0',{w:2.8,rand:[-3,2.4],innen:tusche([zacken([[344,334],[352,356],[382,368]],[1,-.2],16,3.8,3),zacken([[346,340],[456,340]],[.1,1],7,4,2.4)])}),K('M340 326H462Q466 332 460 337H342Q336 332 340 326Z','#f0ead0',{w:2.4,rand:[-1.6,2.2]}));
    p(K('M424 326V312Q424 304 414 304H402V311H410Q416 311 416 318V326Z','#c9a45a',{w:2,rand:[-1.6,1.4]}),K('M430 316H444V322H440V327H434V322H430Z','#c9a45a',{w:1.8}));
    // Hocker
    p(tusche('M508 476Q548 468 594 476V482H508Z'),K('M520 412H582L578 424H524Z','#8a5a2c',{w:2.4,rand:[-2,3]}));for(const [a,b]of[[526,518],[574,582]])p(K(`M${a-4} 424H${a+5}L${b+4} 476H${b-3}Z`,'#6b431f',{w:2,rand:[-1.8,0]}));p(tusche(T(524,454,550,455,578,454,4)));
    // Fenster über der Wanne
    grp(600,p=>p(fensterBild(N,tag)));
    // Pflanze auf der Fensterbank
    p(K('M868 336L872 354H892L896 336Z','#a5532a',{w:2,rand:[-2,1.4]}),K('M882 338Q862 330 858 306Q876 312 881 330Q876 306 886 290Q896 308 886 332Q894 312 908 312Q904 332 882 338Z','#5c7446',{w:2,rand:[-1.6,1.4]}));
    // Wanne
    p(tusche('M612 500Q760 486 926 500V508H612Z'),K('M888 400V376Q888 366 878 366H866V374H876Q880 374 880 380V412H888Z','#c9a45a',{w:2,rand:[-1.6,1.4]}),K('M892 398H908V404H903V412H897V404H892Z','#c9a45a',{w:1.8}),wannenFront());
    // Dusche
    p(`<path d="${R(1006,98,230,380)}" fill="#16282b" opacity=".28"/>`,tusche([schraff(1010,186,222,280,1.57,16,1.4,46),zacken([[1236,100],[1236,470]],[-1,.05],20,5,4)]));
    p(K('M1206 300V128Q1206 116 1194 116H1172V124H1190Q1198 124 1198 132V300Z','#c9a45a',{w:2,rand:[-1.6,1.4]}),K('M1156 142Q1156 124 1172 124T1188 142Z','#c9a45a',{w:2.2,rand:[-1.8,1.6]}),K('M1190 296H1214V310H1190Z','#c9a45a',{w:2}),K('M1182 299a6 6 0 1 0 .1 0Z','#a5341e',{licht:0,w:1.8}));
    p(tusche('M996 496Q1120 488 1250 496V502H996Z'),K('M1002 476H1240L1246 496H996Z','#ece6c8',{w:2.6,rand:[-2.4,3],innen:tusche(zacken([[1000,480],[1242,480]],[.1,1],8,3.4,2.6))}),K('M1000 94H1242V101H1000Z','#c9a45a',{w:2,rand:[0,2]}));
    // Toilette mit Rolle und Bild
    p(tusche('M1316 484Q1370 474 1436 484V492H1316Z'),K('M1386 300H1436V384H1386Z','#e4dec0',{w:2.6,rand:[-2.6,2.2],innen:tusche(zacken([[1387,302],[1387,382]],[1,0],14,3.6,3))}),K('M1382 292H1440V302H1382Z','#f0ead0',{w:2.2,rand:[-1.4,2]}),K('M1340 402H1430L1424 440Q1418 456 1416 484H1356Q1358 456 1348 440Z','#d8d2b4',{w:2.6,rand:[-3,2.4],innen:tusche([zacken([[1341,404],[1350,442],[1358,482]],[1,0],16,4,3.4),zacken([[1342,408],[1430,408]],[.1,1],7,4,2.6)])}),K('M1334 390H1434V402H1334Q1328 396 1334 390Z','#8a5a2c',{w:2.4,rand:[-1.6,2.6]}));
    p(K('M1296 344a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z M1322 344H1322V376H1312V354Z','#ece6c8',{w:2,rand:[-1.8,1.6],innen:`<circle cx="1309" cy="344" r="4" fill="${I}"/>`}));
    p(tusche(R(1366,190,72,60)),K(R(1360,184,72,60),'#7a4a22',{w:2.4,rand:[-2,2]}),K(R(1367,191,58,46),'#9fb3a4',{w:1.6,innen:'<path d="M1367 222Q1382 216 1396 222T1425 220V237H1367Z" fill="#3f5a5c"/><path d="M1384 220L1388 208H1406L1412 220Z" fill="#a5341e"/><path d="M1396 208V197" stroke="#07090c" stroke-width="2"/>'}));
    p(pendel(z,RAEUME.bad.lampe))})}

/* ---------- Teile und Haltungen ---------- */
Object.assign(TEILE,{
  pinsel:{box:[-22,-26,34,38],d:()=>{sd=21;return K('M5 8L-2 -2L-8 3L-1 12Q4 13 5 8Z','#8a3a20',{licht:0,w:1.8})+K('M-3 -3L-8 -14Q-16 -14 -17 -5L-8 3Z','#e9dcb4',{licht:0,w:1.8,innen:tusche([T(-5,-1,-9,-6,-12,-11,1.4),T(-7,1,-11,-4,-15,-7,1.4)])})}},
  rasierer:{box:[-24,-20,38,34],d:()=>{sd=22;return K('M8 7L-8 -7L-11 -4L4 10Z','#c9a45a',{licht:0,w:1.7})+K('M-6 -13L-16 -2L-12 1L-2 -9Z','#cfd6cc',{licht:0,w:1.7})}},
  zahn:{box:[-44,-14,58,24],d:()=>{sd=23;return K('M9 3L-35 -3L-35 -6L9 -1Z','#a5341e',{licht:0,w:1.6})+K('M-37 -11H-26V-4L-37 -5Z','#f0ead0',{licht:0,w:1.4})}},
  becher:{box:[-14,-16,28,34],d:()=>{sd=24;return K('M-9 -12H9L7 13H-7Z','#4f7f86',{licht:0,w:2,rand:[-2,1.6],innen:tusche(zacken([[-9,-10],[-7,13]],[1,0],7,3,2.4))})}},
  tuch:{box:[-24,-10,48,74],d:()=>{sd=25;return K('M-16 -4Q0 -9 16 -4L19 54Q8 60 0 54T-19 55Z','#b0563a',{licht:0,w:2.2,rand:[-2.6,2],innen:tusche([zacken([[-16,-2],[-19,54]],[1,0],14,3.8,3),T(-4,-4,-6,24,-4,52,3),T(6,-4,8,22,6,50,2.4)])+'<path d="M-18 40Q0 46 18 40V46Q0 52 -18 46Z" fill="#e6d8ae"/>'})}}});
Object.assign(HALTUNG,{
  wange:h({k:[1,1,-2],...TASCHE,re:[92,-333],ra:[52,-404]}),kinnR:h({k:[0,0,-9],...TASCHE,re:[90,-328],ra:[48,-398]}),
  putzt:h({k:[1,1,2],...TASCHE,re:[95,-338],ra:[54,-407]}),tuchG:h({k:[2,3,8],le:[-66,-318],la:[14,-338],re:[94,-345],ra:[50,-412]}),
  haareW:h({k:[1,1,6],le:[-98,-441],la:[-30,-483],re:[106,-441],ra:[38,-483]}),
  wasch:h({k:[4,5,10],lehn:4,le:[-2,-345],la:[18,-420],re:[92,-345],ra:[47,-412]})});
const WSITZ=h({dy:172,lehn:-9,k:[3,3,6],le:[-62,-145],la:[-40,-70],re:[72,-144],ra:[98,-182],ll:[[-18,-90],[62,-175],[130,-80]],rl:[[23,-90],[100,-178],[172,-86]]});
HALTUNG.wSitz=WSITZ;HALTUNG.wLies=h({k:[4,3,12],le:[-60,-144],la:[-42,-172],re:[72,-143],ra:[58,-172]},WSITZ);
Object.assign(NAMEN,{duschen:'Unter der Dusche',waschen:'Kaltes Wasser ins Gesicht',rasieren:'Nassrasur',zaehne:'Zähne putzen',wanne:'Lesen in der Wanne',bad:'Er geht ins Bad'});
Object.assign(ORT,{duschen:'bad',waschen:'bad',rasieren:'bad',zaehne:'bad',wanne:'bad'});
const ABLAGE={becher:[368,279],pinsel:[392,280],rasierer:[414,282],zahn:[438,284]};

Object.assign(Film.prototype,{
  badBauen(){const q=(g,k)=>g.querySelector(`[data-${k}]`);this.wan=0;this.du=0;this.vh=0;this.schat=0;this.dunst=0;
    this.gQ=el('g',{});this.svg.insertBefore(this.gQ,this.gF);this.gQ.innerHTML='<g data-t></g><g data-a></g><path data-s fill="#cfe0dc" stroke="#07090c" stroke-width="1.2"/><g data-b></g><g data-e></g>';this.qT=q(this.gQ,'t');this.qS=q(this.gQ,'s');this.qB=q(this.gQ,'b');this.qE=q(this.gQ,'e');this.qA={};
    this.qT.setAttribute('transform','translate(268 246) scale(1.15)');bild('tuch',this.qT);for(const n in ABLAGE){const g=el('g',{transform:`translate(${ABLAGE[n]}) rotate(${{pinsel:40,rasierer:52,zahn:64,becher:0}[n]}) scale(.8)`},q(this.gQ,'a'));bild(n,g);this.qA[n]=g}
    this.qB.setAttribute('transform','translate(550 407) rotate(84) scale(.8)');bild('buchzu',this.qB);
    sd=44;this.qE.innerHTML=K('M-17 -4Q-20 -16 -10 -15Q-4 -14 0 -16Q-6 -32 8 -32Q20 -30 15 -16Q22 -8 14 0H-10Q-16 0 -17 -4Z','#e0b03c',{licht:0,w:2,rand:[-2,1.6],innen:tusche(T(-10,-10,-3,-5,6,-9,2.4))})+K('M3 -25Q-8 -26 -9 -21Q-4 -18 4 -20Z','#c4562a',{licht:0,w:1.6})+`<circle cx="8" cy="-26" r="2" fill="${I}"/>`;this.ente(0);
    // Wannenrand vor der Figur
    const W=wannenFront();this.gW2=el('g',{});this.gF.after(this.gW2);this.gW2.innerHTML=W;this.gW2.style.display='none';
    // Vorhang mit Wasser, Hemd über der Stange und Dampf
    this.gVh=el('g',{});this.gF.before(this.gVh);this.gVh.innerHTML=`<clipPath id="vhc"><path d="${R(VH.l,VH.o,VH.r-VH.l,VH.u-VH.o-6)}"/></clipPath><g data-v></g><path data-w clip-path="url(#vhc)" fill="none" stroke="#eef4e4" stroke-width="2" opacity="0"/>`;this.vV=q(this.gVh,'v');this.vW=q(this.gVh,'w');this.vH=el('g',{transform:'translate(1036 100) scale(.95)'});this.vH.style.display='none';bild('hemd',this.vH);this.gDa=el('path',{fill:'#d9e0cc',opacity:.4});this.gW2.after(this.vH);this.gVh.after(this.gDa);this.strahl=0;this.hahn=0;this.vorhang()},
  ente(w){this.ew=w;this.qE.setAttribute('transform',`translate(850 411) rotate(${r1(w)})`)},
  vorhang(){const k=this.vh.toFixed(3);if(k===this.vk)return;this.vk=k;const {l,r,auf,o,u}=VH,e=mix(auf,l,this.vh),n=9,b=(r-e)/n;let a=`M${r1(e)} ${o}H${r}V${u-3}`,t='',s='';for(let i=n;i>0;i--)a+=`Q${r1(e+(i-.5)*b)} ${u+7} ${r1(e+(i-1)*b)} ${u-3}`;
    for(let i=0;i<n;i++){const x=e+i*b;t+=T(x+b*.12,o,x+b*.05,(o+u)/2,x+b*.1,u-2,Math.min(6,b*.3))+T(x+b*.62,o+4,x+b*.55,(o+u)/2-40,x+b*.6,o+190,Math.min(3,b*.16));s+=`<path d="M${r1(x+b*.3)} ${o}L${r1(x+b*.28)} ${u}H${r1(x+b*.5)}L${r1(x+b*.5)} ${o}Z" fill="#dfe2c6" opacity=".7"/><circle cx="${r1(x+b*.5)}" cy="${o-3}" r="3.4" fill="none" stroke="${I}" stroke-width="1.8"/>`}
    this.vV.innerHTML=`<path d="${a}Z" fill="#a9b8a2" stroke="${I}" stroke-width="3" stroke-linejoin="round"/>${s}<path d="${R(e,o+26,r-e,9)}" fill="#8e4a30" opacity=".85"/><path d="${t}" fill="${I}"/>`},
  /* Wo der Vorhang liegt: 0 er steht davor, 1 er steht dahinter, 2 nur sein Schatten ist zu sehen */
  dusche(n){this.du=n;if(n==1)this.gF.after(this.gVh);else this.gF.before(this.gVh);const s=this.gF.style;s.filter=n==2?'brightness(0)':'';s.opacity=n==2?this.schat:'';if(n==2)this.gF.setAttribute('clip-path','url(#vhc)');else this.gF.removeAttribute('clip-path')},
  badSchritt(){if(this.r!='bad')return;const f=this.f,t=this.t,n=f.haelt;for(const k in this.qA)setz(this.qA[k],'display',n==k?'none':'inline');setz(this.qT,'display',n=='tuch'?'none':'inline');setz(this.qB,'display',this.buchWeg?'none':'inline');
    if(this.du==2)this.gF.style.opacity=this.schat.toFixed(3);this.vorhang();
    let d='M0 0';if(this.hahn>0){const w=2.2*this.hahn+Math.sin(t*23)*.4;d=`M${r1(405-w)} 311L${r1(404.6-w*.8+Math.sin(t*17)*.5)} 331H${r1(405.4+w*.8)}L${r1(405+w)} 311Z`}setz(this.qS,'d',d);
    if(this.strahl>0){let a='';for(let i=0;i<26;i++){const u=(t*2.6+i*.618)%1,x=1160+(i%9)*3.4,z=(i*37%100)/100,y=146+u*330;a+=`M${r1(x+(z-.6)*u*110)} ${r1(y)}l${r1((z-.6)*9)} 26`}setz(this.vW,'d',a);setz(this.vW,'opacity',(this.strahl*.55).toFixed(2))}else setz(this.vW,'opacity','0');
    if(this.dunst>0){this.dunst=Math.max(0,this.dunst-.0002);let a='';if(this.strahl>0||this.dunst>.9)for(let i=0;i<9;i++){const u=(t*.16+i/9)%1,x=1050+i*21+Math.sin(t*.7+i*2)*9,y=96-u*70,r=(9+u*22)*Math.min(1,(1-u)*3,u*5)*this.dunst;a+=`M${r1(x-r)} ${r1(y)}a${r1(r)} ${r1(r*.7)} 0 1 0 ${r1(2*r)} 0a${r1(r)} ${r1(r*.7)} 0 1 0 ${r1(-2*r)} 0Z`}setz(this.gDa,'d',a||'M0 0')}else setz(this.gDa,'d','M0 0');setz(this.sNebel,'opacity',(this.dunst*.62).toFixed(2))},
  async bad(){await this.nach('bad');if(this.melde)this.melde(NAMEN.pause,'pause');await this.pause()},
  /* Beide Hände an eine Stelle vor ihm */
  beidePose(x,y,k=8){const p=this.greifPose(x,y),z=[p.ra[0]-22,p.ra[1]+5],q=knick([SL[0],SL[1]+p.dy],z,OA,UA,1);return {...p,le:q[1],la:q[2],k:[3,3,k]}},
  async ansBecken(){const f=this.f;await this.geh(300,506);f.dir=1;this.nah(this.handy?1.2:1.45);this.gesicht('rechts')},
  async wasser(an){const f=this.f;f.hr='griff';await this.greif(436,316,.7);await this.tween(.3,q=>{this.hahn=an?q:1-q})},
  async abtrocknen(){const f=this.f;f.hl=f.hr='locker';await this.geh(338,514);f.dir=-1;f.hr='griff';await this.greif(266,258,.8);f.halte('tuch');await this.haltung('tasse',.5);await this.geh(300,506,{tasse:1});f.dir=1;this.gesicht('zu');await this.haltung('tuchG',.8);const H=HALTUNG.tuchG;await this.tween(2,q=>{const b=Math.sin(q*Math.PI*6)*4;f.p={...H,ra:[H.ra[0]+b*.5,H.ra[1]+b],k:[2,3,8+b*.6]}},gleich)},
  async tuchWeg(){const f=this.f;await this.haltung('tasse',.6);await this.geh(338,514,{tasse:1});f.dir=-1;await this.greif(266,258,.8);f.halte('');f.hr='locker';await this.haltung('steh',.7)},

  async waschen(){const f=this.f; // BA2
    await this.ansBecken();await this.warte(.6);await this.wasser(1);f.hl=f.hr='griff';
    for(let i=0;i<2;i++){this.gesicht('runter');await this.haltung(this.beidePose(400,318,14),.8);await this.warte(.8);this.gesicht('zu');await this.haltung('wasch',.8);const p0=f.p;await this.tween(1.1,q=>{const b=Math.sin(q*Math.PI*4)*4;f.p={...p0,ra:[p0.ra[0],p0.ra[1]+b],la:[p0.la[0],p0.la[1]+b]}},gleich)}
    await this.wasser(0);f.hl=f.hr='locker';this.gesicht('runter');await this.haltung(this.beidePose(392,326,6),.8);await this.warte(1.4);this.gesicht('rechts');await this.haltung({...f.p,k:[1,0,-3]},.8);await this.warte(3);this.gesicht('halb');await this.warte(1.6);this.gesicht('ernst');await this.warte(2.2);
    await this.abtrocknen();this.gesicht('ernst');this.nah(1);await this.tuchWeg()},

  async rasieren(){const f=this.f; // BA3
    await this.ansBecken();f.hr='griff';await this.greif(...ABLAGE.pinsel,.8);f.halte('pinsel');await this.warte(.2);this.gesicht('runter');await this.greif(404,318,.7);const g=f.p;await this.tween(1.2,q=>{const a=q*Math.PI*6;f.p={...g,ra:[g.ra[0]+Math.sin(a)*4,g.ra[1]+Math.cos(a)*2-2]}},gleich);
    this.gesicht('rechts');await this.haltung('wange',.9);const W=HALTUNG.wange;await this.tween(3.4,q=>{const a=q*Math.PI*10;f.schaum=Math.min(3,Math.ceil(q*3.3));f.p={...W,ra:[W.ra[0]+Math.sin(a)*5-8,W.ra[1]+Math.cos(a)*5+q*8]}},gleich);f.schaum=3;
    await this.greif(...ABLAGE.pinsel,.8);f.halte('');await this.greif(...ABLAGE.rasierer,.4);f.halte('rasierer');
    for(let i=0;i<3;i++){this.gesicht(i==2?'hoch':'rechts');const H=HALTUNG[i==2?'kinnR':'wange'];await this.haltung(H,.8);await this.warte(.3);await this.tween(1.5,q=>{f.p={...H,ra:[H.ra[0]-3+q*3,H.ra[1]-3+q*(i==2?-8:17)]};if(q>.55)f.schaum=2-i});await this.warte(.4);if(i<2){this.gesicht('runter');await this.greif(402,318,.7);const p=f.p;await this.tween(.5,q=>{f.p={...p,ra:[p.ra[0]+Math.sin(q*Math.PI*4)*3,p.ra[1]]}},gleich)}}
    f.schaum=0;await this.greif(...ABLAGE.rasierer,.8);f.halte('');await this.abtrocknen();await this.tuchWeg();f.dir=1;this.gesicht('halb');await this.haltung('kinn',.8);await this.warte(1.6);this.gesicht('laechelt');await this.warte(1.4);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.7)},

  async zaehne(){const f=this.f; // BA4
    await this.ansBecken();f.hr='griff';await this.greif(...ABLAGE.zahn,.8);f.halte('zahn');const Z=HALTUNG.putzt;await this.haltung('putzt',.9);
    for(let i=0;i<3;i++){this.gesicht(['rechts','halb','ernst'][i]);await this.tween(2.4,q=>{const b=Math.sin(q*Math.PI*14);f.p={...Z,ra:[Z.ra[0]+b*4,Z.ra[1]+b],re:[Z.re[0]+b*1.6,Z.re[1]],k:[1,1,2+b*.5]}},gleich);await this.warte(.5)}
    await this.greif(...ABLAGE.zahn,.8);f.halte('');await this.greif(...ABLAGE.becher,.5);f.halte('becher');await this.haltung('trink',.8);this.gesicht('zu');await this.warte(1.2);await this.haltung('tasse',.6);await this.greif(...ABLAGE.becher,.7);f.halte('');f.hr='locker';this.gesicht('runter');await this.haltung(this.beidePose(396,326,20),.8);await this.warte(1.3);this.gesicht('laechelt');await this.haltung(h({...TASCHE,k:[1,0,-2]}),.8);await this.warte(1.8);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.6)},

  async duschen(){const f=this.f; // BA1
    await this.geh(985,512);await this.geh(1134,487);this.dusche(1);f.dir=1;f.hr='griff';await this.greif(1196,264,.8);await this.tween(1.3,q=>{this.vh=q;f.p=this.greifPose(Math.max(1160,mix(1196,1012,q)),264)});f.hr='locker';f.p=h({});this.schat=0;this.dusche(2);this.neben(this.tween(.6,q=>{this.schat=.5*q}));await this.warte(.8);
    await this.haltung('brust',.8);await this.warte(.6);await this.haltung('streck',.9);this.vH.style.display='';await this.haltung('steh',.8);await this.greif(1186,304,.7);this.neben(this.tween(1,q=>{this.strahl=q;this.dunst=Math.max(this.dunst,q)}));await this.haltung('steh',.6);await this.haltung(h({k:[-2,0,-14]}),.8);await this.warte(2);
    const H=HALTUNG.haareW;for(let i=0;i<2;i++){await this.haltung('haareW',.9);await this.tween(2.6,q=>{const b=Math.sin(q*Math.PI*8)*5;f.p={...H,la:[H.la[0]+b,H.la[1]+Math.abs(b)*.5],ra:[H.ra[0]+b,H.ra[1]+Math.abs(b)*.5]}},gleich);await this.haltung(h({k:[-2,0,-12]}),.9);await this.warte(1.6)}
    await this.haltung(h({k:[4,4,12]}),.6);await this.warte(2);await this.greif(1186,304,.7);await this.tween(.6,q=>{this.strahl=1-q});await this.haltung('streck',.9);this.vH.style.display='none';await this.haltung('brust',.8);await this.warte(.8);await this.haltung('steh',.6);await this.ausDusche();this.gesicht('zu');await this.haltung('stirn',.8);await this.warte(1);this.gesicht('ernst');await this.haltung('steh',.6)},
  async ausDusche(){const f=this.f;if(this.strahl>0){const s=this.strahl;await this.tween(.4,q=>{this.strahl=s*(1-q)})}this.vH.style.display='none';if(this.du==2){const s=this.schat;await this.tween(.35,q=>{this.schat=s*(1-q)});this.dusche(1)}f.p=this.vh>.9?h({}):f.p;f.dir=1;const v=this.vh;if(v>0)await this.tween(.9*v+.1,q=>{this.vh=v*(1-q)});await this.geh(985,512);this.dusche(0)}
});
/* Vor jedem Weg erst aus Wanne oder Dusche heraus */
const aufrechtVorB=Film.prototype.aufrecht,ruheVorB=Film.prototype.ruhe;
Film.prototype.aufrecht=async function(){if((this.wan||this.du)&&!this.steigt){this.steigt=true;try{if(this.wan)await this.ausWanne();if(this.du)await this.ausDusche()}finally{this.steigt=false}}return aufrechtVorB.call(this)};
Film.prototype.ruhe=function(){ruheVorB.call(this);if(!this.gQ)return;this.f.schaum=0;this.buchWeg=false;if(this.hahn>0){const s=this.hahn;this.neben(this.tween(.4,q=>{this.hahn=s*(1-q)}))}};
