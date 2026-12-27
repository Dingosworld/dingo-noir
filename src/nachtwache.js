/* Nachts Bewegung draußen (E20): Lampe aus, Vorhang zu, ein Blick durch den Spalt. Es ist nur eine Katze. Ergänzt die Klasse Film. */
Object.assign(NAMEN,{nachtwache:'Draußen bewegt sich etwas'});
Object.assign(ORT,{nachtwache:'wohn'});
const KATZE=[200,316],NWPAUSE=15*60e3; // so lange löst eine neue Meldung nichts mehr aus
/* Live-Vorhang: L reicht von 26 bis zur Kante, R von der Kante bis 310. Die Falten verteilen sich dazwischen. */
sd=171;const NWZ=Array.from({length:14},()=>Array.from({length:75},()=>ab(.25,1)));
function nwVorhang(links,kante,spalt){const n=6,oben=74,unten=442,A=links?26:310,Y=[];for(let y=oben;y<=unten;y+=5)Y.push(y);
  const rand=y=>kante+(links?-1:1)*(spalt*Math.exp(-(((y-252)/78)**2))-(y-oben)*.012),aussen=y=>links?26-4*Math.sin((y-oben)/110):310+3*Math.sin((y-oben)/120),x=(i,y)=>mix(aussen(y),rand(y),i/n)+Math.sin(y/52+i*1.7)*(i&&i<n?2.2:0);
  const flaeche='M'+Y.map(y=>r1(x(0,y))+' '+y).join('L')+'L'+Y.slice().reverse().map(y=>r1(x(n,y))+' '+y).join('L')+'Z';let tu='';const b=Math.abs(kante-A)/n;
  for(let i=links?0:1;i<=(links?n-1:n);i++){const z=NWZ[i+(links?0:7)];tu+='M'+Y.map(y=>r1(x(i,y)-1)+' '+y).join('L')+'L'+Y.slice().reverse().map((y,k)=>{const l=Math.min(17,b*.7)*z[k%75]*(.55+.45*Math.sin(y/37+i*2));return r1(x(i,y)+3)+' '+r1(y)+'L'+r1(x(i,y)+3+Math.max(2,l))+' '+r1(y-2)+'L'+r1(x(i,y)+3)+' '+r1(y-3.4)}).join('L')+'Z'}
  const kl='M'+Y.map(y=>r1(x(n,y))+' '+y).join('L');return [flaeche,tu,kl]}

const mischeVorNw=Film.prototype.mischeBeutel,bildVorNw=Film.prototype.bildVon,schrittVorNw=Film.prototype.hausSchritt,ruheVorNw=Film.prototype.ruhe,ladenVorNw=Film.prototype.hausBauen,kameraVorNw=Film.prototype.kamera;
Object.assign(Film.prototype,{
  hausBauen(){Object.assign(this,{nwAus:false,nwZu:0,nwSpalt:0,nwAugen:0,nwKatze:0,nwWeg:0,nwZuletzt:-1e15});this.gN=el('g',{});this.svg.insertBefore(this.gN,this.gF);const alt=nr;nr=120000;
    this.gN.innerHTML='<clipPath id="nwtk"><path d="M0 0H330V354H314Q296 366 294 380V396H292V460H0Z"/></clipPath><clipPath id="nwsch"><path d="M171 217H246V314H171Z"/></clipPath><g clip-path="url(#nwsch)"><g data-ka>'
      +'<g data-kp><path data-sw d="M20 -6Q38 -4 37 -20Q36 -30 30 -29" fill="none" stroke="#07090c" stroke-width="12" stroke-linecap="round"/><path data-sv d="M20 -6Q38 -4 37 -20Q36 -30 30 -29" fill="none" stroke="#827a70" stroke-width="6.5" stroke-linecap="round"/>'
      +K('M-22 2Q-27 -18 -17 -34Q-12 -44 0 -44T17 -34Q27 -18 22 2Z','#827a70',{licht:0,w:2.4,rand:[-2.2,1.4],rf:'#c8dde0',innen:tusche([zacken([[-22,-30],[-24,2]],[1,.1],13,3.4,2.6),T(-7,-16,-8,-6,-7,2,2),T(7,-16,8,-6,7,2,2),T(-3,-34,0,-28,3,-34,1.8)])})+K('M-13 3Q-14 -5 -7 -5T-1 3ZM1 3Q0 -5 7 -5T13 3Z','#a39a8c',{licht:0,w:1.6})+'</g>'
      +'<g data-ko><g data-kk>'+K('M-19 -50Q-20 -62 -18 -78L-8 -69Q0 -72 8 -69L18 -78Q20 -62 19 -50Q14 -36 0 -35T-19 -50Z','#827a70',{licht:0,w:2.4,rand:[-2,1.4],rf:'#c8dde0',innen:tusche([zacken([[-19,-66],[-18,-44]],[1,.1],9,3.2,2.4),T(-4,-69,-3,-64,-4,-60,2),T(0,-70,0,-64,0,-60,2),T(4,-69,3,-64,4,-60,2),'M-15 -72L-14 -64L-9 -67ZM15 -72L14 -64L9 -67Z'])})
      +'<path d="M-3 -46H3L0 -42.6Z" fill="#d99a8a" stroke="#07090c" stroke-width="1.2"/><path d="M0 -42.6V-40.6M0 -40.6Q-3 -38.4 -6 -40.4M0 -40.6Q3 -38.4 6 -40.4M-9 -43L-25 -46M-9 -41L-24 -39M9 -43L25 -46M9 -41L24 -39" fill="none" stroke="#07090c" stroke-width="1.3" stroke-linecap="round"/></g>'
      +'<g data-au><path d="M-14 -53Q-9 -59 -3.4 -52Q-9 -47.6 -14 -53ZM14 -53Q9 -59 3.4 -52Q9 -47.6 14 -53Z" fill="#fff07a" stroke="#07090c" stroke-width="1.6"/><path d="M-8.6 -56.4Q-6.6 -52.6 -8.6 -49Q-10.6 -52.6 -8.6 -56.4ZM8.6 -56.4Q10.6 -52.6 8.6 -49Q6.6 -52.6 8.6 -56.4Z" fill="#07090c"/></g></g></g></g>'
      +`<path data-bo d="M250 444H334L520 620H330ZM354 444H434L680 620H550Z" fill="#1a1208" opacity="0"/>`+['l','r'].map(s=>`<g clip-path="url(#nwtk)"><g data-v${s}><path data-a stroke="${I}" stroke-width="5.2" stroke-linejoin="round" fill="${I}"/><path data-f fill="#526254"/><path data-t fill="${I}"/><path data-k fill="none" stroke="${s=='l'?'#3f5a5c':'#a9b27a'}" stroke-width="2"/></g></g>`).join('');nr=alt;
    const q=k=>this.gN.querySelector(`[data-${k}]`);for(const k of['ka','kp','ko','kk','au','sw','sv','bo','vl','vr'])this['nw_'+k]=q(k);this.nwV=['vl','vr'].map(k=>['a','f','t','k'].map(d=>this['nw_'+k].querySelector(`[data-${d}]`)));this.gN.style.display='none';
    // Vorhangschnur, hängt immer da. Augen leuchten über der Dunkelheit
    this.gNs=el('g',{});this.svg.insertBefore(this.gNs,this.gF);this.gNs.innerHTML=`<path data-a stroke="${I}" stroke-width="5" fill="none"/><path data-b stroke="#d9cfae" stroke-width="2.2" fill="none"/><path data-q d="M-3 0H3L5 16H-5Z" fill="#d9a23c" stroke="${I}" stroke-width="2" stroke-linejoin="round"/>`;this.nwS=['a','b','q'].map(k=>this.gNs.querySelector(`[data-${k}]`));
    this.gNe=el('svg',{class:'live',preserveAspectRatio:'none'});this.gNe.style.pointerEvents='none';this.cS.before(this.gNe);this.gNe.innerHTML='<radialGradient id="nwgl"><stop offset="0" stop-color="#ffe98a" stop-opacity=".5"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0"/></radialGradient><g data-e><ellipse cx="-9" cy="-53" rx="9" ry="8" fill="url(#nwgl)"/><ellipse cx="9" cy="-53" rx="9" ry="8" fill="url(#nwgl)"/><g data-l><path d="M-14 -53Q-9 -59 -3.4 -52Q-9 -47.6 -14 -53ZM14 -53Q9 -59 3.4 -52Q9 -47.6 14 -53Z" fill="#f3e27a"/><path d="M-8.6 -56.4Q-6.8 -52.6 -8.6 -49Q-10.4 -52.6 -8.6 -56.4ZM8.6 -56.4Q10.4 -52.6 8.6 -49Q6.8 -52.6 8.6 -56.4Z" fill="#07090c"/></g></g>';this.nwE=this.gNe.querySelector('[data-e]');this.nwL=this.gNe.querySelector('[data-l]');this.gNe.style.display='none';return ladenVorNw.call(this)},
  mischeBeutel(){return mischeVorNw.call(this).filter(n=>n!='nachtwache')},
  /* Solange er die Lampe für seinen Blick gelöscht hat, gilt der Raum im Bild als dunkel */
  bildVon(r){if(r!='wohn'||!this.nwAus)return bildVorNw.call(this,r);const a=this.an.wohn;this.an.wohn=false;try{return bildVorNw.call(this,r)}finally{this.an.wohn=a}},
  nwVor(){const a=this.nwAus;this.nwAus=true;const p=this.bildVon('wohn');this.nwAus=a;return p},
  async lampeKlick(aus){this.nwAus=aus;this.neben(this.raum())},
  /* Meldung von draußen: nur nachts, nicht während der Klingel, höchstens alle 15 Minuten */
  nwJetzt(){return Date.now()},
  bewegung(){const j=this.nwJetzt(),da=n=>this.name==n||this.wartet==n;if(!this.z.nacht||da('klingel')||da('nachtwache')||j-this.nwZuletzt<NWPAUSE)return false;this.nwZuletzt=j;this.starte('nachtwache');return true},
  hausSchritt(){schrittVorNw.call(this);const wo=this.r=='wohn';if(wo!==this.nwWo){this.nwWo=wo;this.gNs.style.display=wo?'':'none'}if(wo){const y=236+Math.sin(Math.PI*this.nwZu)*46,d=`M306 74Q${r1(307+Math.sin(this.t*.8))} 160 306 ${r1(y)}`;setz(this.nwS[0],'d',d);setz(this.nwS[1],'d',d);setz(this.nwS[2],'transform',`translate(306 ${r1(y)})`)}const an=this.r=='wohn'&&(this.nwZu>0||this.nwAugen>0||this.nwKatze>0);if(an!==this.nwDa){this.nwDa=an;this.gN.style.display=this.gNe.style.display=an?'':'none'}if(!an)return;const t=this.t,Z=this.nwZu,S=this.nwSpalt,k=Z.toFixed(3)+S.toFixed(3);
    if(k!==this.nwK){this.nwK=k;[nwVorhang(true,mix(90,212,Z),S*30),nwVorhang(false,mix(250,204,Z),S*17)].forEach((v,i)=>{const V=this.nwV[i];setz(V[0],'d',v[0]);setz(V[1],'d',v[0]);setz(V[2],'d',v[1]);setz(V[3],'d',v[2])});const o=Math.min(1,Z*14).toFixed(2);setz(this.nw_vl,'opacity',o);setz(this.nw_vr,'opacity',o);setz(this.nw_bo,'opacity',(Z*.24).toFixed(3))}
    const q=this.nwKatze,w=this.nwWeg,b=(t%4.3)<.16||((t+1.7)%7.1)<.5?.12:1;setz(this.nw_ka,'transform',`translate(${r1(KATZE[0]+w*46)} ${r1(KATZE[1]+(1-q)*7-Math.sin(w*Math.PI)*16+w*w*100)})`);setz(this.nw_kp,'opacity',q.toFixed(2));setz(this.nw_kk,'opacity',q.toFixed(2));setz(this.nw_ko,'transform',`rotate(${r1(Math.sin(t*.7)*3+Math.max(0,Math.sin(t*.45))*8*q)} 0 -40)`);
    setz(this.nw_au,'opacity',this.nwAugen.toFixed(2));setz(this.nw_au,'transform',`translate(0 -52.6) scale(1 ${b}) translate(0 52.6)`);{const v=Math.max(klemm((S-.6)/.3,0,1),klemm((1-Z-.35)/.2,0,1))*this.nwAugen*(1-klemm(w*3,0,1));setz(this.nwE,'opacity',v.toFixed(2));setz(this.nwE,'transform',this.nw_ka.getAttribute('transform')+' '+this.nw_ko.getAttribute('transform'));setz(this.nwL,'transform',this.nw_au.getAttribute('transform'))}const s=Math.sin(t*1.9)*6,d=`M20 -6Q38 -4 ${r1(36+s*.3)} -20Q${r1(35+s*.6)} -31 ${r1(29+s)} -30`;setz(this.nw_sw,'d',d);setz(this.nw_sv,'d',d)},
  kamera(dt){kameraVorNw.call(this,dt);if(this.nwDa)setz(this.gNe,'viewBox',this.svg.getAttribute('viewBox'))},
  nwTween(k,z,d){const a=this[k];return this.tween(d,q=>{this[k]=mix(a,z,q)})},
  /* Zieht an der Schnur, die Hand folgt ihr */
  schnur(z){const a=this.nwZu;return this.tween(1.3,q=>{this.nwZu=mix(a,z,q);this.f.p=this.greifPose(306,240+Math.sin(Math.PI*this.nwZu)*46)})},
  async nachtwache(){const f=this.f; // E20
    this.nwKatze=this.nwWeg=this.nwAugen=this.nwSpalt=0;this.gesicht('hoch');await this.warte(.7);this.gesicht('links');await this.haltung(h({k:[-1,0,-3]}),.4);await this.warte(.9);this.gesicht('ernst');
    // Lampe aus
    if(this.an.wohn&&this.z.nacht){this.neben(this.nwVor());const re=f.x>640;await this.geh(re?716:562,512);f.dir=re?-1:1;f.hr='griff';await this.greif(re?652:630,262,.6);await this.warte(.25);await this.lampeKlick(true);await this.warte(.45);f.hr='locker';await this.haltung('steh',.5);await this.warte(.4)}
    // Vorhang zu, an der Schnur neben dem Fenster
    await this.geh(374,514,{tempo:105});f.dir=-1;this.nah(1.35);this.gesicht('ernst');f.hr='griff';await this.greif(306,240,.7);await this.schnur(1);await this.warte(.5);f.hr='locker';await this.haltung('steh',.5);this.gesicht('links');await this.warte(.8);
    // Ein Spalt, dahinter zwei Augen
    this.gesicht('ernst');await this.geh(326,514,{tempo:90});f.dir=-1;f.hr='zeig';await this.greif(219,254,.9);await this.warte(.4);this.neben(this.nwTween('nwAugen',1,.5));this.nah(1.6);f.hr='griff';this.neben(this.nwTween('nwSpalt',1,1.1));const p=this.greifPose(224,254);await this.haltung(p,1.1);await this.warte(1.7);this.gesicht('hoch');await this.warte(1.3);
    // Es ist eine Katze
    if(this.melde)this.melde(NAMEN.nachtwache,'katze');await this.nwTween('nwKatze',1,.8);await this.warte(1.4);this.gesicht('halb');await this.warte(1.6);await this.nwTween('nwSpalt',0,.7);f.hr='locker';await this.haltung('steh',.6);await this.warte(.5);
    await this.geh(374,514,{tempo:105});f.dir=-1;f.hr='griff';await this.greif(306,240,.7);await this.schnur(0);f.hr='locker';await this.haltung('tasche',.8);this.nah(1.4);await this.warte(1.6);this.gesicht('laechelt');await this.warte(2.6);this.gesicht('ernst');
    await this.nwTween('nwWeg',1,.75);this.nwKatze=this.nwAugen=this.nwWeg=0;await this.warte(1.1);this.gesicht('halb');await this.haltung(h({...TASCHE,k:[1,2,6]}),.5);await this.warte(.9);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.5);
    // Lampe wieder an
    if(this.nwAus){this.neben(bildVorNw.call(this,'wohn'));await this.geh(562,512);f.dir=1;f.hr='griff';await this.greif(630,262,.6);await this.warte(.2);await this.lampeKlick(false);await this.warte(.4);f.hr='locker';await this.haltung('tasche',.7);await this.warte(1)}}
});
Film.prototype.ruhe=function(){ruheVorNw.call(this);if(!this.gN)return;if(this.nwAus)this.lampeKlick(false);for(const k of['nwZu','nwSpalt','nwAugen','nwKatze'])if(this[k]){if(this.r=='wohn')this.neben(this.nwTween(k,0,.5));else this[k]=0}this.nwWeg=0};
