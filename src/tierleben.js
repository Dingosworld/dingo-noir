/* Was die Haustiere tun. Sie leben unabhängig von der Figur: Jedes Tier hat einen eigenen Ablauf (Generator), der Schritt für Schritt weiterläuft.
   Laufende Tiere tauchen in dem Raum auf, in dem die Figur gerade ist, höchstens zwei zugleich. Szenen dürfen sie rufen (tiHol). */
const LAUFTIERE=['hund','katze','dackel','kaninchen','schildkroete'],TIERSZENEN={fuettern:['katze','hund','dackel'],streicheln:['katze','hund','dackel','kaninchen'],salat:['kaninchen','schildkroete'],fischfutter:['goldfisch'],vogelfutter:['rabe','papagei'],hamsterrad:['hamster']};
Object.assign(NAMEN,{fuettern:'Er füllt den Napf',streicheln:'Gesellschaft auf dem Sofa',salat:'Ein Salatblatt',fischfutter:'Er füttert den Goldfisch',vogelfutter:'Eine Nuss für den Vogel',hamsterrad:'Er besucht den Hamster'});
Object.assign(ORT,{fuettern:'kueche',streicheln:'wohn',salat:'wohn',fischfutter:'wohn',vogelfutter:'wohn',hamsterrad:'kind'});
/* bahn = Tiefe, in der das Tier läuft */
const TIERMASS={hund:{bahn:574,tempo:135},katze:{bahn:586,tempo:82},dackel:{bahn:594,tempo:88},kaninchen:{bahn:602,tempo:105},schildkroete:{bahn:608,tempo:13}};
const TIERKASTEN={hund:[135,225],katze:[80,125],dackel:[105,112],kaninchen:[55,120],schildkroete:[58,58]}; // halbe Breite und Höhe
const SOFA=[1094,406,.76],SIMSY=317,BETTPLATZ=[934,364,.74],KORB2=[176,604],GLASORT=[116,317,.7],RINGE={rabe:[1112,142,.8],papagei:[806,142,.8]},KAEFIG={kind:[927,358,.84],flur:[790,327,.7]};
const NAPF='<path d="M-24 -13H24L31 0H-31Z" fill="#a5341e" stroke="#07090c" stroke-width="3" stroke-linejoin="round"/><path d="M-22 -11L-27 -1H-12L-13 -11Z" fill="#07090c"/><ellipse cx="0" cy="-13" rx="24" ry="5" fill="#d9cfae" stroke="#07090c" stroke-width="2.6"/><path d="M-19 -13Q-12 -21 -3 -18Q8 -22 19 -13Q0 -8 -19 -13Z" fill="#7a4a22" stroke="#07090c" stroke-width="1.6"/>',SALAT='<path d="M-30 -2Q-34 -16 -18 -16Q-10 -26 4 -19Q22 -24 26 -12Q36 -6 26 -1Q0 6 -30 -2Z" fill="#7f9a46" stroke="#07090c" stroke-width="3" stroke-linejoin="round"/><path d="M-26 -5Q0 -12 26 -6M-8 -9L-14 -15M4 -10L8 -17M14 -8L20 -13" stroke="#d6dc9a" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
Object.assign(TEILE,{napf:{box:[-36,-24,72,30],d:()=>NAPF},salat:{box:[-38,-30,76,40],d:()=>SALAT},nuss:{box:[-10,-10,20,20],d:()=>`<path d="M-6 3Q-8 -7 0 -7T6 3Q0 8 -6 3Z" fill="#b9793a" stroke="${I}" stroke-width="2.2"/><path d="M-3 3Q-4 -3 -1 -5" stroke="${I}" stroke-width="1.6" fill="none"/>`},dose:{box:[-14,-26,28,40],d:()=>`<path d="M-9 -20H9V10H-9Z" fill="#d9a23c" stroke="${I}" stroke-width="2.8"/><path d="M-9 -20H-4V10H-9Z" fill="${I}"/><path d="M-9 -9H9V3H-9Z" fill="#efe0b6" stroke="${I}" stroke-width="1.6"/><path d="M-4 -3Q0 -7 4 -3L7 -6V0L4 -3Q0 1 -4 -3Z" fill="#c23a22"/><path d="M-10 -24H10V-19H-10Z" fill="#7a3020" stroke="${I}" stroke-width="2"/>`}});
Object.assign(HALTORT,{napf:p=>[4,8,-p.lehn,-p.lehn],salat:p=>[6,8,-p.lehn,-p.lehn],nuss:p=>[6,-15,-p.lehn,-p.lehn],dose:()=>[2,2,0,0]});

const bauenVorTi=Film.prototype.hausBauen,schrittVorTi=Film.prototype.hausSchritt,mischeVorTi=Film.prototype.mischeBeutel,ruheVorTi=Film.prototype.ruhe,ortVorTi=Film.prototype.ort;
/* ---------- Bausteine der Abläufe: T = Tier, F = Film. Jedes yield ist ein Bild ---------- */
const boden=y=>(y-250)/350;
function* tiPose(T,F,n,d=.45){const b=T.b;if(T.art=='schildkroete'){const a=b.raus,z=n=='zu'?0:1;b.zu=n=='schlaf';for(let q=0;q<1;){q=Math.min(1,q+F.tiDt/Math.max(d,.8));b.raus=mix(a,z,weich(q));yield}T.pose=n;return}
  const a=b.p,z=b.H[n];if(n!='schlaf')b.zu=false;for(let q=0;q<1;){q=Math.min(1,q+F.tiDt/d);b.p=mix(a,z,weich(q));yield}T.pose=n;if(n=='schlaf')b.zu=true}
/* stopp: Bedingung, die das Warten beendet */
function* tiRuh(T,F,s,stopp){for(let t=0;t<s;t+=F.tiDt){if(stopp&&stopp())return true;yield}return false}
function* tiGeh(T,F,x,y,tempo){const b=T.b;y=y??TIERMASS[T.art].bahn;tempo=tempo||TIERMASS[T.art].tempo;if(Math.hypot(x-T.x,y-T.y)<4)return;if(T.pose!='steh')yield*tiPose(T,F,'steh',.4);
  for(let n=0;n<4000;n++){const X=typeof x=='function'?x():x,dx=X-T.x,dy=y-T.y,d=Math.hypot(dx,dy*1.6);if(d<4)break;const s=boden(T.y);let w=tempo*F.tiDt;b.weg+=w/s;if(T.art=='kaninchen'){const m=(b.weg/86)%1;w=m<.72?w/.72:0}w=Math.min(d,w);b.lauf=Math.min(1,b.lauf+F.tiDt*5);if(Math.abs(dx)>3)T.dir=dx>0?1:-1;T.x+=dx/d*w;T.y+=dy/d*w;yield}
  for(let q=b.lauf;q>0;){q-=F.tiDt*5;b.lauf=Math.max(0,q);yield}}
/* Sprung von oder auf ein Möbel: oben = [x,y,Größe] oder null für den Boden */
function* tiSprung(T,F,x,y,s,ort){const b=T.b,H=b.H,a=[T.x,T.y,T.gr],p=b.p,hoch=y<T.y;if(Math.abs(x-T.x)>4)T.dir=x>T.x?1:-1;yield*tiPose(T,F,'lieg',.22);T.springt=true;const u=b.p,K=70+Math.max(0,a[1]-y)*.12;
  for(let q=0;q<1;){q=Math.min(1,q+F.tiDt/.62);T.x=mix(a[0],x,q);T.y=mix(a[1],y,q);T.gr=mix(a[2],s,q);T.hoch=Math.sin(q*Math.PI)*K;T.dreh=mix(hoch?-38:-12,hoch?8:26,q)*Math.sin(Math.min(1,q*4,(1-q)*5)*Math.PI/2);b.p=q<.3?mix(u,H.sprung,q/.3):q>.72?mix(H.sprung,H.lieg,(q-.72)/.28):H.sprung;yield}
  T.springt=false;T.hoch=T.dreh=0;T.ort=ort;T.pose='lieg'}
function* tiRunter(T,F){if(T.ort=='boden')return;const x=klemm(T.x+(T.x<F.f.x?-46:46),70,F.RB-70),y=TIERMASS[T.art].bahn;yield*tiSprung(T,F,x,y,boden(y),'boden');yield*tiPose(T,F,'steh',.25)}
/* Ein freier Platz im Bild, nicht gerade vor der Figur */
function tiPlatz(T,F){const [x,,b]=F.sicht||[0,0,900],l=Math.max(90,x+90),r=Math.min(F.RB-90,x+b-90);let z=l;for(let i=0;i<12;i++){z=wuerfel(l,r);if(Math.abs(z-F.f.x)>130&&Math.abs(z-T.x)>90&&!F.ti2(T).some(o=>Math.abs(o.x-z)<170))break}return z}
function* tiHinaus(T,F){yield*tiRunter(T,F);const V=()=>F.sicht||[0,0,900],l=T.x-V()[0]<V()[0]+V()[2]-T.x;for(;;){const [x,,b]=V(),z=l?x-190:x+b+190;if(l?T.x<x-150:T.x>x+b+150)break;yield*tiGeh(T,F,T.x+klemm(z-T.x,-120,120),null)}T.r='';T.naechst=F.t+wuerfel(45,130)}

/* ---------- Was jedes Tier von sich aus tut ---------- */
function* tiSchlaf(T,F){const r=F.r;if(T.art=='katze'){if(T.ort=='boden'&&r=='schlaf'&&F.raumPlatz('bett',T)){yield*tiGeh(T,F,BETTPLATZ[0]+90);yield*tiSprung(T,F,...BETTPLATZ,'bett')}else if(T.ort=='boden'&&r=='wohn'&&F.raumPlatz('sofa',T)){yield*tiGeh(T,F,SOFA[0]+40);yield*tiSprung(T,F,...SOFA,'sofa');T.dir=-1}}
  else{yield*tiRunter(T,F);if(T.art=='dackel'&&r=='wohn'){yield*tiGeh(T,F,KORB2[0]-8,KORB2[1]-9);T.dir=1}}
  yield*tiPose(T,F,'schlaf',.9);const n=F.schlafzeit;yield*tiRuh(T,F,n?wuerfel(90,240):wuerfel(25,60));if(!F.schlafzeit)yield*tiPose(T,F,'lieg',.7);yield*tiRuh(T,F,wuerfel(2,5))}
const TIERLEBEN={
  *katze(T,F){const w=Math.random(),r=F.r;if(F.schlafzeit||w<.16){yield*tiSchlaf(T,F);return}
    if(T.ort!='boden'){yield*tiPose(T,F,Math.random()<.6?'sitz':'lieg',.6);yield*tiRuh(T,F,wuerfel(8,22));if(Math.random()<.5)yield*tiRunter(T,F);return}
    if(w<.46&&F.raumPlatz('sims',T)){const x=F.simsX();yield*tiGeh(T,F,x+80,562);yield*tiSprung(T,F,x,SIMSY,.72,'sims');T.dir=-1;yield*tiPose(T,F,'sitz',.6);yield*tiRuh(T,F,wuerfel(12,34));return}
    if(w<.6&&r=='wohn'&&F.raumPlatz('sofa',T)){yield*tiGeh(T,F,SOFA[0]+44);yield*tiSprung(T,F,...SOFA,'sofa');T.dir=-1;yield*tiRuh(T,F,wuerfel(8,20));return}
    if(w<.78&&F.tiSteht()){const a=T.x<F.f.x?1:-1,y=Math.min(604,F.f.y+16);yield*tiGeh(T,F,F.f.x-a*60,y);if(F.tiSteht()){yield*tiGeh(T,F,F.f.x+a*78,y,60);T.dir=-a;yield*tiPose(T,F,'sitz');yield*tiRuh(T,F,wuerfel(4,9))}return}
    yield*tiGeh(T,F,tiPlatz(T,F));yield*tiPose(T,F,Math.random()<.7?'sitz':'lieg',.6);yield*tiRuh(T,F,wuerfel(6,15))},
  *hund(T,F){if(F.schlafzeit){yield*tiSchlaf(T,F);return}const weit=()=>Math.abs(F.f.x-T.x)>330;
    if(weit()){const s=T.x<F.f.x?-1:1;yield*tiGeh(T,F,()=>klemm(F.f.x+s*170,90,F.RB-90),null,F.eile?190:135);T.dir=-s;T.b.wedel=true;yield*tiPose(T,F,'sitz',.6);yield*tiRuh(T,F,2.4,weit);T.b.wedel=false}
    else if(Math.random()<.3){yield*tiGeh(T,F,tiPlatz(T,F));if(Math.random()<.5){yield*tiPose(T,F,'fress',.6);yield*tiRuh(T,F,1.6,weit);yield*tiPose(T,F,'steh',.5)}T.dir=T.x<F.f.x?1:-1}
    yield*tiPose(T,F,Math.random()<.35?'sitz':'lieg',.8);if(yield*tiRuh(T,F,wuerfel(8,18),weit))return;if(Math.random()<.4){yield*tiPose(T,F,'schlaf',.9);yield*tiRuh(T,F,wuerfel(14,34),weit)}},
  *dackel(T,F){if(F.schlafzeit||Math.random()<.18){yield*tiSchlaf(T,F);return}const w=Math.random();
    if(w<.4){for(let i=0;i<2;i++){yield*tiGeh(T,F,tiPlatz(T,F));yield*tiPose(T,F,'fress',.4);const x=T.x;for(let t=0;t<1.8;t+=F.tiDt){T.b.nicken=Math.sin(F.t*9)*4;yield}T.b.nicken=0;yield*tiPose(T,F,'steh',.35)}return}
    if(w<.7){const s=T.x<F.f.x?-1:1;yield*tiGeh(T,F,klemm(F.f.x+s*140,90,F.RB-90));T.dir=-s;T.b.wedel=true;yield*tiPose(T,F,'sitz');yield*tiRuh(T,F,wuerfel(4,8));T.b.wedel=false;return}
    yield*tiGeh(T,F,tiPlatz(T,F));yield*tiPose(T,F,'lieg',.6);yield*tiRuh(T,F,wuerfel(8,18))},
  *kaninchen(T,F){if(F.schlafzeit){yield*tiSchlaf(T,F);return}const z=tiPlatz(T,F);while(Math.abs(z-T.x)>12){yield*tiGeh(T,F,T.x+klemm(z-T.x,-172,172));yield*tiRuh(T,F,wuerfel(.3,1.2))}const w=Math.random();
    if(w<.4){yield*tiPose(T,F,'sitz',.35);yield*tiRuh(T,F,wuerfel(2,5));yield*tiPose(T,F,'steh',.3)}else if(w<.75){yield*tiPose(T,F,'fress',.3);for(let t=0;t<4;t+=F.tiDt){T.b.nicken=Math.sin(F.t*17)*2;yield}T.b.nicken=0;yield*tiPose(T,F,'steh',.3)}else{yield*tiPose(T,F,'lieg',.5);yield*tiRuh(T,F,wuerfel(8,20))}yield*tiRuh(T,F,wuerfel(1,4))},
  *schildkroete(T,F){if(F.schlafzeit){yield*tiPose(T,F,'zu');yield*tiRuh(T,F,60);return}const nah=()=>Math.abs(F.f.x-T.x)<95&&!F.tiSteht();if(nah()){yield*tiPose(T,F,'zu');yield*tiRuh(T,F,wuerfel(5,9));yield*tiPose(T,F,'steh',1.4);return}
    const z=klemm(T.x+(Math.random()<.75?T.dir:-T.dir)*wuerfel(50,140),110,F.RB-110);yield*tiGeh(T,F,z);yield*tiRuh(T,F,wuerfel(3,9),nah);if(z<=111||z>=F.RB-111)T.dir=-T.dir}
};
/* Es klingelt: Kopf hoch und zur Tür sehen */
function* tiHorch(T,F){T.b.zu=false;if(T.ort=='boden')yield*tiPose(T,F,'sitz',.3);T.dir=T.x<F.f.x?1:-1;yield*tiRuh(T,F,3.2)}
/* Der Saugroboter kommt */
function* tiFlucht(T,F,x){if(T.art=='katze'&&F.r=='wohn'&&F.raumPlatz('sofa',T)&&Math.abs(T.x-SOFA[0])<420){yield*tiGeh(T,F,SOFA[0]+40,null,170);yield*tiSprung(T,F,...SOFA,'sofa');yield*tiPose(T,F,'sitz');yield*tiRuh(T,F,12);return}yield*tiHinaus(T,F)}
/* Er braucht den Platz */
function* tiWeg(T,F){yield*tiRunter(T,F);yield*tiGeh(T,F,tiPlatz(T,F))}
function* tiAlltag(T,F){for(;;){if(F.t>T.bis&&!F.schlafzeit){yield*tiHinaus(T,F);return}yield*TIERLEBEN[T.art](T,F);yield}}

Object.assign(Film.prototype,{
  tierHilfe:{TIERE,TIERSZENEN,LAUFTIERE,SIMSY},
  hausBauen(){Object.assign(this,{ti:{},tiListe:[],tiKey:'',tiDt:0,tiT:0,tiR:'',tiFx:0,tiStill:0,tiLaeut:-9,tiNapf:null,tiFluege:{},tiNuss:null});const g=v=>{const e=el('g',{});this.svg.insertBefore(e,v);return e};this.gTiS=g(this.gN);this.gTiH=g(this.gF);this.gTiH2={};for(const a of LAUFTIERE)this.gTiH2[a]=el('g',{},this.gTiH);
    this.gTiV=g(this.gE);this.gTiK=el('g',{},this.gTiV);this.gTiV2={};for(const a of LAUFTIERE){this.gTiV2[a]=el('g',{},this.gTiV);if(a=='dackel')this.gTiKv=el('g',{},this.gTiV)}this.gTiN=el('g',{},this.gTiV);
    const [x,y]=KORB2,alt=nr;nr=169000;this.gTiK.innerHTML=tusche(`M${x-118} ${y+4}Q${x} ${y-14} ${x+126} ${y+4}Q${x} ${y+16} ${x-118} ${y+4}Z`)+`<ellipse cx="${x}" cy="${y-22}" rx="102" ry="19" fill="#5a3718" stroke="${I}" stroke-width="5"/><ellipse cx="${x}" cy="${y-18}" rx="90" ry="14" fill="#7a3020"/>`;
    this.gTiKv.innerHTML=K(`M${x-103} ${y-22}Q${x-60} ${y-2} ${x} ${y-3}T${x+103} ${y-22}Q${x+104} ${y+2} ${x+80} ${y+7}H${x-80}Q${x-104} ${y+2} ${x-103} ${y-22}Z`,'#b98a4a',{licht:0,w:2.8,rand:[-2,2],rf:'#ffdf9a',innen:tusche([-84,-66,-48,-30,-12,6,24,42,60,78].flatMap(d=>[T(x+d,y-16+Math.abs(d)*-.05+9,x+d+7,y-2,x+d,y+7,2.4),T(x+d+9,y-6,x+d+2,y,x+d+10,y+6,2.4)]))});nr=alt;
    this.gTiN.innerHTML=`<g data-n>${NAPF}</g><g data-s>${SALAT}</g>`;this.tiNn=this.gTiN.firstChild;this.tiNs=this.gTiN.lastChild;const r=bauenVorTi.call(this);this.svg.insertBefore(this.gTiH,this.gF); // Tiere liegen über allem, was am Boden und an der Wand steht (Geschenk, Paket, Hausschuhe)
    this.tiereStellen(this.tierWahl||[],this.tierSorte||{},true);return r},
  /* liste = gewählte Tiere, sorte = {katze:'grau',hund:'schaeferhund'} */
  tiereStellen(liste,sorte={},neu){this.tierWahl=liste;this.tierSorte=sorte;const L=TIERE.filter(a=>liste.includes(a)),k=L.join()+sorte.katze+sorte.hund;if(!this.gTiS||k===this.tiKey&&!neu)return;this.tiKey=k;this.tiListe=L;this.beutel=[];for(const a in this.ti)this.ti[a].b.g.remove();this.ti={};for(const e of['tiVo','tiGl','tiKa'])if(this[e]){for(const b of[].concat(this[e]))b.g.remove();this[e]=null}
    for(const a of L.filter(a=>LAUFTIERE.includes(a))){const b=a=='schildkroete'?new Schildkroete(this.gTiH2[a]):new Vierbeiner(this.gTiH2[a],a,sorte[a]);b.zeige(false);this.ti[a]={art:a,b,r:'',x:0,y:TIERMASS[a].bahn,gr:1,dir:1,hoch:0,dreh:0,ort:'boden',pose:'steh',vorn:false,bis:0,naechst:this.t+wuerfel(4,30)}}
    this.tiVo=L.filter(a=>RINGE[a]).map(a=>Object.assign(new Vogel(this.gTiS,a),{o:{X:RINGE[a][0],Y:RINGE[a][1],s:RINGE[a][2],dir:1,kd:1,kopf:0},flugAb:this.t+wuerfel(60,200),schw:0}));if(L.includes('goldfisch'))this.tiGl=new Fischglas(this.gTiS);if(L.includes('hamster')){this.tiKa=new Kaefig(this.gTiS);this.tiRad=0}this.tiR='';if(TIERSZENEN[this.name]&&!this.tierOk(this.name))this.starte('pause')},
  tierOk(n){return !TIERSZENEN[n]||TIERSZENEN[n].some(a=>this.tiListe.includes(a))},
  kaefigRaum(){return (this.ohne||[]).includes('kind')?'flur':'kind'},
  ort(n){return n=='hamsterrad'?this.kaefigRaum():ortVorTi.call(this,n)},
  /* Je Runde höchstens zwei Tierszenen */
  mischeBeutel(){const r=mischeVorTi.call(this).filter(n=>!TIERSZENEN[n]),l=Object.keys(TIERSZENEN).filter(n=>this.tierOk(n)&&this.raumOk(n)).sort(()=>Math.random()-.5).slice(0,2);for(const n of l)r.splice(Math.floor(Math.random()*(r.length+1)),0,n);return r},
  /* Welche Tiere sind gerade im Raum? */
  tiereDa(){const r=this.r;return(this.tiListe||[]).filter(a=>this.ti[a]?this.ti[a].r==r:a=='hamster'?r==this.kaefigRaum():r=='wohn')},
  /* Wo im Raum gerade Tiere sind, als Rechtecke [links,oben,rechts,unten,Gewicht]. Danach weicht der Textkasten aus */
  tierKasten(){const r=this.r,L=[];for(const T of Object.values(this.ti||{}))if(T.r==r){const [b,h]=TIERKASTEN[T.art],s=T.gr,u=T.y-(T.hoch||0);L.push([T.x-b*s,u-h*s*(T.pose=='lieg'||T.pose=='schlaf'?.65:1),T.x+b*s,u])}const N=this.tiNapf;if(N&&N.r==r)L.push([N.x-36,N.y-26,N.x+36,N.y]);if(r=='wohn')for(const {o}of this.tiVo||[])L.push([o.X-60,o.Y-55,o.X+60,o.Y+75,1]);return L},
  ti2(T){return Object.values(this.ti).filter(o=>o!==T&&o.r)},
  /* Liegt oder sitzt er selbst dort, wo die Katze liegt? */
  sofaVoll(){return this.r=='wohn'&&(!!this.imBett||this.name=='sofaschlaf'||this.f.y<470&&this.f.x>1030&&this.f.x<1190)},
  tiSteht(){return this.tiStill>.8},
  simsX(){return (RAEUME[this.r].scheibe||0)+(this.r=='wohn'&&this.tiGl?212:190)},
  /* Ist der Platz da und frei? */
  raumPlatz(p,T){const r=this.r;if(p=='sims'?RAEUME[r].scheibe==null||r=='kueche'||['nachtwache','regenfenster','unwetter'].includes(this.name):p=='sofa'?r!='wohn'||this.sofaVoll():r!='schlaf')return false;return !this.ti2(T).some(o=>o.ort==p)},
  /* Neuer Raum: Wer ist schon da, wer kommt nach? */
  tiRaum(){const r=this.r,L=Object.values(this.ti),P=Math.min(.7,1.5/Math.max(1,L.length));let da=0;this.tiNapf=null;for(const T of L.sort(()=>Math.random()-.5)){const b=T.b;T.r='';T.gen=null;T.befehl=false;T.ort='boden';T.hoch=T.dreh=0;T.springt=T.weicht=T.hinten=false;T.flieht=0;b.lauf=0;b.zu=false;b.wedel=false;b.nicken=0;T.naechst=this.t+wuerfel(35,110);if(r=='haus'||da>=2||Math.random()>P)continue;da++;
      if(T.art=='hund'&&!this.schlafzeit){T.naechst=this.t+wuerfel(1.5,4);continue}if(!this.schlafzeit&&Math.random()<.35){T.naechst=this.t+wuerfel(4,16);continue}this.tiSetze(T)}},
  tiSetze(T){const b=T.b,N=this.schlafzeit,f=this.f;T.r=this.r;T.bis=this.t+wuerfel(80,220);T.y=TIERMASS[T.art].bahn;T.gr=boden(T.y);T.dir=Math.random()<.5?1:-1;const m=klemm(f.x+f.dir*70,450,Math.max(450,this.RB-450));for(let i=0;i<14;i++){T.x=klemm(m+wuerfel(-300,300),130,this.RB-130);if(Math.abs(T.x-f.x)>170)break}if(T.art!='schildkroete')T.dir=T.x<f.x?1:-1;let p=N?'schlaf':Math.random()<.5?'lieg':'sitz';
    if(T.art=='katze'){const o=['bett','sofa','sims'].filter(o=>(N?o!='sims':o!='bett')&&this.raumPlatz(o,T)),w=o[Math.floor(Math.random()*o.length)];if(w&&Math.random()<.75){[T.x,T.y,T.gr]=w=='bett'?BETTPLATZ:w=='sofa'?SOFA:[this.simsX(),SIMSY,.72];T.ort=w;T.dir=-1;p=N?'schlaf':w=='sims'?'sitz':'lieg'}}
    if(T.art=='dackel'&&N&&this.r=='wohn'){[T.x,T.y]=KORB2;T.y-=9;T.x-=8;T.dir=1}if(T.art=='schildkroete')b.raus=N?0:1;else b.p=b.H[p];T.pose=p;b.zu=p=='schlaf'},
  tiHerein(T,links){const [x,,b]=this.sicht||[0,0,900];T.r=this.r;T.ort='boden';T.y=TIERMASS[T.art].bahn;T.gr=boden(T.y);T.bis=this.t+wuerfel(90,240);const l=links??(T.art=='hund'?this.f.x<this.RB/2:Math.random()<.5);T.x=l?x-140:x+b+140;T.dir=l?1:-1;T.pose='steh';T.b.zu=false;T.b.lauf=0;if(T.b.H)T.b.p=T.b.H.steh;else T.b.raus=1},
  hausSchritt(){schrittVorTi.call(this);const t=this.t,f=this.f,dt=this.tiDt=klemm(t-this.tiT,0,.1);this.tiT=t;if(!this.tiListe.length){if(this.tiK0!==false){this.tiK0=false;this.gTiK.style.display=this.gTiKv.style.display=this.gTiN.style.display='none'}return}
    this.tiStill=Math.abs(f.x-this.tiFx)<.05?this.tiStill+dt:0;this.tiFx=f.x;const r=this.r,neu=r!==this.tiR;if(neu){this.tiR=r;this.tiRaum()}
    const korb=r=='wohn'&&!!this.ti.dackel;if(korb!==this.tiK0){this.tiK0=korb;this.gTiK.style.display=this.gTiKv.style.display=korb?'':'none'}
    const L=Object.values(this.ti),laut=this.laeutet!==this.tiLaeut&&t-this.laeutet<1.5;if(laut)this.tiLaeut=this.laeutet;const R=this.sgF||(r=='wohn'?this.sg:null);
    for(const T of L){const b=T.b;if(!T.r){if(!T.befehl&&r!='haus'&&t>T.naechst&&!this.schlafzeit&&!this.ruhig&&this.sicht&&!this.schwarz&&!this.hinter){if(L.filter(o=>o.r).length<2)this.tiHerein(T);else T.naechst=t+wuerfel(20,60)}b.zeige(!!T.r);if(!T.r&&!T.befehl)continue}
      if(!T.befehl){if(laut&&!T.springt&&(T.art=='hund'||T.art=='dackel'))T.gen=tiHorch(T,this);else if(R&&T.ort=='boden'&&!T.flieht&&T.art!='schildkroete'&&Math.abs(R.x-T.x)<210&&!T.springt){T.flieht=t;T.gen=tiFlucht(T,this,R.x)}if(T.flieht&&t-T.flieht>15)T.flieht=0;const weg=T.ort=='sims'&&!this.raumPlatz('sims',T)||T.ort=='sofa'&&this.sofaVoll();if(weg&&!T.springt&&!T.weicht){T.weicht=true;T.gen=tiWeg(T,this)}if(T.ort=='boden')T.weicht=false}
      if(!T.gen&&!(this.ruhig&&!T.befehl)){T.gen=tiAlltag(T,this)}if(T.gen&&dt>0){if(T.gen.next().done)T.gen=null}
      if(!T.r){b.zeige(false);continue}if(T.ort=='boden'&&!T.springt)T.gr=boden(T.y);const v=T.ort=='boden'||T.springt?!T.hinten&&T.y>f.y||this.imBett&&T.y>510:T.ort=='bett'&&!!this.imBett;if(v!==T.vorn){T.vorn=v;(v?this.gTiV2:this.gTiH2)[T.art].append(b.g)}
      const [x,,B]=this.sicht||[0,0,900];b.zeige(T.x>x-190&&T.x<x+B+190);if(b.an)b.zeichne({x:T.x,y:T.y,s:T.gr,dir:T.dir,hoch:T.hoch,dreh:T.dreh,oben:T.ort!='boden'},t)}
    const N=this.tiNapf,na=!!N&&N.r==r;this.gTiN.style.display=na?'':'none';if(na){const s=boden(N.y);setz(this.gTiN,'transform',`translate(${r1(N.x)} ${N.y}) scale(${s.toFixed(3)})`);this.tiNn.style.display=N.art=='napf'?'':'none';this.tiNs.style.display=N.art=='salat'?'':'none';setz(this.tiNs,'opacity',(N.da??1).toFixed(2))}
    if(this.tiGl){this.tiGl.zeige(r=='wohn');if(r=='wohn'){if(this.tiGl.futter>0)this.tiGl.futter=Math.max(0,this.tiGl.futter-dt*.12);this.tiGl.zeichne({x:GLASORT[0],y:GLASORT[1],s:GLASORT[2]},t)}}
    if(this.tiKa){const k=this.kaefigRaum(),an=r==k;this.tiKa.zeige(an);if(an){if(!(t<this.tiRadBis)){this.tiRadBis=t+wuerfel(7,20);this.tiRadZ=(this.z.nacht?Math.random()<.65:Math.random()<.12)&&!this.ruhig?1:0}this.tiRad+=klemm((this.tiRadZ||0)-this.tiRad,-dt*1.2,dt*1.2);const [x,y,s]=KAEFIG[k];this.tiKa.zeichne({x,y,s,rennt:this.tiRad,zu:!this.z.nacht&&this.name!='hamsterrad'},t)}}
    for(const b of this.tiVo||[]){b.zeige(r=='wohn');if(r!='wohn'){b.o.f=null;b.ab=0;continue}this.vogelSchritt(b,t,dt)}},
  /* Der Vogel sieht sich um und dreht selten eine Runde */
  vogelSchritt(b,t,dt){const o=b.o,f=this.f;o.zu=!!this.schlafzeit&&!b.wach;if(b.ab){const q=(t-b.ab)/6.4;if(q>=1){b.ab=0;o.f=null;b.schw=7;b.flugAb=t+wuerfel(150,420)}else{const w=q*Math.PI*2,e=Math.min(1,q*6,(1-q)*6),s=o.X>950?-1:1,V=this.sicht[1];o.f=[o.X+s*230*(1-Math.cos(w)),Math.max(V+105,o.Y+38+(Math.sin(w*1.5)*26-10)*e),Math.cos(w/2+Math.PI/2-1.2)<0?s*(q<.5?1:-1):s*(q<.5?1:-1),(q<.5?-6:4)*e]}}
    else if(t>b.flugAb&&!o.zu&&!this.ruhig&&!b.wach&&this.name!='vogelfutter')b.ab=t;b.schw*=1-dt*.5;o.schaukel=1.4+b.schw;if(!b.wach){if(!(t<b.blickBis)){b.blickBis=t+wuerfel(2,7);b.kz=Math.random()<.35?-1:1;b.kw=wuerfel(-8,10);if(Math.random()<.4)o.dir=f.x<o.X?-1:1}}o.kd+=klemm((b.kz??1)-o.kd,-dt*9,dt*9);o.kopf+=klemm((b.kw||0)-o.kopf,-dt*60,dt*60);b.zeichne(o,t)},

  /* ---------- Tiere in Szenen ---------- */
  /* Holt eines der genannten Tiere an einen Platz. platz: {x,y,dir,pose,sofa} */
  async tiHol(arten,P,max=26){const L=arten.map(a=>this.ti[a]).filter(Boolean),da=L.filter(T=>T.r==this.r),l=da.length?da:L,T=l[Math.floor(Math.random()*l.length)];if(!T)return null;const F=this;T.befehl=true;T.fertig=false;const alt=T.gen;T.gen=(function*(){while(T.springt&&alt&&!alt.next().done)yield;if(T.r!=F.r)F.tiHerein(T,P.links);if(P.sofa&&T.ort=='sofa'){}else{yield*tiRunter(T,F);yield*tiGeh(T,F,P.sofa?SOFA[0]+44:P.x,P.sofa?null:P.y,T.art=='schildkroete'?46:T.art=='hund'?170:120);if(P.sofa)yield*tiSprung(T,F,...SOFA,'sofa')}T.dir=P.dir;T.hinten=!!P.hinten;yield*tiPose(T,F,P.pose,.6);T.fertig=true;for(;;)yield})();
    for(let i=0;i<max*4&&!T.fertig;i++)await this.warte(.25);return T},
  tiTu(T,fn){T.gen=(function*(F){yield*fn(T,F);for(;;)yield})(this)},
  tiFrei(){for(const T of Object.values(this.ti||{}))if(T.befehl){T.befehl=T.hinten=false;T.b.nicken=0;T.b.wedel=false;T.gen=null;if(T.springt){T.springt=false;T.hoch=T.dreh=0;T.ort='boden';T.y=TIERMASS[T.art].bahn}T.bis=Math.max(T.bis,this.t+20);if(!T.r)T.naechst=this.t+30}for(const b of this.tiVo||[])b.wach=false},
  /* Beugt sich hinunter und stellt etwas auf den Boden */
  async tiStell(ding,x,y){const f=this.f,s=f.s,X=Math.abs(x-f.x)/s,Y=(y-f.y)/s;f.dir=x>f.x?1:-1;this.gesicht('runter');await this.haltung(beidPose([X+2,Y-22],[X-40,Y-66],80,26),.95);await this.warte(.15);f.halte('');this.tiNapf={r:this.r,x,y,art:ding};f.hr='locker';await this.haltung('hoch',.6);await this.haltung('steh',.7);this.gesicht('ernst')},
  async fuettern(){const f=this.f,P=[1000,592]; // Der Napf
    await this.geh(640,508);f.dir=1;this.gesicht('runter');f.hr='griff';await this.greif(700,322,.8);await this.warte(.5);f.halte('napf');await this.haltung('tasse',.7);this.gesicht('ernst');await this.warte(.4);await this.geh(P[0]-70,560,{tasse:1});await this.tiStell('napf',...P);await this.geh(P[0]-190,556);f.dir=1;await this.haltung('tasche',.6);
    const T=await this.tiHol(TIERSZENEN.fuettern,{x:P[0]+(this.ti.hund&&!this.ti.katze&&!this.ti.dackel?118:72),y:P[1]+2,dir:-1,pose:'steh',links:false});if(!T)return;const d={hund:122,katze:62,dackel:92}[T.art]*boden(P[1]);
    this.tiTu(T,function*(T,F){yield*tiGeh(T,F,P[0]+d,P[1]+2,60);T.dir=-1;yield*tiPose(T,F,'fress',.6);T.b.wedel=T.art!='katze';for(;;){T.b.nicken=Math.sin(F.t*8)*2.6;yield}});await this.warte(2.4);if(this.melde)this.melde(NAMEN.fuettern,'tier_frisst');this.gesicht('laechelt');await this.haltung('schraenk',.8);await this.warte(4.6);this.gesicht('halb');await this.warte(1.6);
    this.tiTu(T,function*(T,F){T.b.nicken=0;yield*tiPose(T,F,'steh',.5);yield*tiPose(T,F,'sitz',.6)});await this.warte(1.8);this.gesicht('laechelt');await this.warte(1.4);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.6)},
  async streicheln(){const f=this.f; // Auf dem Sofa
    await this.setzen(1010);this.blick=this.handy?1040:null;await this.haltung('lehnt',.8);this.gesicht('halb');await this.warte(1);const L=TIERSZENEN.streicheln.filter(a=>this.ti[a]),a=L[Math.floor(Math.random()*L.length)],gr=a=='hund';const T=await this.tiHol([a],gr?{x:1162,y:548,dir:-1,pose:'sitz',links:false,hinten:true}:{sofa:1,dir:-1,pose:'lieg',links:false});if(!T)return;
    this.gesicht('runter');this.nah(this.handy?1.05:1.3);await this.warte(.4);const Z={hund:[1100,358],katze:[1086,366],dackel:[1086,370],kaninchen:[1090,368]}[a],pose=(x,y)=>h({k:[3,3,11],lehn:4,...greifArm(f.lokal(x,y),106)},SITZ);f.hr='locker';await this.haltung(pose(Z[0]-6,Z[1]),.8);if(this.melde)this.melde(NAMEN.streicheln,'tier_streicheln');T.b.wedel=gr||a=='dackel';if(!gr)this.tiTu(T,function*(T,F){yield*tiRuh(T,F,3);if(T.art!='schildkroete')yield*tiPose(T,F,'schlaf',1.2)});
    await this.tween(7,q=>{const b=Math.sin(q*Math.PI*8);f.p=pose(Z[0]+4+b*13,Z[1]-Math.abs(b)*2)},gleich);this.gesicht('laechelt');await this.haltung('lehnt',.9);await this.warte(3.4);this.gesicht('laechelzu');await this.warte(2.4);this.gesicht('ernst');this.nah(1);this.blick=null;await this.haltung('sitz',.6);await this.aufrecht()},
  async salat(){const f=this.f,P=[640,596]; // Ein Blatt für die Langsamen
    await this.geh(500,540);f.dir=1;await this.haltung('brusttasche',.7);f.hr='griff';f.halte('salat');await this.haltung('tasse',.7);this.gesicht('halb');await this.warte(.9);await this.geh(P[0]-70,560,{tasse:1});await this.tiStell('salat',...P);await this.geh(P[0]-200,552);f.dir=1;await this.haltung('kinn',.7);
    const T=await this.tiHol(TIERSZENEN.salat,{x:P[0]+72,y:P[1]+4,dir:-1,pose:'steh',links:false});if(!T)return;this.gesicht('runter');this.tiTu(T,function*(T,F){if(T.b.H)yield*tiPose(T,F,'fress',.4);for(;;){T.b.nicken=Math.sin(F.t*(T.b.H?17:5))*2.4;yield}});await this.warte(1.4);if(this.melde)this.melde(NAMEN.salat,'tier_salat');
    await this.tween(6,q=>{if(this.tiNapf)this.tiNapf.da=1-q*.999},gleich);this.tiNapf=null;T.b.nicken=0;this.gesicht('laechelt');await this.haltung('hinten',.8);await this.warte(2.4);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.6)},
  async fischfutter(){const f=this.f,[x,y]=GLASORT; // Der Zeuge im Glas
    await this.geh(x+96,514);f.dir=-1;this.gesicht('halb');this.nah(this.handy?1.1:1.4);await this.haltung('kinn',.7);await this.warte(1.8);await this.haltung('brusttasche',.7);f.hr='griff';f.halte('dose');await this.haltung('tasse',.6);this.gesicht('runter');await this.greif(x+14,y-66,.9);const p0=f.p;
    await this.tween(1.6,q=>{const b=Math.sin(q*Math.PI*8)*5;f.p={...p0,ra:[p0.ra[0],p0.ra[1]+b],re:[p0.re[0],p0.re[1]+b*.5]}},gleich);if(this.tiGl)this.tiGl.futter=1.4;await this.haltung('tasse',.7);await this.haltung('brusttasche',.6);f.halte('');f.hr='locker';await this.haltung('hinten',.7);await this.haltung(h({k:[4,5,12],lehn:7},HALTUNG.hinten),.6);await this.warte(4);this.gesicht('laechelt');await this.warte(2);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.6)},
  async vogelfutter(){const f=this.f,V=this.tiVo||[],b=V[Math.floor(Math.random()*V.length)];if(!b)return; // Er sagt nicht viel
    const o=b.o;if(b.ab)await this.warte(6.5);b.wach=true;b.flugAb=this.t+120;await this.geh(o.X-174,514);f.dir=1;this.gesicht('hoch');o.dir=-1;b.kz=1;b.kw=8;this.nah(this.handy?1:1.2);await this.haltung('hinten',.6);await this.warte(1.8);await this.haltung('brusttasche',.7);f.hr='griff';f.halte('nuss');await this.haltung('tasse',.6);await this.warte(.4);
    const Z=[o.X-66,o.Y+6];await this.greif(...Z,1);b.kw=-20;await this.warte(.5);f.halte('');b.schw=4;b.kw=14;await this.warte(.3);f.hr='locker';await this.haltung('steh',.7);b.kw=-6;await this.haltung('schraenk',.7);this.gesicht('halb');for(let i=0;i<3;i++){b.kw=16;await this.warte(.25);b.kw=-4;await this.warte(.5)}await this.warte(1.6);this.gesicht('laechelt');await this.warte(1.8);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.6)},
  async hamsterrad(){const f=this.f,[x,y]=KAEFIG[this.r]||KAEFIG.kind; // Er läuft und kommt nicht an
    await this.geh(x-108,514);f.dir=1;this.gesicht('halb');this.nah(this.handy?1.1:1.4);this.tiRadZ=0;this.tiRadBis=this.t+60;await this.haltung('kinn',.7);await this.warte(1.4);await this.haltung('brusttasche',.7);f.hr='griff';f.halte('nuss');await this.haltung('tasse',.6);await this.greif(x-30,y-82,.8);await this.warte(.4);f.halte('');f.hr='locker';await this.haltung('steh',.6);this.gesicht('runter');await this.warte(1.2);
    this.tiRadZ=this.ruhig?0:1;await this.haltung('schraenk',.8);await this.warte(4.5);this.gesicht('laechelt');await this.warte(2);this.tiRadBis=this.t+wuerfel(4,12);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.6)}
});
Film.prototype.ruhe=function(){ruheVorTi.call(this);this.tiFrei()};
