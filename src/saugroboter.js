/* Der Saugroboter fährt (E21). Ergänzt die Klasse Film. */
Object.assign(NAMEN,{sauger:'Der Saugroboter kommt'});
Object.assign(ORT,{sauger:'wohn'});
const SGRAUM=['wohn','flur','kueche','ess','hwr','bad'];
const FUSSHOCH={dy:106,lehn:-3,ll:[[-20,-156],[-37,-158],[-35,-94]],rl:[[25,-156],[47,-155],[50,-91]],lf:-9,rf:-9};
/* Ein flaches Gerät mit Messingrand und Türmchen, Boden bei y=0, Fahrtrichtung rechts */
class Sauger{
  constructor(v){this.g=el('g',{},v);sd=88;this.g.innerHTML=`<g data-w>${[0,1,2].map(()=>'<path fill="#cbb98a" d="M-7 0Q-8 -7 -1 -7Q3 -11 7 -6Q12 -3 8 0Z"/>').join('')}</g><g data-k><ellipse cx="4" cy="3" rx="56" ry="9" fill="#050708" opacity=".6"/><path data-b fill="none" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/><path d="M-48 -13V-5Q-46 7 0 7T48 -5V-13Z" fill="#2f3b3e" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M20 5Q44 2 46 -5V-12L20 -7Z" fill="#5d7276"/><path d="M-46 -6Q-44 5 0 5.4T46 -6" fill="none" stroke="#d9a23c" stroke-width="2.4"/><ellipse cy="-13" rx="48" ry="10.5" fill="#46565a" stroke="${I}" stroke-width="3.4"/><path d="M6 -21Q40 -20 45 -13Q43 -7 24 -5Q32 -12 6 -21Z" fill="#8fa9ab"/>${tusche([T(-40,-13,-22,-6,2,-5,2.6),T(-36,-17,-22,-20,-4,-21,2),T(-44,-6,-40,2,-24,4,4)])}<path d="M-19 -15V-22H3V-15Q-8 -11 -19 -15Z" fill="#2f3b3e" stroke="${I}" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="-8" cy="-22" rx="11" ry="3.4" fill="#5d7276" stroke="${I}" stroke-width="2.2"/><path data-t stroke="#f2c14e" stroke-width="2.2" stroke-linecap="round"/><circle data-a cx="30" cy="-13" r="3" fill="#ff5a36" stroke="${I}" stroke-width="1.6"/></g>`;
    const q=k=>this.g.querySelector(`[data-${k}]`);this.k=q('k');this.b=q('b');this.t=q('t');this.a=q('a');this.w=[...q('w').children];this.an=null;this.zeige(false)}
  zeige(v){if(v!==this.an){this.an=v;this.g.style.display=v?'':'none'}}
  zeichne(o,t){this.zeige(!!o);if(!o)return;const s=(o.y-250)/350,z=Math.sin(t*41)*.5;setz(this.g,'transform',`translate(${r1(o.x)} ${r1(o.y)}) scale(${(s*o.dir).toFixed(3)} ${s.toFixed(3)})`);setz(this.g,'opacity',(o.da??1).toFixed(2));setz(this.k,'transform',`translate(0 ${r1(z)}) rotate(${r1(o.kipp||0)})`);
    let d='';for(let i=0;i<3;i++){const w=t*13+i*2.094;d+=`M42 4L${r1(42+17*Math.cos(w))} ${r1(4+5*Math.sin(w))}`}setz(this.b,'d',d);const x=-8+8*Math.cos(t*5);setz(this.t,'d',`M${r1(x-1.5)} -18.5H${r1(x+1.5)}`);setz(this.t,'opacity',Math.sin(t*5)>-.2?1:0);setz(this.a,'opacity',t%1<.6?1:.35);
    this.w.forEach((e,i)=>{const q=(t*1.3+i/3)%1;setz(e,'transform',`translate(${r1(-50-q*34)} ${r1(2-q*7)}) scale(${r1(3+q*7)/10})`);setz(e,'opacity',o.halt?0:((1-q)*.5).toFixed(2))})}
}

const mischeVorSg=Film.prototype.mischeBeutel,schrittVorSg=Film.prototype.hausSchritt,ruheVorSg=Film.prototype.ruhe,ladenVorSg=Film.prototype.hausBauen,mediumVorSg=Film.prototype.medium;
Object.assign(Film.prototype,{
  hausBauen(){Object.assign(this,{sgAn:false,sg:null,sgF:null,sgT:0,sgNaechste:0,sgBis:0});this.fsZeitSg=-1e15;const h=el('g',{}),v=el('g',{});this.svg.insertBefore(h,this.gF);this.svg.insertBefore(v,this.gF.nextSibling);this.sgH=new Sauger(h);this.sgV=new Sauger(v);return ladenVorSg.call(this)},
  mischeBeutel(){const r=mischeVorSg.call(this).filter(n=>n!='sauger');if(this.sgAn||this.leer.sauger&&Math.random()<.6)r.splice(Math.floor(Math.random()*r.length),0,'sauger');return r},
  medium(art,an,still){if(art!='sauger')return mediumVorSg.call(this,art,an,still);if(this.sgAn===an)return false;this.sgAn=an;this.sgNaechste=this.t+wuerfel(4,9);if(!an||still)return false;const j=this.nwJetzt();if(this.hmBei('sauger')||j-this.fsZeitSg<FSPAUSE)return false;this.fsZeitSg=j;if(this.hmBei('klingel')||this.hmBei('heimkehr')){if(this.wartet)return false;this.wartet='sauger'}else this.starte('sauger');return true},
  sgLaeuft(){return this.sgAn||this.leer.sauger&&this.t<this.sgBis},
  /* Solange er wirklich fährt, kreuzt er ab und zu ganz vorn durchs Bild */
  hausSchritt(){schrittVorSg.call(this);const t=this.t,dt=klemm(t-this.sgT,0,.1);this.sgT=t;let F=this.sgF;if(F&&F.r!==this.r)F=this.sgF=null;
    if(!F&&this.sgLaeuft()&&!this.sg&&this.name!='sauger'&&t>this.sgNaechste&&SGRAUM.includes(this.r)&&!this.hinter&&this.sicht){const dir=Math.random()<.5?1:-1,[x,,b]=this.sicht;F=this.sgF={r:this.r,dir,x:dir>0?x-70:x+b+70,y:606}}
    if(F){F.x+=F.dir*dt*105;const [x,,b]=this.sicht;if(F.dir>0?F.x>x+b+90:F.x<x-90){this.sgF=null;this.sgNaechste=t+wuerfel(22,48)}}
    this.sgH.zeichne(this.r=='wohn'?this.sg:null,t);this.sgV.zeichne(this.sgF,t)},
  sgFahr(x,y,tempo=95){const o=this.sg,a=[o.x,o.y],d=Math.hypot(x-a[0],(y-a[1])*1.5)/tempo;if(Math.abs(x-a[0])>4)o.dir=x>a[0]?1:-1;o.halt=false;return this.tween(d,q=>{o.x=mix(a[0],x,q);o.y=mix(a[1],y,q)},gleich)},
  async sauger(){const f=this.f,hoch={...HALTUNG.lies,...FUSSHOCH};this.sgF=null; // E21
    await this.setzen(850);f.halte('zeitung');f.hl=f.hr='griff';await this.haltung('lies',.8);this.gesicht('runter');this.blick=this.handy?null:850;this.zoom=this.handy?1:1.12;await this.warte(1.6);
    // Er kommt von vorn und stößt an die Schuhe
    this.sg={x:560,y:672,dir:1,da:1};await this.sgFahr(690,508);await this.sgFahr(770,505);const o=this.sg,stoss=async()=>{o.halt=true;await this.tween(.16,q=>{o.kipp=-4*q});await this.tween(.2,q=>{o.kipp=-4*(1-q);o.x=mix(770,756,q)})};await stoss();this.gesicht('halb');await this.warte(.6);await this.sgFahr(770,505,60);await stoss();await this.warte(.7);
    this.gesicht('ernst');await this.warte(.7);this.gesicht('runter');await this.haltung(h({k:[5,5,14]},HALTUNG.lies),.45);await this.warte(.8);if(this.melde)this.melde(NAMEN.sauger,'fuesse_hoch');await this.haltung(hoch,.6);await this.warte(.3);await this.sgFahr(985,505,105);await this.haltung('lies',.6);this.neben(this.sgFahr(1180,680,115));await this.warte(2.4);await this.tween(1,q=>{f.blatt=q});f.blatt=0;await this.warte(1.6);
    // Zurück: jetzt hebt er die Füße, ohne aufzusehen
    Object.assign(o,{x:1200,y:676});await this.sgFahr(1030,505,115);this.neben(this.haltung(hoch,.5));await this.sgFahr(735,505,110);await this.haltung('lies',.6);this.neben(this.sgFahr(560,680,115).then(()=>{this.sg=null}));await this.warte(1.4);this.gesicht('laechelt');await this.warte(2);this.gesicht('runter');await this.warte(1.6);
    f.halte('');f.hl=f.hr='locker';this.gesicht('ernst');await this.haltung('sitz',.7);this.zoom=1;this.blick=null;await this.aufrecht();if(!this.sgAn){this.sgBis=this.t+150;this.sgNaechste=this.t+wuerfel(8,20)}}
});
Film.prototype.ruhe=function(){ruheVorSg.call(this);const o=this.sg;if(o){const weg=()=>{if(this.sg===o)this.sg=null};this.tween(.4,q=>{o.da=1-q}).then(weg,weg)}};
