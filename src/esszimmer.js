/* Esszimmer: Raum, Dinge auf dem Tisch, Schachspiel, Wanduhr und die Szenen ES1, ES2, ES6. Ergänzt RAEUME, MALER und die Klasse Film. */
RAEUME.ess={b:1500,name:'Esszimmer',lampe:[824,190],fenster:[1299,200],scheibe:1134,tueren:[{nach:'flur',x:70,b:150,l:1}]};
MALER.ess=z=>esszimmer(z);
const SITZL=640,SITZR=1008,TISCH={l:668,r:980,h:340,v:372}; // Sitzplätze, Tischplatte hinten/vorn
/* Alles vom Tisch, was vor den Beinen liegt: Kante, Zarge, Beine */
const TISCHVORN='M664 370H984V386H972V398H967L963 510H947L945 398H703L701 510H685L681 398H676V386H664Z';
const stuhl=(x,v)=>{const X=a=>x+a*v,P=(...q)=>'M'+q.map(([a,b])=>`${X(a)} ${b}`).join('L')+'Z',F='#6b431f';
  return tusche(P([-8,494],[80,490],[92,500],[-14,504]))+K(P([-4,286],[5,286],[9,398],[8,494],[0,494],[-1,398]),F,{w:2.4,rand:[-1.8,1.6]})+K(P([62,406],[70,406],[72,492],[64,492]),F,{w:2.2,rand:[-1.8,0]})+K(P([5,452],[64,452],[64,458],[5,458]),F,{w:1.6})
    +K(P([-2,396],[72,396],[74,407],[-3,407]),'#8a3a22',{w:2.4,rand:[0,3],innen:tusche(zacken([[Math.min(X(0),X(72)),406],[Math.max(X(0),X(72)),406]],[.1,-1],6,4,2.4))})};
function esszimmer(z){return blatt('ess',z,53,(B,D)=>{let h='',t='';
    h+=`<rect width="${B}" height="320" fill="#50655c"/><rect y="312" width="${B}" height="134" fill="#6b3d1b"/>`;
    for(let x=0;x<B;x+=44){h+=`<path d="${R(x+22,0,22,316)}" fill="#5f766a"/>`;const e=D(x+22,170);t+=T(x+22,-4,x+22.6,160,x+22,316,1.1+e*2.4)+T(x+44,-4,x+43.5,160,x+44,316,1+e*2);
      for(let y=10;y<306;y+=17){const e=D(x+22,y)+ab(-.12,.12),n=Math.max(0,Math.round((e-.18)*9));for(let k=0;k<n;k++){const a=x+ab(0,30),b=y+ab(-6,12);t+=T(a,b,a+1,b+8,a+ab(-1,2),b+ab(12,22),ab(.9,1.4)+e*2)}if(rnd()<.05)t+=T(x+ab(4,30),y,x+16,y+5,x+ab(4,30),y+ab(6,12),1)}}
    for(let x=-20;x<B;x+=92){h+=`<path d="${R(x+12,336,70,82)}" fill="#7d4a22"/>`;const e=D(x+46,376);t+=T(x+12,336,x+12.5,376,x+12,418,2+e*3)+T(x+12,336,x+46,336.6,x+82,336,2+e*2)+T(x+82,336,x+82.4,378,x+82,418,1.4)+T(x+12,418,x+46,418.6,x+82,418,1.4);t+=zacken([[x+13,338],[x+13,416]],[1,.1],6+e*34,5,2.2);t+=schraff(x+2,324,88,112,1.57,14-e*7,1.3,32)}
    return [h,t]},{b:54,f:['#9a5f2c','#7a4319']},(p,{z,N,tag,grp})=>{
    for(const [a,b]of[[-5,61],[234,1271]])p(K(R(a,306,b,12),'#7a4a22',{rand:[0,3],innen:tusche(schraff(a,308,b,9,0,7,1.6,40))}));
    // Fenster rechts mit Vorhang
    grp(1134,p=>{p(fensterBild(N,tag));for(const [x,b]of[[24,56],[252,56]]){const S=[];for(let i=0;i<5;i++){const a=x+6+i*b/5;S.push(T(a,74,a+ab(-3,3),260,a+ab(-4,4),446,7),zacken([[a+1,90],[a+2,250],[a,430]],[1,.1],b/6,6,3))}
      p(K(`M${x} 74H${x+b}C${x+b-4} 200 ${x+b+8} 330 ${x+b+2} 440H${x-6}C${x+2} 320 ${x-4} 190 ${x} 74Z`,'#7a3020',{w:2.6,innen:tusche(S),rand:[-2.4,0],rf:x<200?'#f2a93e':'#3f5a5c'}))}p(K(R(8,64,316,8),'#6b4a26',{rand:[0,3]}))});
    // Bild an der Wand: Hafen bei Nacht
    p(tusche(R(478,124,112,92)),K(R(484,118,104,84),'#8a5a2c',{w:2.6,rand:[-2.4,2.4]}),K(R(494,128,84,64),'#8fa09a',{licht:0,w:1.6,innen:'<path d="M494 164H578V192H494Z" fill="#2c4a55"/><circle cx="558" cy="142" r="7" fill="#efe0b6"/>'+tusche(['M508 166L514 174H546L552 166Z','M528 166V136H531V166Z','M533 140L548 160H533Z',T(548,172,560,174,570,172,2),T(552,180,562,181,574,179,1.6),zacken([[494,128],[578,128]],[.1,1],9,4,2)])}));
    // Vitrine mit Anrichte
    p(tusche('M258 468Q340 454 440 470V480H258Z'));p(K(R(276,112,144,218),'#6b3f1b',{w:3,rand:[-3,3],innen:tusche(schraff(276,112,144,218,1.57,9,1.5,40))}),K('M268 100H428V114H420H276H268Z','#7a4a22',{w:2.4,rand:[0,3]}),K(R(288,124,120,140),N?'#1a1410':'#2a2018',{licht:0,w:2}));
    for(const y of[190,260])p(K(R(288,y,120,6),'#7a4a22',{w:1.4,rand:[0,2]}));
    for(const x of[304,336,368])p(K(`M${x} 189a13 15 0 0 1 26 0Z`,'#cbb98a',{w:1.6,rand:[-2,1.4],innen:`<path d="M${x+6} 189a7 9 0 0 1 14 0Z" fill="#8fa09a"/>`}));
    for(const [x,f]of[[296,'#8fa09a'],[318,'#8fa09a'],[340,'#c9a45c']])p(K(`M${x} 230H${x+15}L${x+12} 246H${x+9}V256H${x+13}V259H${x+2}V256H${x+6}V246H${x+3}Z`,f,{licht:0,w:1.4,rand:[-1.6,1]}));p(K('M372 259V240Q370 234 376 232V222H384V232Q390 234 388 240V259Z','#8a3a22',{w:1.6,rand:[-2,1]}));
    p(K(R(346,124,4,140),'#7a4a22',{licht:0,w:1}),`<path d="M292 232L330 128H342L304 236Z M356 200L384 128H392L364 210Z" fill="#cfe0dc" opacity=".14"/>`,K(R(284,272,128,52),'#1a0f08',{licht:0,w:1.6}));
    p(K(R(262,326,172,12),'#a9753a',{w:2.6,rand:[0,3.4],innen:tusche(schraff(262,328,172,9,0,6,1.6,30))}),K(R(268,338,160,122),'#7a4a22',{w:2.8,rand:[-2.4,0],innen:tusche([R(347,338,3,122),zacken([[268,340],[268,460]],[1,.05],30,3.6,3.6),zacken([[268,340],[428,340]],[.1,1],12,4,3),zacken([[268,460],[428,460]],[.1,-1],12,4,3),schraff(270,344,156,112,1.57,14,1.3,34)])}));for(const x of[337,356])p(K(R(x,388,4,18),'#d9a23c',{licht:0,w:1.2}));
    // Suppentopf und Schalen
    p(K('M288 296H334V320Q334 326 326 326H296Q288 326 288 320Z','#6f3a22',{w:2.2,rand:[-2.6,2],innen:tusche(zacken([[288,296],[288,326]],[1,0],20,3.2,3))}),K('M284 296Q311 280 338 296Z','#6f3a22',{w:2,rand:[-1.6,1.6]}),K('M307 286a4 4 0 1 1 8 0Z','#d9a23c',{licht:0,w:1.2}));
    for(const y of[326,319,312])p(K(`M346 ${y-9}H384Q382 ${y} 372 ${y}H358Q348 ${y} 346 ${y-9}Z`,'#cbb98a',{w:1.6,rand:[-1.8,1]}));
    // Wanduhr, die Zeiger kommen als eigene Ebene
    p(tusche('M1052 156a34 34 0 1 0 68 0a34 34 0 1 0 -68 0Z'),K('M1058 150a32 32 0 1 0 64 0a32 32 0 1 0 -64 0Z','#7a4a22',{w:2.6,rand:[-3,2.4]}),K('M1065 150a25 25 0 1 0 50 0a25 25 0 1 0 -50 0Z','#e6d3a0',{w:1.6,innen:tusche(Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,c=Math.sin(a),s=-Math.cos(a);return T(1090+c*18,150+s*18,1090+c*20,150+s*20,1090+c*23,150+s*23,i%3?1.8:3.4)}))}));
    // Stühle und Tisch
    p(stuhl(598,1),stuhl(1050,-1));
    p(tusche('M660 512Q824 494 992 512L1004 522H650Z'));
    p(K(`M${TISCH.l+16} ${TISCH.h}H${TISCH.r-16}L${TISCH.r+4} ${TISCH.v}H${TISCH.l-4}Z`,'#a9713a',{w:2.6,innen:tusche([schraff(690,342,280,28,0,6,1.5,46),T(680,350,820,351,968,350,1.4),T(674,361,820,362,976,361,1.4)])}));
    // Schachbrett
    {let q='';for(let c=0;c<8;c++)for(let r=0;r<8;r++)if((c+r)&1){const a=feld(c-.5,r-.5),b=feld(c+.5,r-.5),d=feld(c+.5,r+.5),e=feld(c-.5,r+.5);q+=`M${a.map(n1)}L${b.map(n1)}L${d.map(n1)}L${e.map(n1)}Z`}const E=[[-.9,-.9],[7.9,-.9],[7.9,7.9],[-.9,7.9]].map(a=>feld(...a).map(n1));p(K(`M${E.join('L')}Z`,'#c9a45c',{licht:0,w:1.8,innen:`<path d="${q}" fill="#5a3216"/>`}))}
    p(K(R(676,384,296,14),'#7a4a22',{w:2.2,innen:tusche(zacken([[676,385],[972,385]],[.1,1],10,4,3))}));for(const x of[681,945])p(K(`M${x} 398H${x+22}L${x+(x<800?20:18)} 510H${x+(x<800?4:2)}Z`,'#7a4a22',{w:2.4,rand:[-2.4,0],innen:tusche(zacken([[x,398],[x+3,510]],[1,.05],9,3.6,2.8))}));
    p(K(R(TISCH.l-4,TISCH.v,TISCH.r-TISCH.l+8,12),'#8a5a2c',{w:2.6,rand:[0,3],innen:tusche(schraff(664,374,320,9,0,6,1.6,40))}));
    p(pendel(z,RAEUME.ess.lampe))})}

/* ---------- Schach: Spalte c = Reihe 1 bis 8 (Weiß sitzt links), r = Linie a bis h, vorn ist h ---------- */
function feld(c,r){const t=(r+.9)/8.8,b=mix(80,100,t);return [824+(c-3.5)/8.8*b,mix(345,368,t)]}
const FIGUREN={b:[7,11],t:[8,13],s:[8,15],l:[7,17],d:[8,20],k:[8,22]},ZUEGE=['e2e4','e7e5','g1f3','b8c6','f1b5','a7a6','b5a4','g8f6','d2d3','f8e7'];
const aufstellen=()=>{const l=[];'tsldklst'.split('').forEach((a,r)=>{l.push({c:0,r,a,w:1},{c:1,r,a:'b',w:1},{c:6,r,a:'b',w:0},{c:7,r,a,w:0})});return l};
const figurForm=(a,x,y)=>{const [b,h]=FIGUREN[a],w=b/2,k=y-h;return `M${n1(x-w)} ${n1(y)}Q${n1(x-w)} ${n1(y-3)} ${n1(x-w*.45)} ${n1(y-4)}L${n1(x-w*.35)} ${n1(k+6)}`+({b:`a${w*.7} ${w*.7} 0 1 1 ${n1(w*.7)} 0`,t:`H${n1(x-w*.8)}V${n1(k)}H${n1(x+w*.8)}V${n1(k+6)}H${n1(x+w*.35)}`,s:`L${n1(x-w*.7)} ${n1(k+4)}L${n1(x)} ${n1(k)}L${n1(x+w*.9)} ${n1(k+5)}L${n1(x+w*.35)} ${n1(k+7)}`,l:`Q${n1(x-w*.8)} ${n1(k+4)} ${n1(x)} ${n1(k)}Q${n1(x+w*.8)} ${n1(k+4)} ${n1(x+w*.35)} ${n1(k+6)}`,d:`L${n1(x-w*.9)} ${n1(k)}L${n1(x)} ${n1(k+3)}L${n1(x+w*.9)} ${n1(k)}L${n1(x+w*.35)} ${n1(k+6)}`,k:`L${n1(x-w*.8)} ${n1(k+3)}H${n1(x-1)}V${n1(k-2)}H${n1(x+1)}V${n1(k+3)}H${n1(x+w*.8)}L${n1(x+w*.35)} ${n1(k+6)}`}[a])+`L${n1(x+w*.45)} ${n1(y-4)}Q${n1(x+w)} ${n1(y-3)} ${n1(x+w)} ${n1(y)}Z`};

/* ---------- Haltungen am Tisch ---------- */
const amTisch=(n,ha=[0,0],el=[0,0])=>{const p=HALTUNG[n],u=(a,d)=>[a[0]+d[0],a[1]+106+d[1]];return h({k:p.k,re:u(p.re,el),ra:u(p.ra,ha)},SITZ)};
Object.assign(HALTUNG,{sMund:amTisch('kosten',[-3,-17]),sHalt:amTisch('tasse'),sBrust:amTisch('brusttasche'),sNah:h({k:[3,3,9]},amTisch('uhr',[30,-2],[14,10])),sKinn:h({k:[3,3,6],lehn:3},amTisch('kinn')),
  hochHalt:h({re:[55,-232],ra:[90,-268]},HOCH)});
Object.assign(NAMEN,{essen:'Abendessen für einen',fotos:'Fotos auf dem Tisch',schach:'Schach gegen sich selbst',ess:'Er geht ins Esszimmer'});
Object.assign(ORT,{essen:'ess',fotos:'ess',schach:'ess'});
const FOTOS=[[704,350,-6],[738,349,4],[713,364,5],[749,363,-4]];

const gehFrei=Film.prototype.geh;
Object.assign(Film.prototype,{
  essBauen(){this.gZ=el('g',{});this.svg.insertBefore(this.gZ,this.gF);this.gO=el('g',{});this.svg.insertBefore(this.gO,this.gE);this.gZ.innerHTML='<g data-u></g><g data-s></g><g data-f></g><g data-b></g>';const q=k=>this.gZ.querySelector(`[data-${k}]`);this.zU=q('u');this.zS=q('s');this.zF=q('f');this.zB=q('b');
    this.gO.innerHTML=`<clipPath id="tiv"><path d="${TISCHVORN}"/></clipPath><image x="656" y="364" width="336" height="152" clip-path="url(#tiv)"/>`;this.tiB=this.gO.querySelector('image');
    this.zDampf=el('path',{fill:'#d9cfae',opacity:.5,stroke:I,'stroke-width':.8},this.zB);const s=el('g',{transform:'translate(728 350) scale(.737)'},this.zB);this.zL=el('g',{transform:'translate(14 -46) rotate(24)'},s);bild('loeffel',this.zL);bild('schuessel',s);this.zB.style.display='none';this.zL.style.display='none';
    this.fotoB=FOTOS.map(([x,y,w])=>{const g=el('g',{transform:`translate(${x} ${y}) skewX(-14) rotate(${w}) scale(.8 .4)`},this.zF);bild('foto',g);g.style.display='none';return g});
    this.brett=aufstellen();this.zug=0;this.brettZeichnen()},
  /* Tischkante aus dem fertigen Raumbild ausschneiden, damit Licht und Schatten gleich bleiben */
  tischKante(bildR){const c=document.createElement('canvas');c.width=672;c.height=304;c.getContext('2d').drawImage(bildR,1312,728,672,304,0,0,672,304);this.tiB.setAttribute('href',c.toDataURL())},
  brettZeichnen(){this.zS.innerHTML=this.brett.map(f=>{const o=f.o||feld(f.c,f.r);return [f.r,`<path d="${figurForm(f.a,o[0],o[1])}" fill="${f.w?'#ead9ae':'#3f2413'}" stroke="${I}" stroke-width="1.3" stroke-linejoin="round"/>`]}).sort((a,b)=>a[0]-b[0]).map(v=>v[1]).join('')},
  essSchritt(){const vorn=this.r=='ess'&&this.f.y<530;if(vorn!==this.tv){this.tv=vorn;this.gO.style.display=vorn?'':'none'}if(this.r!='ess')return;
    const d=new Date(),m=d.getHours()*60+d.getMinutes();if(m!==this.min){this.min=m;const Z=(w,l,b)=>`<path d="${T(1090-Math.sin(w)*4,150+Math.cos(w)*4,1090+Math.sin(w)*l/2,150-Math.cos(w)*l/2,1090+Math.sin(w)*l,150-Math.cos(w)*l,b)}" fill="${I}"/>`;this.zU.innerHTML=Z(m/720*Math.PI*2,14,5)+Z(m/60*Math.PI*2,21,3.6)+`<circle cx="1090" cy="150" r="2.4" fill="#b8301a"/>`}
    if(this.zB.style.display!='none'){const t=this.t,q=i=>Math.sin(t*1.5+i*.9)*(1.4+i*1.1);let l='M726 338',r='';for(let i=1;i<=6;i++){l+=`L${r1(728+q(i)-2.4+i*.35)} ${338-i*8}`;r=`L${r1(728+q(i)+2.4-i*.35)} ${338-i*8}`+r}setz(this.zDampf,'d',l+r+'L730 338Z')}},
  /* Um den Tisch herum gehen statt hindurch */
  async geh(x,y=VORN,o={}){if(this.r=='ess'){const f=this.f,s=v=>v<824,a=f.x,b=f.y;if(s(a)!==s(x)&&Math.min(b,y)<560){if(b<560)await gehFrei.call(this,s(a)?586:1066,575,o);if(y<560)await gehFrei.call(this,s(x)?586:1066,575,o)}}return gehFrei.call(this,x,y,o)},
  async ess(){await this.nach('ess');if(this.melde)this.melde(NAMEN.pause,'pause');await this.pause()},
  /* Im Sitzen greifen: beugt sich vor, wenn der Arm nicht reicht */
  tischPose(x,y){const l=this.f.lokal(x,y),S=[SR[0],SR[1]+106],D=-149,ho=mix(l,S,18/Math.max(20,Math.hypot(l[0]-S[0],l[1]-S[1])));let w=0,z=ho;for(;w<32;w+=.25){const a=-w*Math.PI/180,Y=ho[1]-D;z=[ho[0]*Math.cos(a)-Y*Math.sin(a),D+ho[0]*Math.sin(a)+Y*Math.cos(a)];if(Math.hypot(z[0]-S[0],z[1]-S[1])<OA+UA-8)break}return h({...greifArm(z,106),lehn:w,k:[3,2,6+w*.15]},SITZ)},
  tischGreif(x,y,d=.7){return this.haltung(this.tischPose(x,y),d)},
  async platz(x,voll){await this.geh(x,508,voll?{tasse:1}:{});this.f.dir=x<824?1:-1;await this.haltung(voll?'hochHalt':'hoch',.65);await this.haltung(voll?'sHalt':'sitz',.45)},

  async essen(){const f=this.f; // ES1
    await this.geh(436,506);f.dir=-1;this.gesicht('runter');f.hr='griff';await this.greif(372,314,.8);await this.warte(.3);f.halte('schuessel');await this.haltung('tasse',.8);this.gesicht('ernst');await this.warte(.3);
    await this.platz(SITZL,1);this.gesicht('runter');await this.tischGreif(722,346,.7);f.halte('');this.zB.style.display='';this.zL.style.display='';await this.haltung('sitz',.7);this.nah(1.3);this.gesicht('ernst');await this.warte(1.1);
    this.gesicht('runter');await this.tischGreif(736,322,.7);this.zL.style.display='none';f.halte('loeffel');
    for(let i=0;i<5;i++){await this.haltung('sMund',.9);this.gesicht('zu');await this.warte(.7);this.gesicht(i==2?'ernst':'runter');if(i==2){await this.haltung('sHalt',.7);await this.warte(2.2);this.gesicht('halb');await this.warte(1.2);this.gesicht('runter')}await this.tischGreif(734,322,.8);await this.warte(.35)}
    f.halte('');this.zL.style.display='';f.hr='locker';await this.haltung('lehnt',.9);this.gesicht('ernst');await this.warte(2.4);
    f.hr='griff';this.gesicht('runter');await this.tischGreif(722,346,.8);this.zB.style.display='none';f.halte('schuessel');await this.haltung('sHalt',.6);this.nah(1);await this.haltung('hochHalt',.5);await this.haltung('tasse',.7);this.gesicht('ernst');
    await this.geh(436,506,{tasse:1});f.dir=-1;await this.greif(372,314,.8);f.halte('');f.hr='locker';await this.haltung('steh',.7)},

  async fotos(){const f=this.f; // ES2
    await this.platz(SITZL);this.nah(1.35);f.hr='griff';
    for(let i=0;i<4;i++){this.gesicht('ernst');await this.haltung('sBrust',.7);f.halte('foto');await this.warte(.15);await this.haltung('sNah',.7);this.gesicht('runter');await this.warte(i==3?2.4:.8);const [x,y]=FOTOS[i];await this.tischGreif(x,y-6,.8);f.halte('');this.fotoB[i].style.display='';await this.warte(.25)}
    f.hr='locker';await this.haltung('sKinn',.9);await this.warte(2.2);this.gesicht('halb');await this.warte(1.4);this.gesicht('runter');f.hr='zeig';await this.tischGreif(FOTOS[1][0],FOTOS[1][1]-8,.8);await this.warte(.7);await this.tischGreif(FOTOS[2][0],FOTOS[2][1]-8,.7);await this.warte(.9);
    f.hr='locker';await this.haltung('sKinn',.8);this.gesicht('hoch');await this.warte(1.8);this.gesicht('runter');f.hr='griff';
    for(const i of[3,1,2,0]){await this.tischGreif(FOTOS[i][0],FOTOS[i][1]-6,.5);this.fotoB[i].style.display='none';f.halte('foto')}
    await this.haltung('sBrust',.8);f.halte('');this.gesicht('ernst');f.hr='locker';await this.haltung('sitz',.7);this.nah(1);await this.warte(.6);await this.aufrecht();await this.geh(586,560)},

  async ziehe(){const f=this.f,z=ZUEGE[this.zug],P=s=>[+s[1]-1,s.charCodeAt(0)-97],[c,r]=P(z.slice(0,2)),[c2,r2]=P(z.slice(2)),q=this.brett.find(b=>b.c==c&&b.r==r),h0=FIGUREN[q.a][1],A=feld(c,r),B=feld(c2,r2);
    f.hr='griff';await this.tischGreif(A[0],A[1]-h0,.9);await this.warte(.3);
    await this.tween(1,t=>{const o=[mix(A[0],B[0],t),mix(A[1],B[1],t)-Math.sin(t*Math.PI)*12];q.o=o;f.p=this.tischPose(o[0],o[1]-h0);this.brettZeichnen()});q.o=null;q.c=c2;q.r=r2;this.brettZeichnen();this.zug++;await this.warte(.3);f.hr='locker'},
  async schach(){const f=this.f; // ES6 mit ES4
    if(this.zug>=ZUEGE.length){this.zug=0;this.brett=aufstellen();this.brettZeichnen()}
    await this.platz(SITZL);this.nah(1.3);this.gesicht('runter');await this.haltung('sKinn',.9);await this.warte(2.6);await this.ziehe();await this.haltung('lehnt',.9);this.gesicht('ernst');await this.warte(1.4);this.nah(1);
    await this.platz(SITZR);this.nah(1.3);this.gesicht('ernst');await this.warte(1);this.gesicht('runter');await this.haltung('sKinn',.9);await this.warte(1.6);this.gesicht('halb');await this.warte(1.2);this.gesicht('runter');await this.ziehe();await this.haltung('sitz',.8);this.gesicht('laechelt');await this.warte(1.4);this.gesicht('ernst');this.nah(1);
    await this.geh(1066,575);await this.geh(586,575)}
});
/* Bei einer Unterbrechung verschwindet, was nur für die Szene auf dem Tisch lag */
const ruheVor=Film.prototype.ruhe;
Film.prototype.ruhe=function(){ruheVor.call(this);if(!this.zB)return;this.zB.style.display='none';this.zL.style.display='none';this.fotoB.forEach(g=>g.style.display='none');if(this.brett.some(f=>f.o)){this.brett.forEach(f=>f.o=null);this.brettZeichnen()}};
