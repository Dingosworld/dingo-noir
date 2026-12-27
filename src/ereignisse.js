/* Weitere Meldungen: Paket (E14), Unwetterwarnung (E15), Heizung (E24). Baut auf alltag.js auf. */
Object.assign(NAMEN,{paket:'Ein Paket ist da',unwetter:'Unwetterwarnung',heizung:'Die Heizung springt an'});
Object.assign(ORT,{paket:'flur',unwetter:'flur',heizung:'schlaf'});
ALLTAG.push('paket','unwetter','heizung');
const PAKETTUER=[570,450],PAKETBANK=[350,398],KERZE=[384,398],HEIZ=[1104,1250,356];
const paketBild=()=>{sd=191;return K('M-46 -66H46V0H-46Z','#a97a45',{licht:0,w:2.8,rand:[-2.6,2.2],innen:tusche([zacken([[-46,-66],[-46,0]],[1,.05],22,3.6,3.2),zacken([[-45,-1],[45,-1]],[.1,-1],8,4,2.6),schraff(8,-60,34,56,1.57,14,1.2,20)])})
  +K('M-46 -66H46V-55H-46Z','#c08d52',{licht:0,w:2,innen:tusche(T(-46,-55,0,-54.4,46,-55,2))})+K('M-7 -66H7V-36L3 -39L0 -35L-4 -39L-7 -36Z','#d9c08a',{licht:0,w:1.6})
  +K('M-38 -40H-13V-16H-38Z','#efe0b6',{licht:0,w:1.8,innen:tusche([T(-34,-34,-28,-34,-20,-34,1.5),T(-34,-29,-28,-29,-18,-29,1.3),...[0,3,5,9,12,14].map(i=>R(-34+i,-25,1.6,6))])})+'<path d="M22 -30L29 -21H25.5V-11H18.5V-21H15Z" fill="#8a2a18" stroke="#07090c" stroke-width="1.4"/>'};
const kerzeBild=()=>{sd=192;return K('M-19 -5Q0 1 19 -5L14 3H-14Z','#b98a3a',{licht:0,w:2,rand:[-1.4,1]})+K('M16 -5Q28 -10 27 -1Q24 5 15 0','none',{licht:0,w:2})+K('M-6.5 -38Q0 -41 6.5 -38V-5Q0 -2 -6.5 -5Z','#efe2bc',{licht:0,w:2,rand:[-1.8,0],innen:tusche([zacken([[-6,-36],[-6,-6]],[1,.05],7,2.8,2.2),T(3,-38,4,-32,3.4,-26,1.8)])})+tusche(T(0,-39,.6,-42,0,-45,1.8))};
Object.assign(TEILE,{paket:{box:[-52,-72,104,78],d:paketBild},kerze:{box:[-24,-50,56,58],d:kerzeBild},zuendholz:{box:[-10,-10,48,20],d:()=>K('M-4 -1.6H27V1.6H-4Z','#d9b877',{licht:0,w:1.3})+'<path d="M26 0Q24 -8 33 -7Q31 -4 37 0Q34 6 28 4Z" fill="#ffc24a" stroke="#07090c" stroke-width="1.4"/><circle cx="29" cy="-.6" r="2.4" fill="#fff3c0"/>'}});
Object.assign(HALTORT,{paket:p=>[-24,-2,-p.lehn,-p.lehn],kerze:p=>[4,0,-p.lehn,-p.lehn],zuendholz:p=>[2,0,-p.lehn-24,-p.lehn-24]});
HALTUNG.pTrag=h({k:[1,1,3],lehn:-2,le:[-66,-316],la:[-8,-286],re:[90,-325],ra:[74,-284]});
/* Beide Hände an zwei Punkten vor ihm (Maße der Figur), Rumpf um w Grad geneigt, dy = tiefer in den Knien */
function beidPose(R0,L0,dy,w,k=[4,4,10]){const g=-w*Math.PI/180,D=-255+dy,q=dy/80,dreh=Z=>[Z[0]*Math.cos(g)-(Z[1]-D)*Math.sin(g),D+Z[0]*Math.sin(g)+(Z[1]-D)*Math.cos(g)],a=knick([SL[0],SL[1]+dy],dreh(L0),OA,UA,1);
  return h({k,dy,lehn:w,le:a[1],la:a[2],...greifArm(dreh(R0),dy),ll:[[-19,-262+dy],mix(STEH.ll[1],HOCH.ll[1],q),mix(STEH.ll[2],HOCH.ll[2],q)],rl:[[24,-262+dy],mix(STEH.rl[1],HOCH.rl[1],q),mix(STEH.rl[2],HOCH.rl[2],q)]})}
const mischeVorEr=Film.prototype.mischeBeutel,bauenVorEr=Film.prototype.hausBauen,schrittVorEr=Film.prototype.hausSchritt,ruheVorEr=Film.prototype.ruhe,setzeVorEr=Film.prototype.setzeRaum,kameraVorEr=Film.prototype.kamera;
Object.assign(Film.prototype,{
  /* Heizung ohne Eintrag: nur in der kalten Jahreszeit, und nicht in jeder Runde */
  mischeBeutel(){const r=mischeVorEr.call(this),m=this.monat();if(this.leer.heizung&&(m>9||m<5)&&Math.random()<.6)r.splice(Math.floor(Math.random()*r.length),0,'heizung');return r},
  hausBauen(){Object.assign(this,{pkOrt:'',pkRuck:0,keDa:false,keAn:0,keFach:0,sturm:false,hzWarm:0});const v=()=>{const g=el('g',{});this.svg.insertBefore(g,this.gF);g.style.display='none';return g},A=nr,S=sd;nr=141000;
    this.gPk=v();this.gPk.innerHTML=`<clipPath id="pktuer"><path d="M0 0"/></clipPath><g><g>${tusche('M-50 2Q0 -9 56 1L60 6H-52Z')}${paketBild()}</g></g>`;this.pkC=this.gPk.querySelector('#pktuer path');this.pkA=this.gPk.lastChild;this.pkB=this.pkA.firstChild;
    this.gKf=v();this.gKf.innerHTML=K(R(798,346,58,24),'#8a5a2c',{w:2.6,rand:[-2,2.4]})+'<path d="M802 340H852L856 346H798Z" fill="#0d0a08" stroke="#07090c" stroke-width="2"/><circle cx="827" cy="358" r="4" fill="#d9a23c" stroke="#07090c" stroke-width="1.4"/>';
    this.gKe=v();this.gKe.innerHTML=`<g transform="translate(${KERZE}) scale(.75)">${kerzeBild()}<path data-f fill="#ffb52e" stroke="${I}" stroke-width="1.8"/></g>`;this.keF=this.gKe.querySelector('[data-f]');nr=A;sd=S;
    this.gHz=el('path',{fill:'none',stroke:'#ffdf9a','stroke-width':3,'stroke-linecap':'round'});this.svg.insertBefore(this.gHz,this.gF);
    this.keL=el('svg',{class:'live',preserveAspectRatio:'none'});this.keL.style.pointerEvents='none';this.keL.style.display='none';this.cS.before(this.keL);this.keL.innerHTML=`<radialGradient id="kegl"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset=".35" stop-color="#ffb347" stop-opacity=".28"/><stop offset="1" stop-color="#ff9a2e" stop-opacity="0"/></radialGradient><ellipse data-g cx="${KERZE[0]}" cy="${KERZE[1]-42}" rx="190" ry="170" fill="url(#kegl)"/><g transform="translate(${KERZE}) scale(.75)"><path data-h fill="#ffcf5a"/><path data-i fill="#fff6d0"/></g>`;[this.keG,this.keH,this.keI]=['g','h','i'].map(k=>this.keL.querySelector(`[data-${k}]`));
    return bauenVorEr.call(this)},
  setzeRaum(r){if(r!='flur')this.pkOrt='';if(!this.sturm&&this.name!='unwetter'){this.keDa=false;this.keAn=0}this.keFach=0;return setzeVorEr.call(this,r)},
  hausSchritt(){schrittVorEr.call(this);const r=this.r,t=this.t,f=this.f,zeig=(g,k,a)=>{if(this[k]!==a){this[k]=a;g.style.display=a?'':'none'}};
    // Paket auf der Schwelle oder auf der Bank
    const tq=this.tuerAuf.haus||0,pk=r=='flur'&&(this.pkOrt=='bank'||this.pkOrt=='tuer'&&tq>.02);zeig(this.gPk,'pkS',pk);
    if(pk){const b=this.pkOrt=='bank',[x,y]=b?PAKETBANK:PAKETTUER;if(b)this.pkA.removeAttribute('clip-path');else{const tu=tuer('flur','haus'),x1=+kippen('M0 0',blattForm(tu,tq)).match(/-?[\d.]+/)[0];setz(this.pkC,'d',R(tu.x,TOP,Math.max(0,x1-tu.x),TH+30));this.pkA.setAttribute('clip-path','url(#pktuer)')}setz(this.pkB,'transform',`translate(${r1(x+this.pkRuck)} ${y}) scale(${b?-.75:.73} ${b?.75:.73})`)}
    zeig(this.gKf,'kfS',r=='flur'&&this.keFach>0);
    // Kerze: Flamme flackert, der Schein liegt über der Dunkelheit
    const ke=r=='wohn'&&this.keDa;zeig(this.gKe,'keS',ke);if(!this.sturm&&this.name!='unwetter'&&this.keAn>0)this.keAn=Math.max(0,this.keAn-.02);const an=ke&&this.keAn>0;zeig(this.keL,'klS',an);
    if(ke){const a=this.keAn,w=Math.sin(t*7.3)*1.5+Math.sin(t*12.9+1)*1.1,H=(20+Math.sin(t*9.1)*2.2)*a,F=(b,o)=>a>0?`M${r1(-b)} ${-43-o}Q${r1(-b*1.2)} ${r1(-46-o-H*.4)} ${r1(w)} ${r1(-44-o-H)}Q${r1(b*1.2)} ${r1(-46-o-H*.4)} ${r1(b)} ${-43-o}Q0 ${-39-o} ${r1(-b)} ${-43-o}Z`:'M0 0';setz(this.keF,'d',F(5.4*a,0));
      if(an){const frei=Math.abs(f.x-KERZE[0])>58||f.y<470;setz(this.keH,'d',F(4.6*a,0));setz(this.keI,'d',a>0?`M-2 -44Q-2.6 -48 ${r1(w*.5)} ${r1(-46-H*.5)}Q2.6 -48 2 -44Z`:'M0 0');setz(this.keH,'opacity',frei?1:0);setz(this.keI,'opacity',frei?1:0);setz(this.keG,'opacity',(a*(this.z.nacht?this.an.wohn&&!this.nwAus?.42:.8:.24)*(1+Math.sin(t*8.3)*.05+Math.sin(t*13.7)*.04)).toFixed(3))}}
    // Warme Luft über dem Heizkörper
    let d='';if(r==this.wo('heizung')&&this.hzWarm>0){const [a,b,y]=HEIZ;for(let i=0;i<6;i++){const x=a+14+i*(b-a-28)/5,u=(t*.22+i*.37)%1,Y=y-10-u*74,A=9*(1-u);for(let j=0;j<=6;j++)d+=(j?'L':'M')+r1(x+Math.sin(t*1.6+i*1.7+j*.95)*A*.6)+' '+r1(Y-j*7)}setz(this.gHz,'opacity',(.42*this.hzWarm).toFixed(2))}setz(this.gHz,'d',d||'M0 0')},
  kamera(dt){kameraVorEr.call(this,dt);if(this.klS)setz(this.keL,'viewBox',this.sicht.map(v=>v.toFixed(2)).join(' '))},

  async paket(){const f=this.f,t=tuer('flur','haus'); // E14
    this.pkOrt='tuer';this.pkRuck=0;this.gesicht('hoch');await this.warte(.6);this.gesicht('ernst');await this.geh(t.x-34,506);f.dir=1;f.hr='griff';await this.greif(t.x+18,300,.55);await this.tween(1,q=>{this.tuerAuf.haus=q});f.hr='locker';await this.haltung('steh',.5);
    // Niemand zu sehen
    this.nah(this.handy?1.05:1.2);this.gesicht('rechts');await this.haltung(h({...TASCHE,k:[5,2,5],lehn:9}),.6);await this.warte(1.2);this.gesicht('links');await this.warte(.8);this.gesicht('runter');await this.haltung('steh',.5);await this.warte(.8);
    await this.geh(PAKETTUER[0]-66,506);f.dir=1;const s=f.s,X=(PAKETTUER[0]-f.x)/s,Y=(PAKETTUER[1]-f.y)/s;f.hl=f.hr='griff';await this.haltung(beidPose([X+30,Y-22],[X-34,Y-24],80,26),.9);await this.warte(.25);this.pkOrt='';f.halte('paket');await this.haltung('pTrag',1);this.gesicht('halb');await this.warte(.5);
    // Tür mit dem Fuß zu
    await this.haltung(h({ll:STEH.ll,rl:[[23,-262],[62,-172],[84,-78]],rf:-14,lehn:-5},HALTUNG.pTrag),.45);this.neben(this.tween(.6,q=>{this.tuerAuf.haus=1-q}));await this.warte(.2);await this.haltung('pTrag',.5);this.gesicht('ernst');
    // Auf die Bank unter der Lampe
    const T0={ende:HALTUNG.pTrag,pack:1};await this.geh(PAKETBANK[0]+76,512,T0);f.dir=-1;this.gesicht('runter');const x2=(f.x-PAKETBANK[0])/f.s,y2=(PAKETBANK[1]-f.y)/f.s;await this.haltung(beidPose([x2+30,y2-8],[x2-34,y2-10],34,16),.8);f.halte('');this.pkOrt='bank';await this.warte(.25);f.hl=f.hr='locker';await this.haltung('steh',.7);
    // Misstrauisch betrachten, horchen, klopfen, Lupe
    if(this.melde)this.melde('Er betrachtet das Paket','paketda');await this.geh(PAKETBANK[0]+112,520);f.dir=-1;this.nah(this.handy?1.1:1.35);this.gesicht('halb');await this.haltung('kinn',.8);await this.warte(2);this.gesicht('ernst');await this.haltung(h({k:[1,0,-4]},HALTUNG.kinn),.5);await this.warte(1.2);
    await this.geh(PAKETBANK[0]+130,512);f.dir=-1;this.gesicht('runter');f.hr='griff';const kl=[PAKETBANK[0]+30,PAKETBANK[1]-32];await this.greif(...kl,.7);for(let i=0;i<3;i++){await this.greif(kl[0]+9,kl[1]-3,.12);await this.greif(...kl,.1);this.neben(this.tween(.16,q=>{this.pkRuck=-2.4*Math.sin(q*Math.PI)}))}
    this.gesicht('zu');await this.haltung(h({...TASCHE,k:[8,6,16],lehn:20,dy:12,re:[66,-300],ra:[70,-226]}),.8);await this.warte(1.8);this.gesicht('halb');f.hr='locker';await this.haltung('steh',.7);
    await this.haltung('brusttasche',.7);f.hr='griff';f.halte('lupe');await this.haltung('tasse',.6);this.gesicht('runter');await this.rueck(PAKETBANK[0]+162,'tasse',.95);
    // Die Lupe neigt sich nach vorn über das Paket, der Arm bleibt leicht gebeugt
    const lx=PAKETBANK[0]+50,ly=PAKETBANK[1]-40,p1=this.greifPose(lx,ly),p2=this.greifPose(lx-20,ly+3);this.neben(this.tween(.9,q=>{f.kippe=62*q}));await this.haltung(p1,.9);await this.warte(1);await this.haltung(p2,.8);await this.warte(.9);await this.haltung(p1,.8);await this.warte(.7);
    this.neben(this.tween(.7,q=>{f.kippe=62*(1-q)}));await this.haltung('brusttasche',.8);f.kippe=0;f.halte('');f.hr='locker';this.fertig('paket');await this.haltung('schraenk',.8);this.gesicht('halb');await this.warte(2);this.gesicht('ernst');await this.haltung(h({k:[1,0,-4]},HALTUNG.schraenk),.5);await this.warte(1.2);this.nah(1);await this.haltung('tasche',.8);await this.warte(.8)},

  async unwetter(){const f=this.f,t=tuer('flur','haus'),sx=RAEUME.wohn.scheibe; // E15
    this.keDa=false;this.keAn=0;this.gesicht('hoch');await this.warte(.9);this.gesicht('ernst');
    // Haustür prüfen
    await this.geh(t.x-34,506);f.dir=1;f.hr='griff';await this.greif(t.x+20,300,.6);const P=f.p,Z=h({lehn:P.lehn-4,k:[1,1,1]},P);for(let i=0;i<2;i++){await this.haltung(Z,.18);await this.haltung(P,.16);await this.warte(.18)}f.hr='locker';await this.haltung('steh',.6);
    // Kerze aus der Schublade
    await this.geh(744,508);f.dir=1;this.gesicht('runter');f.hr='griff';await this.greif(818,350,.7);this.keFach=1;await this.greif(814,358,.3);await this.warte(.4);await this.greif(822,344,.4);await this.warte(.3);f.halte('kerze');await this.haltung('tasse',.7);this.gesicht('halb');await this.warte(.8);this.gesicht('ernst');this.keFach=0;
    await this.nach('wohn');await this.geh(KERZE[0]+62,514,{tasse:1});f.dir=-1;this.gesicht('runter');await this.greif(KERZE[0]+3,KERZE[1]-6,.8);f.halte('');this.keDa=true;await this.warte(.2);f.hr='locker';await this.haltung('steh',.6);
    // Fenster prüfen
    this.gesicht('ernst');await this.geh(sx+268,516);f.dir=-1;this.nah(this.handy?1.05:1.25);f.hr='griff';await this.greif(sx+174,250,.7);const Q0=f.p,Q1=h({lehn:Q0.lehn-4},Q0);for(let i=0;i<2;i++){await this.haltung(Q1,.18);await this.haltung(Q0,.16);await this.warte(.15)}f.hr='locker';await this.haltung('tasche',.7);this.gesicht('hoch');await this.warte(2.2);this.gesicht('halb');await this.warte(1.2);this.gesicht('ernst');
    // Streichholz
    await this.geh(KERZE[0]+62,514);f.dir=-1;this.gesicht('runter');await this.haltung('brusttasche',.7);f.hr='griff';f.halte('zuendholz');await this.haltung('tasse',.6);await this.warte(.3);const [a,b]=[KERZE[0]+20,KERZE[1]-30];await this.greif(a,b,.8);await this.warte(.3);await this.tween(.8,q=>{this.keAn=q});await this.haltung('tasse',.6);for(let i=0;i<2;i++){await this.haltung(h({ra:[98,-334]},HALTUNG.tasse),.12);await this.haltung('tasse',.12)}f.halte('');f.hr='locker';this.fertig('unwetter');
    if(this.melde)this.melde('Die Kerze brennt','kerze');this.nah(this.handy?1.1:1.35);this.gesicht('ernst');await this.haltung('tasche',.7);await this.warte(2.6);this.gesicht('hoch');await this.warte(2);this.gesicht('halb');await this.warte(1.6);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.5)},

  async heizung(){const f=this.f; // E24
    this.neben(this.tween(3,q=>{this.hzWarm=q}));await this.geh(HEIZ[1]+16,512);f.dir=-1;this.nah(this.handy?1.1:1.3);this.gesicht('runter');f.hl=f.hr='griff';const A=h({k:[2,3,9],le:[-56,-314],la:[14,-300],re:[62,-314],ra:[38,-300]}),B=h({la:[22,-306],ra:[30,-294]},A);await this.haltung(A,.7);for(let i=0;i<4;i++){await this.haltung(B,.17);await this.haltung(A,.17)}
    const s=f.s,X=(f.x-this.vs-(HEIZ[0]+HEIZ[1])/2-14)/s,Y=(HEIZ[2]-22-f.y)/s;f.hl=f.hr='locker';const C=beidPose([X,Y],[X-28,Y+4],22,13,[3,3,9]),D=beidPose([X-6,Y-8],[X-20,Y-5],20,12,[3,3,8]);await this.haltung(C,.9);if(this.melde)this.melde('Er wärmt sich die Hände','warm');this.gesicht('halb');
    for(let i=0;i<4;i++){await this.warte(1);await this.haltung(D,.5);await this.warte(.6);await this.haltung(C,.5)}this.gesicht('zu');await this.warte(1.4);f.hl=f.hr='griff';await this.haltung(A,.7);for(let i=0;i<3;i++){await this.haltung(B,.17);await this.haltung(A,.17)}f.hl=f.hr='locker';if(!this.leer.heizung)this.fertig('heizung');
    // Und den Rücken
    await this.haltung('steh',.5);await this.geh(HEIZ[1]-40,506);f.dir=1;await this.haltung('hinten',.8);this.gesicht('laechelzu');await this.warte(3);this.gesicht('halb');await this.warte(1.4);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.6);this.neben(this.tween(4,q=>{this.hzWarm=1-q}))}
});
Film.prototype.ruhe=function(){ruheVorEr.call(this);this.pkRuck=0;this.keFach=0;if(this.pkOrt=='tuer')this.pkOrt='';const w=this.hzWarm;if(w>0&&this.name=='heizung')this.neben(this.tween(1.5,q=>{this.hzWarm=w*(1-q)}))};
