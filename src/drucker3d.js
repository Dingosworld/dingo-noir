/* 3D-Drucker auf dem Aktenschrank im Büro. Druckt eine kleine Vogelfigur, Schicht für Schicht. geraet.d3: true druckt, false steht, null nicht zugeordnet. */
Object.assign(NAMEN,{druck3d:'Am 3D-Drucker'});
Object.assign(ORT,{druck3d:'buero'});
ALLTAG.push('druck3d');
const D3=[312,205],D3H=42; // Fuß der Figur auf dem Druckbett, ihre Höhe
const vogelBild=()=>`<path d="M-13 0V-7H13V0Z" fill="#3a3430" stroke="${I}" stroke-width="2"/><path d="M-7 -7Q-13 -20 -7 -29Q-8 -40 1 -41Q7 -41 8 -36L13 -33L8 -31Q11 -20 7 -7Z" fill="#4a4a52" stroke="${I}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-5 -27Q-9 -17 -4 -9M0 -26Q-3 -17 1 -9" fill="none" stroke="${I}" stroke-width="1.8" stroke-linecap="round"/><path d="M5 -29Q8 -19 5 -9" fill="none" stroke="#a9b0b4" stroke-width="1.8" stroke-linecap="round"/><circle cx="3.4" cy="-36" r="1.5" fill="#f2c14e"/>`;
Object.assign(TEILE,{vogel:{box:[-20,-58,42,64],d:()=>`<g transform="scale(1.3)">${vogelBild()}</g>`}});
Object.assign(HALTORT,{vogel:p=>[7,4,-p.lehn-3,-p.lehn-3]});
const mischeVorD3=Film.prototype.mischeBeutel,bauenVorD3=Film.prototype.hausBauen,schrittVorD3=Film.prototype.hausSchritt,ruheVorD3=Film.prototype.ruhe,setzeVorD3=Film.prototype.setzeRaum;
Object.assign(Film.prototype,{
  hausBauen(){Object.assign(this,{d3An:0,d3H:0,d3T:0,d3Ruck:0,d3War:false});const g=this.gD3=el('g',{}),A=nr,s=sd;nr=171000;sd=231;this.svg.insertBefore(g,this.gF);
    g.innerHTML=K('M264 226V216Q264 212 268 212H338Q342 212 342 216V226Z','#6d7672',{licht:0,w:2.4,rand:[-2.2,2],rf:'#b9c2b4',innen:tusche(zacken([[264,214],[264,226]],[1,0],8,2.6,2.2))})+K('M268 212V130H279V212Z','#59605a',{licht:0,w:2.2,rand:[-2,1.2],innen:tusche(zacken([[268,134],[268,210]],[1,.05],5,3.2,2))})
      +`<circle cx="273" cy="124" r="15" fill="#b8562a" stroke="${I}" stroke-width="2.6"/><circle cx="273" cy="124" r="9.5" fill="none" stroke="${I}" stroke-width="1.2"/><circle cx="273" cy="124" r="4" fill="#1a1712"/>`
      +K('M288 205H338V211H288Z','#26282a',{licht:0,w:1.8,rand:[0,1.4]})+`<clipPath id="d3c"><rect data-c x="290" y="205" width="46" height="0"/></clipPath><g clip-path="url(#d3c)"><g data-v transform="translate(${D3})">${vogelBild()}</g></g><path data-f fill="none" stroke="#d98a4a" stroke-width="1.8"/><g data-a>${K('M266 -5H340V1H266Z','#8d968c',{licht:0,w:1.8,rand:[0,1.2]})}</g><g data-k>${K('M-8 -11H8V3H3L0 7L-3 3H-8Z','#c2b48c',{licht:0,w:2,rand:[-1.6,1]})}<circle data-g cy="7" r="2.6" fill="#ffb347"/></g><circle data-l cx="332" cy="219" r="2.6" stroke="${I}" stroke-width="1.4"/>`;nr=A;sd=s;
    this.d3E=Object.fromEntries(['c','v','f','a','k','g','l'].map(k=>[k,g.querySelector(`[data-${k}]`)]));g.style.display='none';this.geraet.d3=null;const r=bauenVorD3.call(this);this.leer.drucker3d=true;return r},
  setzeRaum(r){if(this.geraet.d3!==true)this.d3H=0;return setzeVorD3.call(this,r)},
  mischeBeutel(){const r=mischeVorD3.call(this),d=this.geraet.d3;if(d===true?Math.random()<.7:this.leer.drucker3d&&Math.random()<.5)r.splice(Math.floor(Math.random()*r.length),0,'druck3d');return r},
  /* Echter Druck: die Figur wächst langsam mit, fertig wird sie erst mit der Meldung */
  hausSchritt(){schrittVorD3.call(this);const t=this.t,dt=klemm(t-this.d3T,0,.1),w=this.geraet.d3===true;this.d3T=t;if(w!==this.d3War){this.d3War=w;if(w)this.d3H=t<20?.4:.06}if(w)this.d3H=Math.min(.92,this.d3H+dt/1200);
    const da=this.r==this.wo('drucker3d'),E=this.d3E;if(da!==this.d3Da){this.d3Da=da;this.gD3.style.display=da?'':'none'}if(!da)return;
    const an=w||this.d3An,H=this.d3H*D3H,y=an?D3[1]-H-8:D3[1]-58,x=an?D3[0]+Math.sin(t*2.3)*11+Math.sin(t*7.1)*2:300;setz(E.c,'y',r1(205-H));setz(E.c,'height',r1(H));setz(E.v,'transform',`translate(${r1(D3[0]+this.d3Ruck)} ${D3[1]})`);setz(E.a,'transform',`translate(0 ${r1(y)})`);setz(E.k,'transform',`translate(${r1(x)} ${r1(y)})`);setz(E.f,'d',`M284 117Q${r1((284+x)/2+8)} ${r1(Math.min(112,y-34))} ${r1(x)} ${r1(y-11)}`);setz(E.g,'opacity',an?(.75+.25*Math.sin(t*9)).toFixed(2):0);setz(E.l,'fill',an?(t%1.4<.9?'#a8e070':'#3f5a30'):'#ffb347')},
  async druck3d(){const f=this.f,d=this.geraet.d3,nah=h({k:[3,2,7],lehn:6},HALTUNG.hinten); // 3D-Drucker
    if(d===null){this.d3H=.66;this.d3An=1}else if(d===false)this.d3H=1;
    await this.geh(406,514);f.dir=-1;this.blick=this.handy?368:350;this.nah(this.handy?1.35:1.65);this.gesicht('ernst');await this.haltung('hinten',.7);await this.warte(.8);
    if(d===true){await this.haltung(nah,.8);await this.warte(3);this.gesicht('halb');await this.warte(1.6);this.gesicht('ernst');await this.haltung('kinn',.8);await this.warte(3);await this.haltung('hinten',.8);await this.warte(2.4);this.blick=null;this.nah(1);await this.haltung('steh',.6);return}
    if(d===null){this.neben(this.haltung(nah,.9));await this.tween(8,q=>{this.d3H=mix(.66,1,q)},gleich);this.d3An=0}
    await this.warte(.8);f.hr='griff';await this.greif(D3[0]+7,D3[1]-16,.9);await this.warte(.2);for(let i=0;i<2;i++)await this.tween(.22,q=>{this.d3Ruck=2.4*Math.sin(q*Math.PI*2)});this.d3H=0;f.halte('vogel');await this.haltung('zettelNah',.9);if(this.melde)this.melde('Die Figur ist fertig','vogel');
    this.gesicht('halb');await this.warte(2.2);this.gesicht('ernst');await this.haltung(h({ra:[84,-350],re:[76,-306],k:[3,4,11]},HALTUNG.zettelNah),.7);await this.warte(2);this.gesicht('laechelt');await this.warte(1.8);this.gesicht('runter');await this.haltung('beide',.8);f.halte('');f.hr='locker';this.gesicht('ernst');this.blick=null;this.nah(1);await this.haltung('tasche',.7);await this.warte(1.2);await this.haltung('steh',.5)}
});
Film.prototype.ruhe=function(){ruheVorD3.call(this);if(this.d3An||this.d3H==1){this.d3An=0;this.d3H=0}this.d3Ruck=0;if(this.name=='druck3d')this.blick=null};
