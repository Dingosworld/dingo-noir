/* Drucker auf dem kleinen Schrank unter der Pinnwand. Läuft er, holt der Detektiv das Blatt und liest es. Baut auf kamera.js auf. */
Object.assign(NAMEN,{drucker:'Der Drucker läuft'});
Object.assign(ORT,{drucker:'buero'});
ALLTAG.push('drucker');
const DRU=[478,372],DRSCHLITZ=310,DRBLATT=54; // Mitte auf dem Schrank, Höhe des Schlitzes, Länge des Bogens
const druckerBild=()=>{sd=221;return K('M430 318L437 303H519L526 318Z','#a39a7c',{licht:0,w:2.4,rand:[-2,1.6],innen:tusche(schraff(432,304,20,13,1.57,5,1.3,12))})+K('M416 324Q416 316 424 316H532Q540 316 540 324V368H416Z','#c2b48c',{licht:0,w:3,rand:[-3,2.6],rf:'#eadfb8',innen:tusche([zacken([[416,320],[416,366]],[1,.05],14,3.4,3),zacken([[418,367],[538,367]],[.1,-1],6,4,2.6),T(420,334,470,333.4,512,334,1.4)])})
  +K('M430 344H512V360H430Z','#1b1712',{licht:0,w:2})+K('M436 352H506L512 362H430Z','#efe4c0',{licht:0,w:1.8,innen:tusche(T(440,357,470,356.6,502,357,1.2))})+K(R(516,340,18,20),'#8d8468',{licht:0,w:1.6,innen:tusche([345,350,355].map(y=>T(519,y,525,y,531,y,1.5)))})+K('M422 368H434V373H422ZM522 368H534V373H522Z','#1a1712',{licht:0,w:1.4})};

const mischeVorDr=Film.prototype.mischeBeutel,bauenVorDr=Film.prototype.hausBauen,schrittVorDr=Film.prototype.hausSchritt,ruheVorDr=Film.prototype.ruhe;
Object.assign(Film.prototype,{
  hausBauen(){Object.assign(this,{drAn:0,drH:0,drStau:0,drRuck:0,drZ:-1});const g=this.gDr=el('g',{}),A=nr,s=sd;nr=161000;this.svg.insertBefore(g,this.gF);
    g.innerHTML=`<g data-w><g data-b></g>${K('M446 308H510V313H446Z','#14110d',{licht:0,w:1.6})}${druckerBild()}<path d="M440 312H516" stroke="#e0d3a6" stroke-width="2"/><circle data-l cx="525" cy="329" r="3.6" stroke="${I}" stroke-width="1.8"/></g>`;nr=A;sd=s;
    [this.drW,this.drB,this.drL]=['w','b','l'].map(k=>g.querySelector(`[data-${k}]`));g.style.display='none';const r=bauenVorDr.call(this);this.leer.drucker=true;return r},
  mischeBeutel(){const r=mischeVorDr.call(this);if(this.leer.drucker&&Math.random()<.5)r.splice(Math.floor(Math.random()*r.length),0,'drucker');return r},
  hausSchritt(){schrittVorDr.call(this);const da=this.r==this.wo('drucker'),t=this.t;if(da!==this.drDa){this.drDa=da;this.gDr.style.display=da?'':'none'}if(!da)return;
    const an=this.drAn||this.geraet.drucker,H=this.drH;setz(this.drW,'transform',`translate(${r1((this.drAn?Math.sin(t*47)*.7:0)+this.drRuck)} ${r1(this.drAn?Math.sin(t*61)*.4:0)})`);setz(this.drL,'fill',this.drStau?(t%.8<.4?'#ff5a36':'#5a2418'):an?(t%.6<.35?'#a8e070':'#3f5a30'):'#7a9a58');
    if(H!==this.drZ){this.drZ=H;const h=H*DRBLATT,x=DRU[0],y=DRSCHLITZ,o=y-h,sch=this.drStau?4:0;let l='';for(let i=0;i<8;i++){const Y=o+7+i*5.8;if(Y<y-1)l+=T(x-15,Y,x-3,Y-.3,x+(i%4==3?3:14),Y,1.8)}
      this.drB.innerHTML=h>1?`<path d="M${x-20} ${y+2}L${r1(x-21-sch)} ${r1(o)}L${r1(x+21-sch)} ${r1(o-.6+sch)}L${x+20} ${y+2}Z" fill="#f4ead0" stroke="${I}" stroke-width="2.4" stroke-linejoin="round"/><path d="${l||'M0 0'}" fill="${I}"/>`:''}},
  /* Der Bogen kommt zeilenweise heraus */
  drucke(z,d){const a=this.drH;this.drAn=1;return this.tween(d,q=>{const n=q*(z-a)*9,g=Math.floor(n),w=n-g;this.drH=a+(g+Math.min(1,w*2.2))/9;if(q>=1)this.drH=z},gleich).then(()=>{this.drAn=0})},
  async drucker(){const f=this.f,stau=this.drFall?this.drFall=='stau':Math.random()<.35; // Drucker
    this.drH=0;this.drStau=0;this.drAn=1;this.gesicht('hoch');await this.warte(.7);this.gesicht('ernst');await this.geh(586,514);f.dir=-1;this.blick=this.handy?540:512;this.nah(this.handy?1.3:1.5);this.gesicht('runter');await this.haltung('tasche',.6);
    await this.drucke(stau?.45:1,stau?2.4:5);
    if(stau){this.drStau=1;this.drZ=-1;await this.warte(.9);this.gesicht('halb');await this.haltung(h({k:[4,3,9],lehn:7},HALTUNG.tasche),.6);if(this.melde)this.melde('Papierstau','druckstau');await this.warte(1.8);this.gesicht('ernst');f.hr='griff';const Z=[528,316];await this.greif(Z[0]+4,Z[1]-16,.7);await this.warte(.4);
      for(let i=0;i<2;i++){await this.greif(...Z,.12);this.neben(this.tween(.2,q=>{this.drRuck=-3*Math.sin(q*Math.PI)}));await this.greif(Z[0]+4,Z[1]-16,.24)}f.hr='locker';await this.warte(.5);this.drStau=0;this.drZ=-1;this.neben(this.haltung('tasche',.8));await this.drucke(1,3);this.gesicht('laechelt');await this.warte(.9)}
    await this.warte(.6);this.gesicht('runter');f.hr='griff';await this.greif(DRU[0]+16,DRSCHLITZ-DRBLATT+14,.8);await this.warte(.25);this.drH=0;f.halte('blatt');await this.haltung('zettelNah',.9);if(!this.leer.drucker)this.fertig('drucker');if(this.melde)this.melde('Er liest den Ausdruck','drucklies');
    this.blick=null;await this.warte(3.2);this.gesicht('halb');await this.warte(1.6);this.gesicht('runter');await this.haltung(h({k:[4,4,12]},HALTUNG.zettelNah),.5);await this.warte(2);this.gesicht('ernst');await this.warte(1);
    await this.haltung('brusttasche',.8);f.halte('');f.hr='locker';await this.haltung('kinn',.8);await this.warte(2.2);this.nah(1);await this.haltung('steh',.6)}
});
Film.prototype.ruhe=function(){ruheVorDr.call(this);this.drAn=this.drH=this.drRuck=0;if(this.drStau){this.drStau=0;this.drZ=-1}if(this.name=='drucker')this.blick=null};
