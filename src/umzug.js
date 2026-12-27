/* Wo stehen die Geräte? Jedes Gerät bringt sein Möbel und seine Szenen mit. Steht es nicht an seinem Stammplatz,
   wird der gewählte Raum am rechten Ende um die Breite a..b verlängert und alles um dx dorthin verschoben. */
const HOLZ='#6b3f1b',HOLZ2='#7a4a22';
function kommode(p,x1,x2,y=384){const b=x2-x1,m=(b-24)/2;p(tusche(`M${x1-12} 464Q${(x1+x2)/2} 450 ${x2+14} 466V476H${x1-12}Z`),K(R(x1,y,b,460-y),HOLZ,{w:2.8,rand:[-2.8,1.8],innen:tusche(zacken([[x1,y],[x1,460]],[1,0],18,3.6,3.2))}));for(const x of[x1+8,x1+16+m])p(K(R(x,y+10,m,460-y-20),HOLZ2,{w:1.8,rand:[-1.6,2],innen:tusche(schraff(x+2,y+12,m-4,460-y-24,1.57,8,1.3,34))}));p(K(R(x1+4+m,y+30,4,12),'#d9a23c',{licht:0,w:1.2}),K(R(x1+18+m,y+30,4,12),'#d9a23c',{licht:0,w:1.2}),K(R(x1-7,y-12,b+14,12),'#8f5626',{w:2.6,rand:[-1.6,2.6],innen:tusche(schraff(x1-4,y-10,b+8,8,0,6,1.4,40))}))}
function topf(p,x,y){p(K(`M${x-18} ${y-28}H${x+18}L${x+13} ${y}H${x-13}Z`,'#a5532a',{w:2.2,rand:[-2.2,1.6],innen:tusche(zacken([[x-17,y-26],[x-12,y]],[1,0],10,3.4,2.4))}),K(`M${x} ${y-28}Q${x-26} ${y-40} ${x-30} ${y-70}Q${x-10} ${y-62} ${x-4} ${y-44}Q${x-10} ${y-74} ${x+4} ${y-92}Q${x+14} ${y-70} ${x+5} ${y-44}Q${x+14} ${y-62} ${x+32} ${y-64}Q${x+26} ${y-38} ${x} ${y-28}Z`,'#5c7446',{w:2.2,rand:[-1.8,1.6],innen:tusche([T(x-24,y-62,x-10,y-46,x-2,y-32,1.8),T(x+4,y-84,x+3,y-60,x+1,y-34,1.8),T(x+26,y-58,x+12,y-44,x+3,y-32,1.8)])}))}
function hochSchrank(p){p(tusche('M246 466Q300 452 362 468V478H246Z'),K(R(256,232,92,228),HOLZ,{w:3,rand:[-3,2.4],innen:tusche(zacken([[256,234],[256,460]],[1,.05],22,3.6,3.4))}));for(const [y,h]of[[242,96],[348,100]])for(const x of[264,304])p(K(R(x,y,36,h),HOLZ2,{w:1.8,rand:[-1.6,2],innen:tusche(schraff(x+2,y+2,32,h-4,1.57,8,1.3,36))}));for(const y of[286,392])p(K(R(294,y,4,14),'#d9a23c',{licht:0,w:1.2}),K(R(306,y,4,14),'#d9a23c',{licht:0,w:1.2}));p(K(R(250,224,104,10),'#8f5626',{w:2.6,rand:[-1.6,2.6]}))}
/* Ein Bild an der Wand, damit über niedrigen Geräten nichts leer bleibt */
const MOTIV=[
  (x,y,b,h)=>`<path d="${R(x,y+h*.62,b,h*.38)}" fill="#3f5a5c"/><path d="M${x+b*.24} ${y+h*.68}L${x+b*.3} ${y+h*.36}H${x+b*.6}L${x+b*.66} ${y+h*.68}Z" fill="#7a3020"/><circle cx="${x+b*.8}" cy="${y+h*.26}" r="${h*.1}" fill="#efd9a0"/>`, // Kahn
  (x,y,b,h)=>`<path d="${R(x,y,b,h)}" fill="#c9a45c"/><path d="M${x} ${y+h*.8}L${x+b*.3} ${y+h*.24}L${x+b*.5} ${y+h*.6}L${x+b*.7} ${y+h*.34}L${x+b} ${y+h*.8}V${y+h}H${x}Z" fill="#4f6a5c" stroke="${I}" stroke-width="2"/><path d="M${x+b*.21} ${y+h*.41}L${x+b*.3} ${y+h*.24}L${x+b*.39} ${y+h*.4}L${x+b*.31} ${y+h*.36}Z" fill="#e6d8ae"/>`, // Berge
  (x,y,b,h)=>`<path d="${R(x,y,b,h)}" fill="#3a3c36"/><path d="M${x+b*.3} ${y+h*.86}Q${x+b*.22} ${y+h*.5} ${x+b*.42} ${y+h*.44}V${y+h*.22}H${x+b*.52}V${y+h*.44}Q${x+b*.7} ${y+h*.5} ${x+b*.63} ${y+h*.86}Z" fill="#c98a3a" stroke="${I}" stroke-width="2"/><circle cx="${x+b*.76}" cy="${y+h*.76}" r="${h*.13}" fill="#a5341e" stroke="${I}" stroke-width="1.8"/>`, // Flasche und Apfel
  (x,y,b,h)=>`<path d="${R(x,y,b,h)}" fill="#8f9a7a"/>`+[.16,.36,.56,.76].map((q,i)=>`<path d="M${x+b*q} ${y+h}V${y+h*(.2+.1*(i%2))}h${b*.05}V${y+h}Z" fill="#2c1c10"/><path d="M${x+b*(q-.07)} ${y+h*.42}Q${x+b*(q+.02)} ${y-h*.06} ${x+b*(q+.12)} ${y+h*.42}Z" fill="#5c7446" stroke="${I}" stroke-width="1.6"/>`).join('')]; // Wald
function wandbild(p,x,y,b,h,m=0){p(tusche(R(x+6,y+8,b,h)),K(R(x,y,b,h),'#8a5a2c',{w:2.6,rand:[-2.6,2.4]}),K(R(x+9,y+9,b-18,h-18),'#8fa79a',{licht:0,w:1.8,innen:MOTIV[m](x+9,y+9,b-18,h-18)+tusche([zacken([[x+9,y+11],[x+b-9,y+11]],[0,1],7,4,2.2)])}))}

/* heim = Stammplatz, wahl = andere Räume, a..b = Platzbedarf in den Maßen des Stammraums, m = so weit rechts braucht er selbst noch Platz, s = Szenen, g = bewegte Ebenen, mal = das fest Gemalte am neuen Platz */
const UMZUG={
  waschmaschine:{heim:'hwr',wahl:['bad','kueche'],a:955,b:1246,s:['trommel','ausraeumen'],g:['gWm','gHk'],mal:p=>{waschSchatten(p,WM);waschGeraet(p,WM);wandbild(p,1116,170,96,76,2)}},
  trockner:{heim:'hwr',wahl:['bad','kueche'],a:1228,b:1404,s:['waeschelegen'],g:['gTr'],mal:p=>{waschSchatten(p,TR);waschGeraet(p,TR)}},
  fernseher:{heim:'wohn',wahl:['schlaf','kind'],a:404,b:966,s:['fernsehen'],g:['gTv'],mal:(p,{tag,G})=>{p(fernsehGeraet(tag));G(-584,q=>sesselBild(q,'#8e2f1c'));wandbild(p,640,120,120,88)}},
  musik:{heim:'wohn',wahl:['kueche','buero','schlaf'],a:1326,b:1516,s:['platte','musik'],g:['gP','gNo'],mal:p=>plattenSchrank(p,true)},
  heizung:{heim:'schlaf',wahl:['wohn','bad','buero'],a:1078,b:1276,m:1385,s:['heizung'],g:['gHz'],mal:(p,{G})=>{G(1010,heizBild);wandbild(p,1118,140,112,90,1)}},
  fahrrad:{heim:'garage',wahl:['hwr'],a:648,b:946,m:1040,s:['fahrrad','akku'],g:['gRa'],mal:p=>steckdose(p)},
  drucker:{heim:'buero',wahl:['wohn'],a:380,b:584,m:700,s:['drucker'],g:['gDr'],mal:p=>{druckerSchrank(p);wandbild(p,424,150,110,84,3)}},
  drucker3d:{heim:'buero',wahl:['hwr','garage','kueche','wohn'],a:236,b:372,m:520,s:['druck3d'],g:['gD3'],mal:p=>hochSchrank(p)},
  spuelmaschine:{heim:'kueche',wahl:['hwr'],a:222,b:438,m:540,s:['spuelmaschine','einraeumen'],g:['gSp'],mal:p=>{p(tusche('M234 464Q330 452 430 466V476H234Z'));p(K(R(330,342,88,112),'#4f6048',{w:2.4,rand:[-2,0],innen:tusche([zacken([[330,342],[330,454]],[1,.1],24,3.8,3.4),zacken([[330,345],[418,345]],[0,1],12,4,3),T(339,356,374,357,409,356,1.8),T(409,356,409.4,400,409,444,1.8),T(339,444,374,443,409,444,1.8),T(339,356,339.5,400,339,444,2.2)])}),K(R(396,366,4,18),'#d9a23c',{licht:0,w:1.2}),K(R(236,328,190,14),'#a9753a',{w:2.6,rand:[0,3.4],innen:tusche(schraff(236,331,190,10,0,6,1.6,40))}));wandbild(p,280,150,104,82,2)}},
  kamera:{heim:'buero',wahl:['wohn'],a:1346,b:1520,s:['spaeher'],g:['gKm'],mal:p=>{kommode(p,1370,1496,356);wandbild(p,1384,120,100,78,1)}}
};
const STAMM=Object.fromEntries(Object.keys(RAEUME).map(r=>[r,RAEUME[r].b])),STAMMWEIT=Object.fromEntries(Object.keys(RAEUME).map(r=>[r,RAEUME[r].weit])),SZENENGERAET={};
for(const id in UMZUG)for(const s of UMZUG[id].s)SZENENGERAET[s]=id;
let AUFSTELLUNG=null; // Raumbilder über 2048 Breite werden verkleinert gemalt. Im Büro liegt die Tischkante als Ausschnitt darüber, darum muss es darunter bleiben.
const HIER=id=>!AUFSTELLUNG||AUFSTELLUNG[id].r==UMZUG[id].heim;
/* Am Ende jedes Raumbilds: Leisten in den Anbau verlängern, dann die zugezogenen Geräte malen */
function ANBAU(r,{p,grp,tag,N}){if(!AUFSTELLUNG)return;const a=STAMM[r]-6,b=RAEUME[r].b-a+6;if(b<20)return;const s=sd;sd=301;
  if(r=='buero')p(K(R(a,306,b,12),'#7a4a22',{rand:[0,3],innen:tusche(schraff(a,308,b,9,0,7,1.6,40))}));
  if(r=='hwr')p(K(R(a,290,b,10),'#7a4a22',{rand:[0,3],innen:tusche(schraff(a,292,b,7,0,7,1.5,40))}),tusche(R(a,82,b,5)),K(R(a,70,b,10),'#8a6a42',{w:2,rand:[0,2.4]}));
  if(r=='garage')p(tusche(R(a,60,b,5)),K(R(a,34,b,26),'#5a4a34',{w:2.6,rand:[0,3],innen:tusche(schraff(a,38,b,18,0,7,1.6,70))}));
  for(const id in UMZUG){const P=AUFSTELLUNG[id];if(P.r!=r||HIER(id))continue;sd=310+id.length*7;grp(P.dx,q=>UMZUG[id].mal(q,{tag,N,G:(d,fn)=>grp(P.dx+d,fn)}))}sd=s}

const gehVorUm=Film.prototype.geh,poseVorUm=Film.prototype.greifPose,bauenVorUm=Film.prototype.hausBauen;
Object.assign(Film.prototype,{
  vs:0, // Verschiebung der laufenden Szene
  wo(id){return this.aufbau?this.aufbau[id].r:UMZUG[id].heim},
  dx(id){return this.aufbau?this.aufbau[id].dx:0},
  ort(n){const id=SZENENGERAET[n];return id?this.wo(id):ORT[n]},
  breit(r){return this.weite&&this.weite[r]||STAMM[r]},
  /* Mehrere Karten teilen sich die Raummaße, darum gelten sie immer nur für das Bild, das gerade gemalt wird */
  ordne(){AUFSTELLUNG=this.aufbau||null;for(const r in STAMM){const b=RAEUME[r].b=this.breit(r);if(b>STAMM[r])RAEUME[r].weit=(STAMMWEIT[r]||1)*Math.sqrt(b/STAMM[r]);else RAEUME[r].weit=STAMMWEIT[r]}},
  verschiebe(){for(const id in UMZUG)for(const g of UMZUG[id].g)if(this[g])this[g].setAttribute('transform',`translate(${this.dx(id)} 0)`)},
  hausBauen(){const r=bauenVorUm.call(this);this.verschiebe();return r},
  /* orte: {waschmaschine:'bad',...}. Ohne Angabe, bei unbekanntem oder abgewähltem Raum bleibt das Gerät am Stammplatz */
  einrichten(orte,ohne=[]){const P={},W={},M={};for(const id in UMZUG){const U=UMZUG[id],w=(orte||{})[id];if(!U.wahl.includes(w)||ohne.includes(w)){P[id]={r:U.heim,dx:0};continue}const b=W[w]||STAMM[w]-10;P[id]={r:w,dx:b-U.a};W[w]=b+U.b-U.a;M[w]=Math.max(M[w]||0,W[w]+14,b-U.a+(U.m||0))}Object.assign(W,M);
    const k=JSON.stringify(P);if(k===(this.platzK||''))return false;const alt=this.aufbau;this.platzK=k;this.aufbau=P;this.weite=W;this.beutel=[];this.bilder.clear();if(!this.f||!this.gKm)return true;
    this.verschiebe();this.hwrMalen();this.hda=null;const id=SZENENGERAET[this.name];if(this.f.x>this.RB-60||id&&(alt?alt[id].r+alt[id].dx:UMZUG[id].heim+0)!==P[id].r+P[id].dx){this.f.x=Math.min(this.f.x,this.RB-120);this.starte('pause')}this.raum().catch(()=>{});return true},
  geh(x,y,o){return gehVorUm.call(this,x+this.vs,y,o)},
  greifPose(x,y,b){return poseVorUm.call(this,x+this.vs,y,b)}
});
for(const s in SZENENGERAET){const alt=Film.prototype[s];Film.prototype[s]=async function(){this.vs=this.dx(SZENENGERAET[s]);try{return await alt.call(this)}finally{this.vs=0}}}
