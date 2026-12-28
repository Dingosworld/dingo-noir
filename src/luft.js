/* Luftqualität (CO2): Erst hustet er, wird es noch schlechter, reißt er in dem Raum das Fenster auf. Es bleibt offen, bis die Luft wieder gut ist.
   Welcher Fühler in welchem Raum steht und ab wann er reagiert, entscheidet die Karte. */
Object.assign(NAMEN,{husten:'Dicke Luft',lueften:'Hier muss gelüftet werden',lueftzu:'Die Luft ist wieder gut'});
ALLTAG.push('husten','lueften','lueftzu');
/* Wo er am Fenster steht (Höhe im Bild). Im Eingang gibt es kein Fenster, dort öffnet er die Haustür. */
const LUFTRAUM={wohn:510,flur:506,kueche:510,ess:510,schlaf:510,kind:540,bad:522,buero:512,hwr:512,dach:540,garage:540};
HALTUNG.hustA=h({k:[4,4,9],lehn:5,le:[-62,-314],la:[8,-318],re:[88,-328],ra:[42,-390]});
HALTUNG.hustB=h({k:[7,8,19],lehn:14,dy:5,le:[-60,-306],la:[10,-306],re:[90,-322],ra:[45,-384]});
HALTUNG.wedelA=h({k:[-2,1,-5],lehn:-3,...TASCHE,re:[98,-338],ra:[122,-412]});
HALTUNG.wedelB=h({k:[-1,1,-3],lehn:-2,...TASCHE,re:[88,-326],ra:[78,-404]});
const bauenVorLu=Film.prototype.hausBauen,schrittVorLu=Film.prototype.hausSchritt,regenVorLu=Film.prototype.regenfenster,alltagVorLu=Film.prototype.alltag,platzVorLu=Film.prototype.raumPlatz,ruheVorLu=Film.prototype.ruhe;
Object.assign(Film.prototype,{
  hausBauen(){Object.assign(this,{luOffen:{},luSoll:{},luRaum:'wohn',luT:0,luHust:-9,luNr:0,luK:'',luH:''});this.gLu=el('g',{});this.gLu.style.display='none';this.svg.insertBefore(this.gLu,this.gW);
    this.gLu.innerHTML=`<linearGradient id="luhi" gradientUnits="userSpaceOnUse" x1="0" y1="110" x2="0" y2="314"><stop offset="0"/><stop offset="1"/></linearGradient><clipPath id="lucl"><path/></clipPath><g clip-path="url(#lucl)"></g><path d="M168 110V314M168 110H248M168 314H248" stroke="${I}" stroke-width="4" fill="none"/><g data-f></g>`;
    this.luC=this.gLu.querySelector('clipPath path');this.luB=this.gLu.querySelector('g');this.luF=this.gLu.querySelector('[data-f]');
    this.gLw=el('path',{fill:'none',stroke:'#e6f1ec','stroke-width':3.4,'stroke-linecap':'round'});this.svg.insertBefore(this.gLw,this.gF);
    const r=bauenVorLu.call(this);this.gHu=el('g',{},this.svg);return r},
  /* Himmel hinter dem offenen Flügel, wie im Raumbild, nur ohne Sprossen */
  luHimmel(N){const S=sd,M=nr;nr=142000;sd=411;const H=N?['#10212c','#4a6a70']:['#7fb0c0','#d9e2cf'],dk=HIMMEL=='nebel'?(N?'#1b2a2f':'#7f8d8a'):I;this.gLu.querySelectorAll('stop').forEach((e,i)=>e.setAttribute('stop-color',H[i]));
    this.luB.innerHTML=`<path d="M78 108H250V316H78Z" fill="url(#luhi)"/>`+scheibenHimmel(N)+tusche(['M146 270Q160 226 182 232Q196 206 218 226Q240 224 252 252V318H146Z',zacken([[146,262],[182,234],[218,228],[250,250]],[.1,-1],12,3,2.4)],dk)+(HIMMEL=='schnee'?`<path d="M148 262Q161 225 182 231Q196 205 218 225Q240 223 250 249" fill="none" stroke="${N?'#a9bcc0':'#f2f6f3'}" stroke-width="6" stroke-linecap="round"/>`:'');sd=S;nr=M},
  hausSchritt(){schrittVorLu.call(this);const t=this.t,dt=klemm(t-this.luT,0,.1),r=this.r,f=this.f;this.luT=t;
    // Wird er mittendrin gerufen, geht der Flügel von allein in die Stellung, die gilt
    if(!['lueften','lueftzu'].includes(this.name))for(const k in LUFTRAUM){const a=this.luOffen[k]||0,z=this.luSoll[k]?1:0;if(a!==z)this.luOffen[k]=a<z?Math.min(z,a+dt/.6):Math.max(z,a-dt/.6)}
    const q=this.luOffen[r]||0,da=q>0&&RAEUME[r].scheibe!=null&&!(this.foDa&&this.foAuf>0);if(da!==this.luDa){this.luDa=da;this.gLu.style.display=da?'':'none'}
    if(da){const N=!!this.z.nacht,sx=RAEUME[r].scheibe,k=r+N+HIMMEL;if(k!==this.luK){this.luK=k;this.gLu.setAttribute('transform',`translate(${sx} 0)`);this.luC.setAttribute('d',r=='buero'?'M168 217H248V314H168Z':'M168 110H248V314H168Z');this.luHimmel(N);this.luQ=null}
      if(q!==this.luQ){this.luQ=q;const a=q*1.31,x=248-80*Math.cos(a),e=15*Math.sin(a),Z=(u,v)=>r1(mix(248,x,u))+' '+r1(mix(110-e*u,314+e*u,v)),G=(a,b,c,d)=>`M${Z(a,b)}L${Z(c,b)}L${Z(c,d)}L${Z(a,d)}Z`,S=G(.12,.04,.88,.46)+G(.12,.53,.88,.96);this.luF.innerHTML=`<path fill-rule="evenodd" d="${G(0,0,1,1)}${S}" fill="#8d6538" stroke="${I}" stroke-width="3.4" stroke-linejoin="round"/><path d="${S}" fill="#a9c8cc" opacity=".3"/><path d="M${Z(1,0)}L${Z(1,1)}" stroke="#ffc65a" stroke-width="2"/>`}}
    // Frische Luft zieht herein
    let d='';if(da&&!this.ruhig){const sx=RAEUME[r].scheibe;for(let i=0;i<4;i++){const u=(t*.16+i*.27)%1,X=sx+206+u*150,Y=150+i*42+u*26,l=34*Math.sin(u*Math.PI);if(l<3)continue;for(let j=0;j<=6;j++)d+=(j?'L':'M')+r1(X+j/6*l)+' '+r1(Y+Math.sin(j*.9+t*2+i*2)*4)}setz(this.gLw,'opacity',(.8*q).toFixed(2))}setz(this.gLw,'d',d||'M0 0');
    // Comic-Schriftzug beim Husten
    const s=t-this.luHust,an=s>=0&&s<.75;if(an){const [kx,ky]=f.kopfOrt(),n=this.luNr%2,x=kx+f.dir*(92+n*16+s*22),y=ky-34-n*22-s*26,g=n?25:31;this.luH='1';this.gHu.innerHTML=`<g opacity="${Math.min(1,s*12,(.75-s)*4).toFixed(2)}" transform="translate(${r1(x)} ${r1(y)}) rotate(${f.dir*(n?9:-7)})"><text text-anchor="middle" font-family="Impact,'Arial Narrow',sans-serif" font-size="${g}" letter-spacing="1.5" fill="#efe0b6" stroke="${I}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${this.en?'COUGH':'HUST'}</text></g>`}else if(this.luH){this.luH='';this.gHu.innerHTML=''}},
  /* Stellung der Fenster beim Laden und nach jeder Meldung; auf = Räume mit offenem Fenster */
  luftStand(auf){if(['lueften','lueftzu'].includes(this.name))return;for(const r in LUFTRAUM){const n=auf.includes(r)?1:0;if(!!this.luSoll[r]!==!!n){this.luSoll[r]=n;if(r!==this.r)this.luOffen[r]=n}}},
  /* Abgewählte Räume betritt er nicht, dann gilt das Wohnzimmer */
  luftOrt(r){return LUFTRAUM[r]&&this.raumOk(r)?r:'wohn'},
  alltag(n,o={}){if(['husten','lueften','lueftzu'].includes(n)){if(ALLTAG.some(a=>this.hmBei(a)))return false;const r=this.luRaum;this.luRaum=this.luftOrt(o.raum);const ok=alltagVorLu.call(this,n,o);if(!ok)this.luRaum=r;return ok}return alltagVorLu.call(this,n,o)},
  raumPlatz(p,T){return p=='sims'&&(this.luOffen[this.r]>0||this.luSoll[this.r]||this.name=='lueften'&&this.luRaum==this.r)?false:platzVorLu.call(this,p,T)},

  /* n Hustenstöße, Faust vor dem Mund */
  async hustet(n){const f=this.f;await this.aufrecht();f.hl='locker';f.hr='griff';this.gesicht('halb');await this.haltung('hustA',.5);for(let i=0;i<n;i++){this.gesicht('gaehnt');this.luHust=this.t;this.luNr++;await this.haltung('hustB',.13);this.gesicht('zu');await this.haltung('hustA',.22);await this.warte(i%2?.42:.12)}this.gesicht('halb');await this.warte(.4);f.hr='locker'},
  async wedelt(n){this.gesicht('halb');await this.haltung('wedelA',.5);for(let i=0;i<n;i++){await this.haltung('wedelB',.2);await this.haltung('wedelA',.2)}await this.haltung('steh',.6)},
  async husten(){const f=this.f,r=this.luRaum;await this.nach(r);if(f.x<RAEUME[r].tueren[0].x+260&&RAEUME[r].tueren[0].l)await this.geh(RAEUME[r].tueren[0].x+330,540);else if(!RAEUME[r].tueren[0].l)await this.geh(RAEUME[r].tueren[0].x-330,540);
    this.nah(this.handy?1.1:1.3);await this.hustet(3);this.fertig('husten');this.gesicht('hoch');await this.haltung('steh',.5);await this.warte(1);await this.wedelt(4);this.gesicht('links');await this.warte(1);await this.hustet(2);this.gesicht('ernst');await this.haltung('kinn',.7);await this.warte(1.8);this.nah(1);await this.haltung('steh',.6)},
  async lueften(){const f=this.f,r=this.luRaum;this.eile=200;await this.nach(r);this.eile=0;this.nah(this.handy?1.05:1.2);await this.hustet(3);await this.haltung('steh',.4);
    if(r=='flur'){const t=tuer('flur','haus');await this.geh(t.x-34,506);f.dir=1;f.hr='griff';await this.greif(t.x+18,300,.55);await this.tween(1,q=>{this.tuerAuf.haus=q});this.fertig('lueften');f.hr='locker';await this.durchatmen();f.hr='griff';await this.greif(t.x+26,300,.6);await this.tween(.8,q=>{this.tuerAuf.haus=1-q});f.hr='locker';this.nah(1);await this.haltung('steh',.6);return}
    const sx=RAEUME[r].scheibe,kante=q=>sx+248-80*Math.cos(q*1.31)+3;await this.geh(sx+312,LUFTRAUM[r]);f.dir=-1;
    if(!this.luOffen[r]){f.hr='griff';await this.greif(sx+174,250,.6);await this.warte(.2);await this.greif(kante(0),236,.3);await this.tween(1,q=>{this.luOffen[r]=Math.max(.001,q);f.p=this.greifPose(kante(q),236)})}this.luSoll[r]=this.luOffen[r]=1;this.fertig('lueften');f.hr='locker';await this.durchatmen();this.nah(1);await this.haltung('steh',.5)},
  async durchatmen(){await this.haltung('steh',.6);if(this.melde)this.melde('Er lässt frische Luft herein','frischluft');await this.haltung('hinten',.8);for(let i=0;i<2;i++){this.gesicht('zu');await this.haltung(h({k:[-2,-2,-9],lehn:-3},HALTUNG.hinten),1.3);await this.warte(.8);await this.haltung('hinten',1.2)}this.gesicht('laechelt');await this.warte(1.6);this.gesicht('ernst');await this.haltung('steh',.7)},
  async lueftzu(){const f=this.f,r=this.luRaum;await this.nach(r);const sx=RAEUME[r].scheibe;
    if(sx!=null&&this.luOffen[r]){const kante=q=>sx+248-80*Math.cos(q*1.31)+3;await this.geh(sx+312,LUFTRAUM[r]);f.dir=-1;this.nah(this.handy?1.05:1.2);this.gesicht('zu');await this.haltung(h({k:[-2,-2,-8],lehn:-2}),1);await this.warte(.6);this.gesicht('ernst');f.hr='griff';await this.greif(kante(1),236,.6);await this.tween(1.1,q=>{this.luOffen[r]=1-q*.999;f.p=this.greifPose(kante(1-q),236)});this.luOffen[r]=0;await this.greif(sx+174,250,.35);await this.warte(.3);f.hr='locker'}
    this.luSoll[r]=0;this.fertig('lueftzu');await this.haltung('tasche',.7);this.gesicht('halb');await this.warte(1.6);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.5)},
  /* Regnet es herein, macht er dasselbe Fenster zu */
  async regenfenster(){const r=this.foRaum;this.luSoll[r]=this.luOffen[r]=0;return regenVorLu.call(this)}
});
Film.prototype.ruhe=function(){ruheVorLu.call(this);this.luHust=-9};
