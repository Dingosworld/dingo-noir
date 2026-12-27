/* Fernseher und Musik (E23, WO1). Ergänzt Wohnzimmer und Klasse Film. */
Object.assign(NAMEN,{fernsehen:'Er sieht fern',musik:'Er hört Musik'});
Object.assign(ORT,{fernsehen:'wohn',musik:'wohn'});
const FSPAUSE=15*60e3,FSGLAS='M476 337Q513 329 550 336Q557 337 557 344V414Q557 421 550 422Q513 429 476 425Q469 424 469 417V345Q469 338 476 337Z';
/* Röhrengerät auf vier Beinen, leicht zum Sofa gedreht. Eigene Zufallszahlen, damit das übrige Zimmer gleich bleibt. */
function fernsehGeraet(tag){const alt=sd;sd=616;const o=tusche(['M424 476Q500 462 604 478Q500 492 424 476Z',T(497,316,478,288,462,262,3),T(503,316,528,290,548,258,3)])+tusche([T(497,316,479,289,463,264,1.2),T(503,316,528,291,547,260,1.2)],'#d9cfae')+
  [[440,8],[466,8],[578,8]].map(([x,b])=>K(`M${x} 436H${x+b+2}L${x+b-1} 478H${x+3}Z`,'#4a2c12',{w:2,rand:[-2,0]})).join('')+
  K('M432 330L458 320V446L432 438Z','#6b3f1b',{w:2.6,innen:tusche([zacken([[432,330],[433,440]],[1,.05],22,3.4,3.4),schraff(434,330,22,106,1.5,7,1.6,30)])})+
  K('M456 320L594 318V444L456 446Z','#8a5a2c',{w:3,rand:[-2.4,3],innen:tusche([zacken([[458,444],[594,443]],[.1,-1],9,4,3),schraff(458,430,130,12,0,6,1.2,40)])})+K('M488 318Q500 306 512 318Z','#3a2414',{w:2})+
  K('M470 329Q513 321 556 328Q565 329 565 340V418Q565 430 556 431Q513 437 470 433Q462 432 462 422V340Q462 330 470 329Z','#c9b486',{w:1.8,rand:[-2,2],innen:tusche(zacken([[462,332],[463,430]],[1,.1],7,4,2.6))})+
  `<path d="${FSGLAS}" fill="#1b2626" stroke="${I}" stroke-width="3"/><path d="M478 344Q496 337 520 337L486 392Q476 396 476 384Z" fill="#8fb0b0" opacity="${tag?.3:.16}"/>`+
  [[580,346,6.5],[580,366,6.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#d9a23c" stroke="${I}" stroke-width="2.4"/>`+tusche(T(x-3,y+3,x,y,x+3,y-4,2))).join('')+tusche([0,1,2,3,4,5].map(i=>T(571,386+i*8,580,385+i*8,589,386+i*8,3)));sd=alt;return o}

/* Der alte Schwarz-Weiß-Krimi: vier Einstellungen, h = Helligkeit */
const FSBILD=[{h:.75,b:'<path d="M460 325H565V435H460Z" fill="#9fb9bc"/><path d="M460 325H486V435H460ZM536 325H565V435H536Z" fill="#33464a"/><path d="M518 340H522V435H518Z" fill="#10181a"/><path d="M510 334H530L526 344H514Z" fill="#f2faf6"/><path d="M514 344H526L546 435H494Z" fill="#e3f0ec" opacity=".55"/><g data-m><path d="M478 435V396Q479 384 490 381V376Q484 374 484 366H480V363H486L488 353H502L504 363H511V366H506Q506 375 500 377V381Q511 384 512 396V435Z" fill="#0b1012"/></g>'},
  {h:.4,b:'<path d="M460 325H565V435H460Z" fill="#24363b"/><path d="M460 382L484 372L506 380L532 368L565 380V435H460Z" fill="#0d1517"/><path d="M460 402H565V435H460Z" fill="#54696c"/><g data-m><path d="M488 412V402Q490 397 498 396L505 386H526L535 396Q545 398 546 412Z" fill="#070b0c"/><path d="M503 395L508 389H514V395ZM517 395V389H525L530 395Z" fill="#b8d0d0"/><circle cx="500" cy="412" r="5" fill="#070b0c"/><circle cx="535" cy="412" r="5" fill="#070b0c"/><path d="M488 402L462 396V414L488 406Z" fill="#f2faf6" opacity=".75"/></g><path data-r stroke="#e3f0ec" stroke-width="2.4" stroke-dasharray="12 12" d="M440 426H590" fill="none"/>'},
  {h:.95,b:'<path d="M460 325H565V435H460Z" fill="#cfdedc"/><path d="M460 325H565V352L460 340Z" fill="#8fa6a8"/><path d="M460 435V404Q468 396 474 394Q466 388 466 376Q466 360 482 360Q496 362 496 374L500 382L495 384V391Q493 396 486 396Q498 402 500 435Z" fill="#12191b"/><g data-m><path d="M565 435V400Q556 394 552 391Q560 386 560 374Q559 358 543 358Q530 361 530 372L526 380L531 382V389Q533 394 540 394Q527 402 526 435Z" fill="#33464a"/></g>'},
  {h:.55,b:'<path d="M460 325H565V435H460Z" fill="#3d5357"/><path d="M492 345H536V435H492Z" fill="#dcebe6"/><path d="M536 345L549 338V435H536Z" fill="#1a2628"/><g data-m><path d="M502 435V398Q503 390 509 388Q505 385 505 379H501V377H506L508 369H519L521 377H526V379H522Q522 385 518 388Q525 390 526 398V435Z" fill="#0b1012"/></g><path d="M502 435L526 435L548 452H470Z" fill="#0b1012"/>'}];
const NOTEN=['M-6 6A6 4.4 -20 1 0 5 3L5 -20Q14 -14 13 -4Q18 -18 5 -29H1.6V.6Q-4 -1 -6 6Z','M-11 7A5.6 4.2 -20 1 0 -1 4V-15L12 -18V-1Q4 -2 2.4 3.6A5.6 4.2 -20 1 0 15 1V-28L-4 -23.6V2Q-9 1 -11 7Z'];

/* Bläulicher Schein nur auf den Flächen, die Tusche bleibt schwarz */
async function scheinTeil(n){const t=TEILE[n],i=new Image();i.src=t.url;await i.decode();const c=document.createElement('canvas'),b=c.width=i.naturalWidth,h=c.height=i.naturalHeight,x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);const D=x.getImageData(0,0,b,h),d=D.data;
  for(let y=0,p=0;y<h;y++)for(let X=0;X<b;X++,p+=4){const l=(d[p]*.3+d[p+1]*.6+d[p+2]*.1)/255,q=klemm((X/b-.3)/.45,0,1);d[p+3]=d[p+3]*Math.min(1,l*1.5)*q;d[p]=176;d[p+1]=222;d[p+2]=230}
  x.putImageData(D,0,0);TEILE['s_'+n]={box:t.box,url:c.toDataURL()}}

const mischeVorFs=Film.prototype.mischeBeutel,schrittVorFs=Film.prototype.hausSchritt,ruheVorFs=Film.prototype.ruhe,ladenVorFs=Film.prototype.hausBauen;
const FERNSITZ=h({k:[3,1,2],lehn:3},SITZ);
Object.assign(Film.prototype,{
  hausBauen(){Object.assign(this,{tvHa:false,muHa:false,leer:{fernseher:true,musik:true,sauger:true,heizung:true},tvZiel:0,tvAn:0,tvLicht:0,muStark:0,fsZeit:{fernsehen:-1e15,musik:-1e15},fsT:0,fsB:0,fsNb:0});
    this.gTv=el('g',{});this.svg.insertBefore(this.gTv,this.gF);this.gTv.innerHTML=`<radialGradient id="fsgl"><stop offset="0" stop-color="#bfe6ec" stop-opacity=".6"/><stop offset=".45" stop-color="#8fc4d0" stop-opacity=".26"/><stop offset="1" stop-color="#8fc4d0" stop-opacity="0"/></radialGradient><clipPath id="fsc"><path d="${FSGLAS}"/></clipPath><ellipse data-h cx="513" cy="384" rx="190" ry="150" fill="url(#fsgl)"/><path data-f d="M450 482H610L760 600H420Z" fill="#bfe6ec"/><g clip-path="url(#fsc)"><path d="M460 325H565V435H460Z" fill="#10181a"/><g data-z>${FSBILD.map(q=>`<g>${q.b}</g>`).join('')}<path data-s stroke="#f2faf6" fill="none" stroke-width="1.6" opacity=".5"/></g><path d="${[...Array(18)].map((_,i)=>`M460 ${328+i*6}H565`).join('')}" stroke="#07090c" stroke-width="1" opacity=".28"/><path d="M478 344Q496 337 520 337L486 392Q476 396 476 384Z" fill="#fff" opacity=".12"/></g>`;
    const q=k=>this.gTv.querySelector(`[data-${k}]`);this.tvE={h:q('h'),f:q('f'),z:q('z'),s:q('s')};this.tvB=[...this.tvE.z.children].slice(0,4);this.tvM=this.tvB.map(b=>b.querySelector('[data-m]'));this.tvR=q('r');this.gTv.style.display='none';
    this.gNo=el('g',{});this.svg.insertBefore(this.gNo,this.gF);this.noten=Array.from({length:4},(_,i)=>el('path',{d:NOTEN[i%2],fill:'#f1dca2',stroke:I,'stroke-width':2.6,'stroke-linejoin':'round','paint-order':'stroke'},this.gNo));this.gNo.style.display='none';
    const f=this.f;this.fsS=[bild('s_k_ernst',f.k),bild('s_rumpf',f.rumpf)];this.fsS.forEach(e=>e.style.display='none');return ladenVorFs.call(this)},
  /* Im dunklen Zimmer hellt das Gerät den Dunkelschleier um sich herum auf */
  fsHell(){const S=this.schleierBild,q=S&&this.r==this.wo('fernseher')?Math.round(this.tvAn*4)/4:0;if(q===this.fsH)return;const war=this.fsH;this.fsH=q;if(!S||(!q&&!war))return;const x=flaeche(this.cD),k=S.width/this.RB;x.globalCompositeOperation='copy';x.drawImage(S,0,0);x.globalCompositeOperation='source-over';if(!q)return;
    const dx=this.dx('fernseher');for(const [X,Y,r,a]of[[513+dx,380,250,.95],[846+dx,345,170,.42]]){const g=x.createRadialGradient(X*k,Y*k,0,X*k,Y*k,r*k);g.addColorStop(0,`rgba(255,255,255,${a*q})`);g.addColorStop(.35,`rgba(255,255,255,${a*q*.72})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,S.width,S.height)}},
  /* leer: für dieses Gerät ist in der Karte nichts eingetragen. Dann benutzt er es ab und zu von allein */
  mischeBeutel(){const r=mischeVorFs.call(this).filter(n=>n!='musik'&&!(n=='fernsehen'&&!this.leer.fernseher&&!this.tvHa)&&!(n=='platte'&&!this.leer.musik&&!this.muHa));const zu=n=>r.splice(Math.floor(Math.random()*r.length),0,n);if(this.tvHa){zu('fernsehen');zu('fernsehen')}if(this.muHa||this.leer.musik&&Math.random()<.6)zu('musik');return r},
  /* Meldung aus der Karte: art = fernseher|musik. still = nur Zustand übernehmen, keine Szene */
  medium(art,an,still){const tv=art=='fernseher',n=tv?'fernsehen':'musik';if(tv){if(this.tvHa===an)return false;this.tvHa=an;this.tvZiel=an?1:0}else{if(this.muHa===an)return false;this.muHa=an;if(an&&!this.dreht&&this.name!='platte'){this.platteDrauf=true;this.dreht=1}this.muZiel=an?1:0}
    if(!an||still)return false;const j=this.nwJetzt();if(this.hmBei(n)||j-this.fsZeit[n]<FSPAUSE)return false;this.fsZeit[n]=j;if(this.hmBei('klingel')||this.hmBei('heimkehr')){if(!this.wartet)this.wartet=n;else return false}else this.starte(n);return true},
  hausSchritt(){schrittVorFs.call(this);const t=this.t,dt=klemm(t-this.fsT,0,.1),f=this.f;this.fsT=t;
    if(this.muZiel!=null&&this.name!='platte'){const a=this.arm,z=this.muZiel;this.arm=a<z?Math.min(z,a+dt*1.2):Math.max(z,a-dt*1.2);if(this.arm===z){if(!z)this.dreht=0;this.muZiel=null}}
    this.tvAn=this.tvAn<this.tvZiel?Math.min(1,this.tvAn+dt*1.4):Math.max(this.tvZiel,this.tvAn-dt*2.6);
    const an=this.r==this.wo('fernseher')&&this.tvAn>0,X0=600+this.dx('fernseher');if(an!==this.tvDa){this.tvDa=an;this.gTv.style.display=an?'':'none'}
    this.fsHell();
    if(an){if(t>this.fsNb){this.fsB=(this.fsB+1+Math.floor(Math.random()*3))%4;this.fsNb=t+wuerfel(2.4,5.5);this.fsVon=t;this.tvB.forEach((b,i)=>b.style.display=i===this.fsB?'':'none')}
      const B=this.fsB,u=t-this.fsVon,A=this.tvAn,ziel=FSBILD[B].h*(.93+.07*Math.sin(t*23)*Math.sin(t*7.3))*(A<1?A*A:1);this.tvLicht+=(ziel-this.tvLicht)*Math.min(1,dt*14);const L=Math.round(this.tvLicht*40)/40,E=this.tvE,m=B==0?`translate(${r1(u*2.4)} 0)`:B==1?`translate(${r1(-6+u*3)} ${r1(Math.sin(t*19)*.6)})`:B==2?`translate(${r1(-u*1.1)} ${r1(Math.sin(t*2.2)*1.2)})`:`translate(${r1(-514*(1+u*.05-1))} ${r1(-400*u*.05)}) scale(${(1+u*.05).toFixed(3)})`;setz(this.tvM[B],'transform',m);if(B==1)setz(this.tvR,'stroke-dashoffset',r1(t*-60%24));
      const x=Math.min(1,A/.35),y=Math.max(.02,(A-.3)/.7);setz(E.z,'transform',A<1?`translate(513 380) scale(${x.toFixed(3)} ${Math.min(1,y).toFixed(3)}) translate(-513 -380)`:'');const sy=330+(t*31)%110;setz(E.s,'d',A<1||u<.18?`M462 ${r1(sy)}H565M462 ${r1(330+(t*77)%100)}H565`:`M462 ${r1(sy)}H565`);setz(E.s,'opacity',A<1||u<.18?.6:.1);
      const dunkel=this.z.nacht?this.an[this.r]?.75:1:.35;setz(E.h,'opacity',(L*dunkel).toFixed(3));setz(E.f,'opacity',(L*dunkel*.13).toFixed(3))}
    // Schein auf Gesicht und Weste, wenn er zum Gerät schaut
    const s=an&&f.dir<0&&f.x>X0?Math.round(this.tvLicht*klemm(1.5-(f.x-X0)/420,0,1)*(this.z.nacht?this.an[this.r]?.62:.8:.4)*50)/50:0;if(s!==this.fsZ){this.fsZ=s;this.fsS.forEach((e,i)=>{e.style.display=s>0?'':'none';e.setAttribute('opacity',i?s*.55:s)})}
    // Noten steigen auf, solange die Platte bei Musik oder in seiner Szene läuft
    const spielt=this.dreht&&this.arm>.95&&(this.muHa||this.name=='platte'||this.name=='musik');this.muStark=klemm(this.muStark+(spielt?dt:-dt)*.7,0,1);const nd=this.r==this.wo('musik')&&this.muStark>0;if(nd!==this.noDa){this.noDa=nd;this.gNo.style.display=nd?'':'none'}
    if(nd)this.noten.forEach((e,i)=>{const q=(t/6.4+i*.27)%1,n=Math.floor(t/6.4+i*.27),x=1424+((n*37+i*23)%50-25)+q*22+Math.sin(q*9+i*2)*11,y=352-q*215;setz(e,'transform',`translate(${r1(x)} ${r1(y)}) rotate(${r1(Math.sin(q*8+i)*13)}) scale(${r1(8+q*4)/10})`);setz(e,'opacity',(Math.min(1,q*7,(1-q)*3)*.92*this.muStark).toFixed(2))})},

  async fernsehen(){const f=this.f; // E23, WO1
    if(!this.tvHa){await this.geh(694,514);f.dir=-1;this.gesicht('runter');f.hr='zeig';await this.greif(582,350,.7);this.tvZiel=1;await this.warte(.5);f.hr='locker';this.gesicht('ernst');await this.haltung('tasche',.6);await this.warte(1.4)}
    else{this.gesicht(f.x-this.vs>560?'links':'rechts');await this.warte(.8);this.gesicht('ernst');await this.geh(694,514);f.dir=-1;await this.haltung('tasche',.6);await this.warte(1.6)}
    this.blick=this.handy?665:725;await this.geh(846,508);f.dir=-1;await this.haltung('hoch',.65);await this.haltung('sitz',.45);this.zoom=this.handy?1:1.14;await this.haltung(FERNSITZ,.8);await this.warte(3);
    const an=()=>this.tvZiel>0,runden=this.tvHa?3:2;let nick=false;
    for(let i=0;i<runden&&an();i++){const w=Math.random();
      if(!nick&&(i==runden-1?w<.65:w<.2)){nick=true;this.gesicht('halb');await this.warte(2.2);this.gesicht('zu');await this.warte(1);if(this.melde)this.melde('Er nickt vor dem Fernseher ein','fernschlaf');await this.haltung(h({k:[5,4,15]},FERNSITZ),2.2);for(let k=0;k<3&&an();k++){await this.haltung(h({k:[5,3,13]},FERNSITZ),1.5);await this.haltung(h({k:[5,4,16]},FERNSITZ),1.5)}
        await this.haltung(h({k:[1,0,-3]},FERNSITZ),.35);this.gesicht('hoch');await this.warte(1);this.gesicht('ernst');await this.haltung(FERNSITZ,.8);await this.warte(1.4)}
      else if(w<.6){await this.haltung(h({k:[5,3,6],lehn:9},FERNSITZ),.9);await this.warte(3.4);this.gesicht('halb');await this.warte(1.4);this.gesicht('ernst');await this.haltung(FERNSITZ,.9);await this.warte(1.6)}
      else{await this.warte(2.4);this.gesicht('runter');await this.haltung(h({k:[4,3,9]},FERNSITZ),.5);await this.warte(.7);await this.haltung(FERNSITZ,.5);this.gesicht('laechelt');await this.warte(2.2);this.gesicht('ernst');await this.warte(1.6)}}
    if(!an()){this.gesicht('hoch');await this.warte(1.3);this.gesicht('ernst')}
    await this.aufrecht();if(an()&&!this.tvHa){await this.geh(694,514);f.dir=-1;this.gesicht('runter');f.hr='zeig';await this.greif(582,350,.7);this.tvZiel=0;await this.warte(.4);f.hr='locker';this.gesicht('ernst');await this.haltung('steh',.6)}this.zoom=1;await this.warte(.6);this.blick=null},
  async musik(){const f=this.f,selbst=!this.muHa; // E23
    if(!selbst){this.gesicht('hoch');await this.warte(1);this.gesicht('ernst')}await this.geh(1346,512,{tempo:125});f.dir=1;
    if(selbst&&!(this.dreht&&this.arm>.95)){this.gesicht('runter');f.hr='zeig';await this.greif(1406,366);this.platteDrauf=true;await this.warte(.3);this.dreht=1;await this.greif(1444,366,.5);await this.tween(.8,q=>{this.arm=Math.max(this.arm,q)});f.hr='locker';await this.haltung('steh',.6)}
    this.nah(1.2);this.gesicht('runter');await this.haltung('hinten',.6);await this.warte(1.6);this.gesicht('halb');await this.haltung('tasche',.7);await this.warte(.6);this.gesicht('zu');
    const wipp=async(n,b)=>{for(let i=0;i<n;i++)await this.tween(1.15,q=>{const s=Math.sin(q*Math.PI);f.p={...HALTUNG[b],k:[1,s*1.5,(HALTUNG[b].k||[0,0,0])[2]+s*4],rf:-9*s}},gleich)};
    await this.haltung(h({k:[1,0,0]},HALTUNG.tasche),.3);await wipp(5,'tasche');this.gesicht('laechelt');await this.warte(1.6);this.gesicht('ernst');this.nah(1);
    if(this.vs||Math.random()<.5){await this.geh(1210,VORN-30,{tempo:105});f.dir=1;this.nah(1.15);await this.haltung('schraenk',.8);this.gesicht('zu');await wipp(5,'schraenk');this.gesicht('ernst');await this.warte(1.4)}
    else{await this.setzen(1010);this.nah(1.15);await this.haltung('lehnt',.9);this.gesicht('zu');for(let i=0;i<5;i++)await this.tween(1.3,q=>{const s=Math.sin(q*Math.PI);f.p={...HALTUNG.lehnt,k:[-4,s*1.2,-6+s*4],rf:-8*s}},gleich);this.gesicht('laechelzu');await this.warte(2.4);this.gesicht('ernst')}
    this.nah(1);await this.aufrecht();if(!this.muHa)this.muZiel=0;await this.haltung('steh',.6)}
});
Film.prototype.ruhe=function(){ruheVorFs.call(this);if(this.name=='musik'&&!this.muHa)this.muZiel=0;this.blick=null;this.tvZiel=this.tvHa?1:0;this.f.p.rf&&this.f.p.dy<40&&(this.f.p={...this.f.p,rf:0})};
