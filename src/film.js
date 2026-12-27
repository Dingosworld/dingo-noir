/* Ablauf im Noir-Stil: Uhr, Szenen, Licht, Kamera. Noch ohne Home Assistant. */
const ABBRUCH={abbruch:true},VORN=582;
const weich=t=>t*t*(3-2*t),gleich=t=>t,wuerfel=(a,b)=>a+Math.random()*(b-a);

/* Der Fall: Fundstücke an der Pinnwand, Mitte des Zettels, Faden zu früheren Stücken */
const FALL=[
  {o:[478,176],b:44,h:34,w:-2,f:'#b9a878',i:'<path d="M-22 6L-6 -8L4 2L12 -6L22 4V17H-22Z" fill="#5b4a34"/><path d="M-4 17V-2H10V17Z" fill="#07090c"/><path d="M0 3H4V8H0Z" fill="#ffc24a"/>'},
  {o:[418,134],b:36,h:30,w:4,f:'#cdbb8c',i:'<path d="M-18 -4Q-6 -10 2 0T18 2M-8 -15V15M6 -15Q2 0 8 15" stroke="#07090c" stroke-width="1.6" fill="none"/><path d="M-3 3L3 9M3 3L-3 9" stroke="#b8301a" stroke-width="2.4"/>',z:[0]},
  {o:[542,132],b:38,h:32,w:-5,f:'#b9a878',i:'<path d="M-6 -13V-2L-13 6Q-15 12 -8 12H6Q11 11 10 5L6 -2V-13Z" fill="#b8301a" stroke="#07090c" stroke-width="2"/><path d="M-6 -8H6M-6 -4H6" stroke="#07090c" stroke-width="1.4"/>',z:[0]},
  {o:[412,216],b:40,h:30,w:-3,f:'#8fa09a',i:'<path d="M-20 4H20V15H-20Z" fill="#2c4a55"/><path d="M-9 6Q0 -4 9 6Z" fill="#d9a23c"/><path d="M0 1Q-2 -6 2 -10M2 -10Q-5 -13 -8 -8M2 -10Q8 -13 11 -7" stroke="#07090c" stroke-width="2" fill="none"/>',z:[0,1]},
  {o:[546,214],b:34,h:32,w:6,f:'#efe0b6',i:'<circle cx="-5" cy="-4" r="5.5" fill="none" stroke="#07090c" stroke-width="3"/><path d="M-1 0L10 10M6 6L10 3M9 9L13 6" stroke="#07090c" stroke-width="3" fill="none"/>',z:[0,2]},
  {o:[480,232],b:46,h:24,w:2,f:'#efe0b6',i:'<text text-anchor="middle" y="5" font-family="Georgia,serif" font-weight="700" font-size="14" fill="#07090c">23 UHR</text>',z:[3,4]},
  {o:[480,124],b:36,h:38,w:1,f:'#a9925e',i:'<path d="M-18 19Q-16 6 -6 5V0H6V5Q16 6 18 19Z" fill="#07090c"/><path d="M-9 -2Q0 6 9 -2V-6H-9ZM-14 -6Q0 -11 14 -6Q0 -3 -14 -6ZM-8 -7L-6 -15H6L8 -7Z" fill="#07090c"/>',z:[1,2,0]}];

class Film{
  constructor(fenster){this.fenster=fenster;this.z={nacht:true,steh:true,regen:true};this.r='wohn';this.an={wohn:true,flur:true,kueche:true,ess:true,schlaf:true,kind:true,bad:true,buero:true,hwr:true,dach:true,garage:true,garten:true};this.bilder=new Map();
    const C=k=>{const c=document.createElement('canvas');c.className=k;return c};this.cR=C('raum');this.cD=C('dunkel');this.svg=el('svg',{class:'live',preserveAspectRatio:'none'});this.cS=document.createElement('div');this.cS.style.cssText='position:absolute;inset:0;background:#050708;opacity:0;pointer-events:none';this.fest=el("svg",{class:"live",preserveAspectRatio:"none"});this.glas=el("svg",{class:"live",preserveAspectRatio:"none"});for(const c of[this.cR,this.cD]){flaeche(c);c.addEventListener('contextrestored',()=>{if(this.raumDa){this.bilder.clear();this.raum().catch(()=>{})}})}fenster.append(this.cR,this.fest,this.glas,this.svg,this.cD,this.cS);
    this.gW=el('g',{},this.svg);this.gFall=el("g",{},this.fest);this.gP=el('g',{},this.svg);this.gK=el('g',{},this.svg);this.gS=el("g",{},this.glas);this.gT=el("g",{},this.fest);this.gF=el('g',{},this.svg);this.gV=el('g',{},this.svg);this.gE=el('g',{},this.svg);this.hinter=null;this.schwarz=0;this.kuehl=0;this.besuch=false;this.laeutet=-9;this.tuerAuf={};
    this.t=0;this.tweens=[];this.takte=new Set();this.auto=true;this.beutel=[];this.name='';this.nb=2;this.kam={x:470,y:310,z:1};this.zoom=1;this.zoomAn=true;this.handy=false;this.fall=2;this.lauf=0;this.dreht=0;this.arm=0;this.platteDrauf=false;this.fadenT=1}
  get RB(){return this.breit(this.r)}
  async laden(){await teileLaden();await Promise.all(['k_ernst','rumpf'].map(scheinTeil));this.f=new Figur(this.gF);this.regenBauen();this.plattenspieler();this.fallZeichnen();this.essBauen();this.schlafBauen();this.kindBauen();this.badBauen();this.bueroBauen();this.hwrBauen();this.dachBauen();this.garageBauen();this.gartenBauen();this.hausBauen();await this.raum()}
  raum(x){return this.laufend=this.raumNeu(x)}
  async raumNeu(x){if(x){if('steh'in x)this.an[this.r]=!!x.steh;for(const k of['nacht','regen'])if(k in x)this.z[k]=!!x[k]}this.z.steh=this.an[this.r];const n=++this.lauf;let r,s;for(let i=0;;i++){let F=null;try{[r,s]=await this.bildVon(this.r)}catch(e){F=e}if(n!==this.lauf)return this.laufend;if(!F&&!bildLeer(r))break;this.bilder.clear();if(i<2)continue;if(F)throw F;break}
    const zg=(c,q)=>{if(!q){c.style.display='none';return}c.width=q.width;c.height=q.height;c.style.width=this.RB+'px';c.style.height=RH+'px';flaeche(c).drawImage(q,0,0);c.style.display=''};zg(this.cR,r);if(this.r=='ess')this.tischKante(r);if(this.r=='buero')this.schreibKante(r);zg(this.cD,s);this.schleierBild=s;this.raumDa=true;this.fsH=null;this.ebenen();this.vorrat(n)}
  /* Wächter: Fehlt die Rückwand, wird der Raum neu gezeichnet. Klappt es nicht gleich, werden die Abstände länger */
  rueckwand(jetzt=Date.now()){if(this.rwLaeuft||jetzt<(this.rwNaechst||0))return;this.rwNaechst=jetzt+2000;if(!this.raumDa||!bildLeer(this.cR)){this.rwPause=0;return}this.rwPause=Math.min(60e3,(this.rwPause||1000)*2);this.rwNaechst=jetzt+this.rwPause;this.rwLaeuft=true;this.bilder.clear();this.raum().catch(()=>{}).then(()=>{this.rwLaeuft=false})}
  /* Nachbarräume in Ruhe vorzeichnen, damit der Raumwechsel nicht stockt */
  async vorrat(n){const w=this.wartet||this.beutel[this.beutel.length-1];for(const nach of[this.ort(w)||w,'flur']){if(!RAEUME[nach]||nach==this.r)continue;await new Promise(w=>setTimeout(w,500));if(n!==this.lauf)return;await this.bildVon(nach)}}
  /* Raumbilder werden nur bei neuem Licht gezeichnet; die vier zuletzt gebrauchten bleiben liegen */
  bildVon(r){const z={nacht:this.z.nacht,steh:this.an[r]},k=r+(z.nacht?'N':'T')+(z.steh?1:0),C=this.bilder;let v=C.get(k);if(v)C.delete(k);else{this.ordne();const d=schleier(r,z),B=RAEUME[r].b;v=Promise.all([rastern(MALER[r](z),Math.min(4096,B*2),RH*2,true),d&&rastern(d,B/2,RH/2,true)])}C.set(k,v);v.catch(()=>C.delete(k));if(C.size>4)C.delete(C.keys().next().value);return v}
  regenBauen(){this.gW.innerHTML='<clipPath id="sch4"><path d="M82 112H157V204H82ZM171 112H246V204H171ZM82 216H157V312H82ZM171 216H246V312H171Z"/></clipPath><g clip-path="url(#sch4)"><path fill="#cfe0dc" opacity=".6"/></g>';this.rp=this.gW.lastChild.firstChild;sd=99;this.rt=Array.from({length:46},()=>[ab(76,262),ab(0,240),ab(16,40),ab(240,360)])}
  plattenspieler(){this.gP.innerHTML=`<ellipse cx="1412" cy="378" rx="42" ry="7.5" fill="#3a3630" stroke="${I}" stroke-width="2.4"/><g data-p><ellipse cx="1412" cy="376" rx="38" ry="6.4" fill="${I}"/><path data-g fill="#d9963c" opacity=".55"/><ellipse cx="1412" cy="376" rx="12" ry="2.2" fill="#b8391f"/></g><path data-a fill="none" stroke="#d9cfae" stroke-width="3" stroke-linecap="round"/><circle cx="1466" cy="372" r="4" fill="#d9a23c" stroke="${I}" stroke-width="1.6"/>`;const q=s=>this.gP.querySelector(`[data-${s}]`);this.pl={p:q('p'),g:q('g'),a:q('a')}}
  fallZeichnen(){const S=this.fall,q=[];for(let i=0;i<S;i++){const c=FALL[i];q.push(`<g transform="translate(${c.o}) rotate(${c.w})"><path d="M${-c.b/2+3} ${-c.h/2+4}h${c.b}v${c.h}h${-c.b}Z" fill="${I}"/><path d="M${-c.b/2} ${-c.h/2}h${c.b}v${c.h}h${-c.b}Z" fill="${c.f}" stroke="${I}" stroke-width="2"/>${c.i}</g>`)}
    const F=[];for(let i=0;i<S;i++)(FALL[i].z||[]).forEach((j,n)=>{const a=FALL[i].o,b=FALL[j].o,A=[a[0],a[1]-FALL[i].h/2+3],E=[b[0],b[1]-FALL[j].h/2+3];F.push(`<path data-n="${i}" d="M${E}Q${(A[0]+E[0])/2} ${(A[1]+E[1])/2+5} ${A}" pathLength="1" stroke-dasharray="1 1" fill="none" stroke="#d0341c" stroke-width="2"/>`)});
    this.gFall.innerHTML=q.join('')+F.join('')+FALL.slice(0,S).map(c=>`<circle cx="${c.o[0]}" cy="${c.o[1]-c.h/2+3}" r="3" fill="#d9a23c" stroke="${I}" stroke-width="1.2"/>`).join('');this.neu=[...this.gFall.querySelectorAll(`[data-n="${S-1}"]`)];this.faden(this.fadenT)}
  faden(q){this.fadenT=q;this.neu.forEach(e=>e.setAttribute('stroke-dashoffset',(1-q).toFixed(3)))}
  /* ---------- Bausteine ---------- */
  tween(d,fn,k=weich){if(this.stopp){this.stopp=false;return Promise.reject(ABBRUCH)}return new Promise((ok,nein)=>this.tweens.push({von:this.t,d,fn,k,ok,nein}))}
  warte(s){return this.tween(s,()=>{})}
  neben(p){p.catch(()=>{})}
  haltung(n,d=.7,k=weich){const f=this.f,a=f.p,b=typeof n=='string'?HALTUNG[n]:n;d=Math.max(d,drehung(a,b)/210);return this.tween(d,q=>{f.p=mischen(a,b,q)},k)}
  gesicht(n){this.f.kopf=n}
  nah(z){this.zoom=z}
  async aufrecht(){const f=this.f;if(f.p.dy>40){await this.haltung("hoch",.55);await this.haltung('steh',.7)}}
  async geh(x,y=VORN,o={}){await this.aufrecht();const f=this.f,a=[f.x,f.y];if(Math.hypot(x-a[0],y-a[1])<4)return;const sm=((f.y+y)/2-250)/350,weg=Math.hypot(x-a[0],(y-a[1])*1.7)/sm,d=Math.max(this.eile?.8:1,weg/(this.eile||o.tempo||150)),st=f.p;if(Math.abs(x-a[0])>2)f.dir=x>a[0]?1:-1;
    await this.tween(d,q=>{f.x=mix(a[0],x,q);f.y=mix(a[1],y,q);const m=Math.min(1,q*d/.5,(1-q)*d/.4),g=gang(q*weg/SCHRITT,o),b=q<.5?st:(o.ende||h(o.hinten?HALTUNG.hinten:o.tasse?HALTUNG.tasse:{}));f.p=mischen(b,g,m)},gleich)}
  async setzen(x){await this.geh(x,508);const f=this.f;f.dir=1;await this.haltung("hoch",.65);await this.haltung('sitz',.45)}
  /* Beugt sich vor, wenn der Arm allein nicht reicht */
  greifPose(x,y,basis="steh"){const f=this.f,l=f.lokal(x,y),fern=Math.hypot(l[0]-SR[0],l[1]-SR[1])-18,dy=klemm((l[1]+300)*.2,0,26)*klemm((fern-130)/26,0,1),S=[SR[0],SR[1]+dy],D=-255+dy,ho=mix(l,S,18/Math.max(20,Math.hypot(l[0]-S[0],l[1]-S[1])));let w=0,z=ho;for(;w<30;w+=.25){const a=-w*Math.PI/180,Y=ho[1]-D;z=[ho[0]*Math.cos(a)-Y*Math.sin(a),D+ho[0]*Math.sin(a)+Y*Math.cos(a)];if(Math.hypot(z[0]-S[0],z[1]-S[1])<OA+UA-6)break}
    const L=dy>1?{ll:knick([-18,-262+dy],[-26,-27],117,118,-1),rl:knick([23,-262+dy],[34,-27],117,118,-1),le:[-52,-311+dy],la:[-42,-234+dy]}:{};return h({...L,dy,...greifArm(z,dy),lehn:w,k:[3,2,10*dy/26]},HALTUNG[basis])}
  /* Steht er zu dicht vor einem tiefen Ziel, geht er beim Zugreifen einen kleinen Schritt zurück. So bleibt der Arm leicht gebeugt,
     statt dass der Ellbogen hoch zur Seite muss. */
  greif(x,y,d=.7,basis){const f=this.f,a=f.p,l=f.lokal(x+(this.vs||0),y),X=l[0]-SR[0],Y=l[1]-SR[1],R=154;let w=0;if(Y>80&&Y<R-20&&X>0&&Math.hypot(X,Y)<140&&!this.du&&!(a.dy>40)&&!(a.flach>.1))w=Math.min(62,Math.sqrt(R*R-Y*Y)-X);
    const x0=f.x,x1=klemm(x0-f.dir*w*f.s,60,this.RB-60);w=Math.abs(x1-x0)/f.s;if(w<8)return this.haltung(this.greifPose(x,y,basis),d);
    f.x=x1;const b=this.greifPose(x,y,basis);f.x=x0;return this.rueck(x1,b,d)}
  /* Kleiner Schritt rückwärts bis x1 mit Blick nach vorn, endet in Haltung b */
  rueck(x1,b,d=.7){const f=this.f,a=f.p,x0=f.x,w=Math.abs(x1-x0)/f.s;b=typeof b=='string'?HALTUNG[b]:b;return this.tween(Math.max(d,.95,drehung(a,b)/210),q=>{f.x=mix(x0,x1,q);const p=mischen(a,b,q),fuss=(k,u)=>{const v=weich(klemm(u,0,1)),z=p[k][2];return knick(p[k][0],[z[0]+w*(q-v),z[1]-11*Math.sin(Math.PI*v)],117,118,-1)};p.ll=fuss("ll",q*2);p.rl=fuss("rl",q*2-1);f.p=p})}
  ruhe(){const f=this.f;this.weglegen();f.halte('');f.hl=f.hr='locker';f.blatt=0;f.kippe=0;this.gesicht('ernst');this.zoom=1;this.faden(1);this.eile=0;this.besuch=false;this.brief=false;this.milch=false;
    if(this.hinter){this.tuerAuf[this.hinter.nach]=1;this.hinter=null}if(this.schwarz>0){const s=this.schwarz;this.neben(this.tween(.3,q=>{this.schwarz=s*(1-q)}))}if(this.kuehl>0){const s=this.kuehl;this.neben(this.tween(.5,q=>{this.kuehl=s*(1-q)}))}
    const d=this.inTuer();for(const t of RAEUME[this.r].tueren){const a=this.tuerAuf[t.nach]||0;if(a>0&&t!==d)this.neben(this.tween(.5,q=>{this.tuerAuf[t.nach]=a*(1-q)}))}}
  /* Was er bei einer Unterbrechung noch hält, blendet kurz aus statt zu verschwinden */
  weglegen(){const f=this.f,n=f.haelt;if(!n)return;const g=el('g',{transform:f.g.getAttribute('transform')},this.gE);g.append(f.D[n].cloneNode(true));this.neben(this.tween(.35,q=>{g.setAttribute('opacity',1-q);if(q>=1)g.remove()}));setTimeout(()=>g.remove(),1500)}

  /* ---------- Szenen ---------- */
  async kaffee(){const f=this.f; // U10
    await this.geh(418,512);f.dir=-1;this.gesicht('runter');await this.greif(372,388);await this.warte(.3);f.halte('tasse');f.hr='griff';await this.haltung('tasse',.7);this.gesicht('ernst');await this.warte(.4);
    await this.geh(262,516,{tasse:1,tasche:1});f.dir=-1;await this.haltung('tasse',.3);this.nah(1.3);await this.warte(1.6);
    for(let i=0;i<3;i++){await this.haltung('trink',.8);this.gesicht('zu');await this.warte(.7);this.gesicht('ernst');await this.haltung('tasse',.8);await this.warte(wuerfel(1.2,2.2));if(i==1){this.gesicht('hoch');await this.warte(1.2);this.gesicht('ernst')}}
    this.nah(1);await this.geh(418,512,{tasse:1,tasche:1});f.dir=-1;await this.greif(372,388);f.halte('');f.hr='locker';await this.haltung('steh',.7)}
  async zeitung(){const f=this.f; // U21
    await this.setzen(850);f.halte('zeitung');f.hl=f.hr='griff';await this.haltung('lies',.8);this.gesicht('runter');this.nah(1.3);
    for(let i=0;i<3;i++){await this.warte(2.6);if(i<2){await this.tween(1,q=>{f.blatt=q});f.blatt=0}if(i==1){this.gesicht('ernst');await this.haltung(h({k:[2,0,-2]},HALTUNG.lies),.6);await this.warte(1.4);this.gesicht('runter');await this.haltung('lies',.6)}}
    f.halte('');f.hl=f.hr='locker';this.gesicht('zu');await this.haltung('lehnt',.9);await this.warte(2.2);this.gesicht('ernst');this.nah(1);await this.warte(.6);await this.aufrecht()}
  async platte(){const f=this.f; // WO2
    if(this.dreht){await this.geh(1376,512);f.dir=1;await this.greif(1440,372);this.neben(this.tween(.6,q=>{this.arm=1-q}));await this.warte(.5);this.dreht=0;await this.haltung('steh',.6)}
    await this.geh(1290,512);f.dir=1;this.gesicht('runter');await this.greif(1352,440);await this.warte(.4);f.halte('platte');f.hr='griff';this.platteDrauf=false;await this.haltung('tasse',.7);this.gesicht('ernst');this.nah(1.25);await this.warte(1);
    await this.geh(1352,512,{tasse:1});await this.greif(1406,366);f.halte('');f.hr='zeig';this.platteDrauf=true;await this.warte(.4);this.dreht=1;await this.greif(1444,366,.5);await this.tween(.8,q=>{this.arm=q});f.hr='locker';await this.haltung('tasche',.7);this.gesicht('zu');
    for(let i=0;i<5;i++)await this.tween(1.15,q=>{const b=Math.sin(q*Math.PI);f.p={...HALTUNG.tasche,k:[1,b*1.5,b*4],rf:-9*b}},gleich);
    this.gesicht('laechelt');await this.warte(1);this.nah(1);if(this.vs)await this.haltung('schraenk',.9);else{await this.setzen(1010);await this.haltung('lehnt',.9)}this.gesicht('laechelzu');await this.warte(4);this.gesicht('ernst');await this.aufrecht()}
  async gruebeln(){const f=this.f; // U7
    await this.haltung('hinten',.6);for(const x of[760,330,640]){this.gesicht('runter');await this.geh(x,VORN,{hinten:1,senk:1,tempo:112});await this.haltung('hinten',.25);await this.warte(.8)}
    await this.geh(600,530,{hinten:1,tempo:112});f.dir=-1;this.nah(1.3);this.gesicht('ernst');await this.haltung('kinn',.8);await this.warte(1.6);this.gesicht('halb');await this.warte(1.2);this.gesicht('hoch');await this.haltung(h({k:[0,0,-3]},HALTUNG.kinn),.4);await this.warte(1);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.7)}
  async spur(){const f=this.f; // BU2, der Fall
    if(this.fall>=FALL.length){this.fall=1;this.fallZeichnen()}
    const c=FALL[this.fall];await this.geh(Math.min(c.o[0],FALL[(c.z||[0])[0]].o[0])+(c.o[0]<450?118:132),522);f.dir=-1;f.hr='griff';f.halte('zettel');this.gesicht('runter');await this.haltung('zettelNah',.8);this.nah(1.45);await this.warte(1.6);this.gesicht('ernst');
    f.hr='zeig';await this.greif(c.o[0],c.o[1],1);await this.warte(.35);f.halte('');this.fadenT=0;this.fall++;this.fallZeichnen();await this.warte(.5);
    const z=FALL[(c.z||[0])[0]].o;await this.tween(1.3,q=>{f.p=this.greifPose(mix(c.o[0],z[0],q),mix(c.o[1],z[1],q));this.faden(q)});this.faden(1);await this.warte(.4);f.hr='locker';await this.haltung('steh',.7);
    await this.geh(690,560);f.dir=-1;this.nah(1.2);await this.haltung('schraenk',.8);await this.warte(1.6);this.gesicht('halb');await this.warte(1.4);this.gesicht('ernst');await this.haltung(h({k:[1,0,-4]},HALTUNG.schraenk),.6);await this.warte(1);this.nah(1);await this.haltung('steh',.7)}
  async strecken(){const f=this.f;await this.aufrecht();this.gesicht("gaehnt");await this.haltung("brust",.8);await this.haltung("streck",1.1);await this.warte(.9);this.gesicht("zu");await this.haltung("brust",1);await this.haltung("steh",.9);this.gesicht("ernst")}
  async pause(){const f=this.f,w=Math.random();await this.aufrecht();if(w<.3){this.gesicht('zu');await this.haltung('stirn',.8);await this.warte(1.2)}else if(w<.55){await this.strecken()}else if(w<.8){this.gesicht('runter');await this.haltung('uhr',.7);await this.warte(1.4)}else{this.gesicht('links');await this.haltung(h({k:[-2,0,-3]}),.4);await this.warte(1.3)}this.gesicht('ernst');await this.haltung('tasche',.7);await this.warte(wuerfel(1,2.4))}
  /* ---------- Regie ---------- */
  /* Abgewählte Räume betritt er nicht, was dort spielt, fällt aus */
  raumOk(n){const r=this.ort(n)||(RAEUME[n]?n:'');return !r||!this.ohne||!this.ohne.includes(r)}
  starte(n){if(!this.raumOk(n))return;this.wartet=n;this.stopp=true;const l=this.tweens;this.tweens=[];l.forEach(t=>t.nein(ABBRUCH))}
  async regie(){const N=NAMEN;
    for(;;){let n=this.wartet;this.wartet=null;if(n&&!this.raumOk(n))n=null;if(!n)n=this.nachts();if(!n){if(!this.auto||this.name!='pause')n='pause';else{if(!this.beutel.length)this.beutel=this.mischeBeutel();do n=this.beutel.pop();while(n&&!this.raumOk(n));n=n||'pause'}}
      this.name=n;if(this.melde)this.melde(N[this.ort(n)&&this.ort(n)!==this.r?this.ort(n):n],this.ort(n)&&this.ort(n)!==this.r?this.ort(n):n);this.stopp=false;try{await this.heraus();if(this.ort(n)&&this.ort(n)!==this.r){await this.nach(this.ort(n));if(this.melde)this.melde(N[n],n)}await this[n]();this.ruhe()}catch(e){this.stopp=false;this.ruhe();if(e!==ABBRUCH){console.error(e);await this.warte(1).catch(()=>{})}}}}
  schritt(dt){this.t+=dt;this.rueckwand();if(this.takt)this.takt(this.t);const f=this.f,fe=[];for(const w of[...this.tweens]){const q=w.d>0?Math.min(1,(this.t-w.von)/w.d):1;w.fn(w.k(q));if(q>=1)fe.push(w)}if(fe.length){this.tweens=this.tweens.filter(w=>!fe.includes(w));fe.forEach(w=>w.ok())}
    if(this.t>this.nb){f.blinz=.13;this.nb=this.t+wuerfel(2,5)}else f.blinz=Math.max(0,f.blinz-dt);f.zeichne(this.t);
    if(this.z.regen&&RAEUME[this.r].scheibe!=null){let d='';for(const [x,y0,l,v]of this.rt){const y=84+(y0+this.t*v)%240,X=x-(y-84)*.16;d+=`M${r1(X)} ${r1(y)}l${r1(-l*.16)} ${r1(l)}l1.5 .2l${r1(l*.16-.4)} ${r1(-l)}Z`}this.rp.setAttribute('d',d)}
    if(this.r===this.wo('musik')){const P=this.pl;P.p.style.display=this.platteDrauf?'':'none';if(this.platteDrauf){const w=this.dreht?this.t*3.4:0;let d='';for(const o of[0,Math.PI]){const a=w+o,b=a+.5;d+=`M1412 376L${r1(1412+36*Math.cos(a))} ${r1(376+6*Math.sin(a))}L${r1(1412+36*Math.cos(b))} ${r1(376+6*Math.sin(b))}Z`}P.g.setAttribute('d',d)}setz(P.a,'d',`M1466 371L${r1(mix(1462,1432,this.arm))} ${r1(mix(385,375,this.arm)-Math.sin(this.arm*Math.PI)*6)}`);}this.hausSchritt();
    this.kamera(dt)}
  kamera(dt){const K=this.kam,z=this.zoomAn?this.zoom:1,f=this.f,k=f.kopfOrt(),n=klemm((z-1)*2.6,0,1),e=1-Math.exp(-dt*1.9);const ruhig=(a,b,g)=>Math.abs(b-a)<g?b:a+(b-a)*e;K.z=ruhig(K.z,z,.0006);K.x=ruhig(K.x,(this.blick!=null?this.blick+this.vs:null)??f.x+f.dir*(f.p.flach>.5?5:this.handy?20:70),.12);K.y=ruhig(K.y,mix(310,k[1]+95,n),.12);
    if(this.passend&&this.paR!==this.r){this.paR=this.r;this.passend()}const b=(this.sb||(this.handy?460:900))/K.z,ho=RH/K.z,x=klemm(K.x-b/2,0,this.RB-b),y=klemm(K.y-ho/2,0,RH-ho),m=this.breite/b;this.sicht=[x,y,b,ho];{const v=`${x.toFixed(2)} ${y.toFixed(2)} ${b.toFixed(2)} ${ho.toFixed(2)}`;setz(this.svg,"viewBox",v);setz(this.fest,"viewBox",v);if(SPIEGEL[this.r])setz(this.glas,"viewBox",v);if(this.r=="kind")setz(this.gJ,"viewBox",v);if(this.r=="dach")setz(this.gDl,"viewBox",v);if(this.r=="garten"){setz(this.gGs,"viewBox",v);setz(this.gGw,"viewBox",v)}if(this.r=="haus")setz(this.gGw,"viewBox",v);if(this.r=="garage"){setz(this.gGl,"viewBox",v);setz(this.gGf,"viewBox",v)}}
    const t=`translate(${(-x*m).toFixed(2)}px,${(-y*m).toFixed(2)}px) scale(${m.toFixed(4)})`;if(t!==this.kt){this.kt=t;this.cR.style.transform=this.cD.style.transform=t}}
  messen(){this.breite=this.fenster.clientWidth;this.kt=''}
  los(){this.messen();new ResizeObserver(()=>this.messen()).observe(this.fenster);this.regie();let a=0;const T=z=>{this.schritt(Math.min(.05,(z-a)/1000||0));a=z;requestAnimationFrame(T)};requestAnimationFrame(T)}
}
