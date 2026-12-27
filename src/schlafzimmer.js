/* Schlafzimmer: Raum, Kleiderschrank, Bett, Wecker, Lichtstreifen und die Szenen SC1 bis SC5. Ergänzt RAEUME, MALER und die Klasse Film. */
RAEUME.schlaf={b:1600,name:'Schlafzimmer',lampe:[519,276],fenster:[1175,200],scheibe:1010,tueren:[{nach:'flur',x:70,b:150,l:1}]};
MALER.schlaf=z=>schlafzimmer(z);
const SK={x:270,b:168,o:122,u:448},BETTX=778,HUTORT=[573,284]; // Schrankinneres, Liegeplatz, Hut auf dem Bettpfosten
function schlafzimmer(z){return blatt('schlaf',z,83,(B,D)=>{let h='',t='';
    h+=`<rect width="${B}" height="450" fill="#566673"/>`;
    for(let r=0;r<13;r++)for(let c=-1;c<B/46;c++){const x=c*46+(r%2)*23+23,y=r*36+6,e=D(x,y)+ab(-.1,.1);h+=`<path d="M${x} ${y-15}Q${x+4} ${y-6} ${x+11} ${y}Q${x+4} ${y+6} ${x} ${y+15}Q${x-4} ${y+6} ${x-11} ${y}Q${x-4} ${y-6} ${x} ${y-15}Z" fill="#6f7f86"/>`;
      t+=T(x-11,y,x-3,y+7,x,y+15,1+e*2.4)+T(x,y-15,x-4,y-5,x-11,y,.9+e*1.6);const n=Math.max(0,Math.round((e-.16)*13));for(let k=0;k<n;k++){const a=x+ab(-24,20),b=y+ab(-18,16);t+=T(a,b,a+5,b+4,a+ab(8,18),b+ab(6,14),ab(.9,1.4)+e*2)}}
    return [h,t]},{b:50,f:['#8a5630','#74441f']},(p,{z,N,tag,grp})=>{
    // Kleiderschrank, die offenen Türen kommen als eigene Ebene
    p(tusche(['M250 468Q350 454 464 470V482H250Z',R(446,120,16,344)]),K(R(262,112,184,350),'#6b3f1b',{w:3,rand:[-3,3],innen:tusche(schraff(262,112,184,350,1.57,10,1.4,44))}),K('M252 98H456V112H448L444 118H264L260 112H252Z','#7a4a22',{w:2.6,rand:[0,3]}));
    for(const x of[270,355])p(K(R(x,122,83,326),'#7f4c24',{w:2.2,rand:[-2.4,2],innen:tusche([zacken([[x,124],[x,446]],[1,.08],18,4,3.2),schraff(x+2,124,80,322,1.57,13,1.3,40)])}),K(R(x+13,138,57,130),'#8d5a2c',{licht:0,w:1.8,rand:[2,-2.4]}),K(R(x+13,286,57,148),'#8d5a2c',{licht:0,w:1.8,rand:[2,-2.4]}));
    for(const x of[343,360])p(K(R(x,272,5,26),'#d9a23c',{licht:0,w:1.3}));p(K(R(266,452,176,10),'#54300f',{w:1.8}));
    // Nachttisch mit Schublade, Buch und Wecker
    p(tusche('M474 470Q520 460 566 472V480H474Z'),K(R(484,366,72,96),'#7a4a22',{w:2.6,rand:[-2.4,0],innen:tusche([zacken([[484,368],[484,460]],[1,.05],16,3.6,3.2),zacken([[484,369],[556,369]],[.1,1],8,4,2.6),schraff(486,370,68,90,1.57,12,1.3,30)])}),K(R(492,376,56,26),'#8d5a2c',{w:1.6,rand:[-1.6,1.6]}),K(R(492,410,56,44),'#24160b',{licht:0,w:1.6}),K('M496 454V440H538V454Z M500 440V432H532V440Z','#8a3a22',{w:1.4,rand:[-1.4,1.4]}),K('M516 389a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z','#d9a23c',{licht:0,w:1.2}),K(R(478,356,84,11),'#a9753a',{w:2.4,rand:[0,3],innen:tusche(schraff(478,358,84,8,0,6,1.4,24))}));
    p(K('M504 356Q504 350 512 348V310H517V348Q526 350 526 356Z','#b98a3a',{w:1.8,rand:[-1.8,1]}));
    if(z.steh)p('<ellipse cx="515" cy="292" rx="105" ry="88" fill="url(#hof)"/>');
    p(K('M500 262H530L548 312Q515 320 482 312Z','url(#schirm)',{licht:0,w:2.4,innen:tusche([zacken([[500,262],[482,312]],[1,.05],10,4,2),zacken([[530,262],[548,312]],[-1,.05],8,5,1.8)],z.steh?'#a3550f':'#2a2014')}));if(z.steh)p('<path d="M484 312Q515 320 546 312" fill="none" stroke="#fff7cf" stroke-width="2.2"/>');
    p(K('M533 355L536 350M553 355L550 350','none',{licht:0,w:2.4}),K('M533 331a4 4 0 0 1 8 -3Z M553 331a4 4 0 0 0 -8 -3Z','#d9a23c',{licht:0,w:1.2}),K('M531 342a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z','#8a3a22',{licht:0,w:2,rand:[-1.6,1]}),'<circle cx="543" cy="342" r="8.4" fill="#efe0b6" stroke="#07090c" stroke-width="1.2"/>');
    // Bild über dem Bett: Leuchtturm
    p(tusche(R(712,120,146,98)),K(R(718,114,136,90),'#8a5a2c',{w:2.6,rand:[-2.4,2.4]}),K(R(728,124,116,70),N?'#27414b':'#8fa09a',{licht:0,w:1.6,innen:'<path d="M728 172H844V194H728Z" fill="#1f3942"/><path d="M806 142L728 128V152Z" fill="#efd99a" opacity=".6"/>'+tusche(['M802 178L804 148H812L814 178Z','M803 147V139H813V147Z','M801 139L808 133L815 139Z','M784 180Q804 170 844 176V194H790Z',T(738,180,752,182,766,179,2),T(746,187,758,188,774,186,1.6),zacken([[728,124],[844,124]],[.1,1],9,4,2)])+'<path d="M804.5 141H811.5V146H804.5Z M803.6 156H812.4V163H803.2Z" fill="#efe0b6"/>'}));
    // Fenster mit Vorhang, darunter die Heizung
    grp(1010,p=>{p(fensterBild(N,tag));for(const [x,b]of[[24,56],[252,56]]){const S=[];for(let i=0;i<5;i++){const a=x+6+i*b/5;S.push(T(a,74,a+ab(-3,3),260,a+ab(-4,4),446,7),zacken([[a+1,90],[a+2,250],[a,430]],[1,.1],b/6,6,3))}
      p(K(`M${x} 74H${x+b}C${x+b-4} 200 ${x+b+8} 330 ${x+b+2} 440H${x-6}C${x+2} 320 ${x-4} 190 ${x} 74Z`,'#5d4a5c',{w:2.6,innen:tusche(S),rand:[-2.4,0],rf:x<200?'#f2a93e':'#3f5a5c'}))}p(K(R(8,64,316,8),'#6b4a26',{rand:[0,3]}));
      if(HIER('heizung'))heizBild(p)});
    // Bett von der Seite, Kopfende links
    p(tusche('M548 488Q780 474 1016 488L1006 500H560Z'));
    p(K('M600 346H986V410H584Z','#6b7446',{w:2.4,innen:tusche([zacken([[600,347],[986,347]],[.1,1],10,5,2.6),T(700,352,840,356,980,352,1.6),schraff(720,360,250,40,.05,16,1.3,60)])}));
    p(K('M584 408H988L986 452Q960 460 934 451T880 453T824 451T768 454T712 451T656 454T602 452L584 450Z','#5a6338',{w:2.4,rand:[-2.4,2.4],innen:tusche([zacken([[586,452],[986,452]],[.1,-1],20,4.4,3.4),...[626,684,742,802,858,914,962].map(x=>T(x,412,x+4,430,x-2,452,3.6)),schraff(590,414,392,34,1.5,12,1.4,24)])}));
    p(K('M688 346L716 346L712 410V430Q700 434 684 430V410Z','#e6d8ae',{w:2.2,rand:[-2,0],innen:tusche([zacken([[686,412],[712,412]],[0,1],14,4,2.6),T(700,350,698,380,696,406,1.4)])}));
    p(K(R(584,452,402,16),'#6b431f',{w:2.2,rand:[0,2.4],innen:tusche(schraff(584,454,402,12,0,6,1.6,40))}),tusche(R(586,468,398,14)));
    p(K('M592 372Q584 350 598 338Q640 324 682 338Q694 350 686 370Q684 384 672 386Q636 394 604 386Q594 384 592 372Z','#efe2bc',{w:2.6,rand:[-3,2.4],innen:tusche([zacken([[596,382],[640,390],[682,382]],[.1,-1],12,4,3),T(600,344,612,352,616,366,2.4),T(607,342,622,348,630,358,1.8),T(682,346,670,350,662,362,2.4),T(676,342,664,344,654,350,1.8),T(596,362,604,366,608,376,2)])}));
    p(K('M562 306Q562 298 573 298T584 306V488H562Z','#7a4a22',{w:2.8,rand:[-2.6,2],innen:tusche(zacken([[562,306],[562,486]],[1,.06],9,3.8,3))}),K('M565 298Q565 288 573 288T581 298Z','#d9a23c',{licht:0,w:1.8,rand:[-1.6,1]}),K('M984 372Q984 364 994 364T1004 372V488H984Z','#7a4a22',{w:2.8,rand:[-2.6,2],innen:tusche(zacken([[984,372],[984,486]],[1,.06],9,3.8,3))}),K('M987 364Q987 355 994 355T1001 364Z','#d9a23c',{licht:0,w:1.6}));
    // Sessel am Fenster
    sesselBild(p,'#7c5a2c');
    // Läufer vor dem Bett
    p(K('M640 508H930L956 552H614Z','#7a3020',{w:2.4,innen:'<path d="M654 514H917L934 546H637Z" fill="none" stroke="#c98a3a" stroke-width="3"/>'+tusche([zacken([[640,508],[930,508]],[0,1],7,4,2.4),schraff(620,512,330,38,0,7,1.6,24)])}))})}

/* ---------- Teile und Haltungen ---------- */
const hemdForm=(x,y,s=1,b=1)=>{const X=a=>n1(x+a*s*b),Y=a=>n1(y+a*s);return `M${X(-6)} ${Y(9)}L${X(-22)} ${Y(16)}L${X(-29)} ${Y(56)}L${X(-19)} ${Y(58)}L${X(-17)} ${Y(38)}L${X(-18)} ${Y(82)}Q${X(0)} ${Y(87)} ${X(18)} ${Y(82)}L${X(17)} ${Y(38)}L${X(19)} ${Y(58)}L${X(29)} ${Y(56)}L${X(22)} ${Y(16)}L${X(6)} ${Y(9)}L${X(0)} ${Y(15)}Z`};
const HEMDFARBE='#e0bf84',HUTFORM='M-33 7Q-22 13 0 12T33 5Q29 0 19 0Q21 -17 12 -22Q4 -19 -3 -23Q-17 -23 -19 0Q-30 1 -33 7Z';
Object.assign(TEILE,{
  hemd:{box:[-54,-16,108,152],d:()=>{sd=9;return '<g transform="scale(1.5)">'+K('M0 8V2Q0 -5 5 -4','none',{licht:0,w:1.8})+K('M0 7L-22 17H22Z','#7a4a22',{licht:0,w:1.6})+K(hemdForm(0,0),HEMDFARBE,{licht:0,w:2.2,rand:[-2,1.8],rf:'#ffe7b0',innen:tusche([zacken([[-22,16],[-18,48],[-18,84]],[1,.1],9,3.4,2.6),T(0,15,1,48,0,84,1.8),T(-6,9,-2,18,0,15,2),T(6,9,3,18,0,15,2),T(8,40,10,58,7,78,2),zacken([[-17,83],[17,83]],[.1,-1],7,3.4,2.4)])+[26,40,54,68].map(y=>`<circle cx="3" cy="${y}" r="1.3" fill="${I}"/>`).join('')})+'</g>'}},
  hut:{box:[-48,-35,96,58],d:()=>{sd=12;return '<g transform="scale(1.26)">'+K(HUTFORM,'#4b4a40',{licht:0,w:2.2,rand:[-2,1.6],innen:tusche([zacken([[-19,-20],[-20,0]],[1,.1],12,3,2.4),'M-20 -6Q0 -1 20 -6V1Q0 5 -20 1Z',zacken([[-32,11],[30,9]],[.1,-1],4,4,2)])})+'</g>'}}});
/* Liegende Haltungen: Hüfte dreht mit dem Oberkörper, die Beine werden über Winkel gelegt (0 = nach rechts, 90 = nach unten) */
const lage=(lehn,dy,flach,l,r,x)=>{const g=Math.PI/180,P=[0,-255+dy],hue=a=>{const c=Math.cos(lehn*g),s=Math.sin(lehn*g),u=a*(1-.24*flach);return [P[0]+u*c+7*s,P[1]+u*s-7*c]},bein=(a,[o,u])=>{const A=hue(a),M=[A[0]+117*Math.cos(o*g),A[1]+117*Math.sin(o*g)];return [A,M,[M[0]+117*Math.cos(u*g),M[1]+117*Math.sin(u*g)]]};return h({lehn,dy,flach,ll:bein(-18,l),rl:bein(23,r),...x},SITZ)};
Object.assign(HALTUNG,{
  kippt:lage(-36,100,.4,[-14,58],[-20,52],{lf:-28,rf:-34,le:[-70,-222],la:[-62,-144],re:[64,-214],ra:[40,-140],k:[2,2,8]}),
  liegt:lage(-83,82,1,[2,3],[3,8],{lf:-80,rf:-68,le:[-62,-236],la:[2,-188],re:[66,-234],ra:[6,-204],k:[1,1,8]}),
  hemdHalt:h({...TASCHE,...greifArm([104,-384],0),k:[2,2,2]}),hemdBrust:h({...TASCHE,re:[84,-330],ra:[34,-374],k:[2,3,9]})});
HALTUNG.zettelNah=h({...TASCHE,k:[3,3,9],re:[72,-304],ra:[74,-360]});
HALTUNG.wachLiegt=h({k:[1,0,2]},HALTUNG.liegt);
HALTUNG.hutAuf={...HALTUNG.liegt,...greifArm([44,-404+82],82)};
Object.assign(NAMEN,{nickern:'Ein Nickerchen',hemden:'Welches Hemd?',bettmachen:'Er macht das Bett',wachliegen:'Er liegt wach',mantel:'Der alte Mantel',schlaf:'Er geht ins Schlafzimmer'});
Object.assign(ORT,{nickern:'schlaf',hemden:'schlaf',bettmachen:'schlaf',wachliegen:'schlaf',mantel:'schlaf'});
const HEMDX=[424,404,384,364,344];

Object.assign(Film.prototype,{
  schlafBauen(){this.gB=el('g',{});this.svg.insertBefore(this.gB,this.gF);this.gB.innerHTML='<g data-l></g><g data-k></g><g data-f></g><g data-u></g><g data-h></g>';const q=k=>this.gB.querySelector(`[data-${k}]`);this.bL=q('l');this.bK=q('k');this.bU=q('u');this.bH=q('h');
    // Falten in der Decke, vier Felder von links nach rechts
    sd=29;this.falten=[1,1,1,1];this.faltB=[0,1,2,3].map(i=>{const x=722+i*66,L=[];for(let k=0;k<7;k++){const a=x+ab(0,46),b=352+k*8+ab(-2,2);L.push(T(a,b,a+ab(8,16),b+ab(-9,9),a+ab(16,34),b+ab(-6,6),ab(1.8,3.6)))}const g=el('g',{},q('f'));const W=[[4,400,20,372,54,366],[2,362,30,372,58,394],[10,398,40,392,60,356],[4,372,26,356,50,384]][i],V=[W[0]+10,W[1]+4,W[2]+8,W[3]+16,W[4]+8,W[5]+2];g.innerHTML=`<path d="M${x+W[0]} ${W[1]}Q${x+W[2]} ${W[3]} ${x+W[4]} ${W[5]}L${x+V[4]} ${V[5]+4}Q${x+V[2]} ${V[3]} ${x+V[0]} ${V[1]}Z" fill="#8b955c"/>`+tusche([...L,T(x+W[0],W[1],x+W[2],W[3],x+W[4],W[5],4.4),T(x+30-i*5,412,x+22+i*4,430,x+34-i*6,450,4.6),...(i%2?[]:[T(x+50,410,x+58,428,x+46,446,3.6)])]);return g});
    this.bH.setAttribute('transform',`translate(${HUTORT}) scale(.737)`);bild('hut',this.bH);
    this.schrank=0;this.weg=-1;this.bL.innerHTML='<clipPath id="wd"><path d="M0 0H1600V426H0Z"/></clipPath><g clip-path="url(#wd)"><path data-p fill="#ffe9ae"/></g>';this.bP=this.bL.querySelector('[data-p]');this.bL.style.display='none';this.schrankZeichnen()},
  schrankZeichnen(){const q=this.schrank,k=q.toFixed(3)+this.weg;if(k===this.sk2)return;this.sk2=k;if(q<=0){this.bK.innerHTML='';return}const {x,b,o,u}=SK,H=`stroke="${I}" stroke-linejoin="round"`,c=Math.cos(q*1.8),s=.12*Math.sin(q*1.8),Y=y=>r1(290+(y-290)*(1+s)),w=b/2*c;
    const blatt2=(X,v)=>{const F=X+v*w,i=a=>r1(X+v*w*a),y=(a,t)=>r1(290+(a-290)*(1+s*t));return `<path d="M${X} ${o}L${r1(F)} ${Y(o)}V${Y(u)}L${X} ${u}Z" fill="${c>0?'#7f4c24':'#54300f'}" ${H} stroke-width="4.5"/>`+(c>.12?`<path d="M${i(.16)} ${y(138,.16)}L${i(.84)} ${y(138,.84)}V${y(268,.84)}L${i(.16)} ${y(268,.16)}ZM${i(.16)} ${y(286,.16)}L${i(.84)} ${y(286,.84)}V${y(434,.84)}L${i(.16)} ${y(434,.16)}Z" fill="#8d5a2c" ${H} stroke-width="1.8"/>`:'')};
    let d=`<path d="${R(x,o,b,u-o)}" fill="#1c110a" ${H} stroke-width="4"/><path d="${R(x+3,o+3,12,u-o-6)}" fill="#3a2410"/><path d="${R(x+4,140,b-8,4)}" fill="#c98a3a" ${H} stroke-width="1.4"/>`;
    // alter Mantel links, daneben fünf gleiche Hemden
    d+=`<path d="M300 141V150" ${H} stroke-width="2"/><path d="M296 150Q282 156 278 176L274 330L282 334L281 384Q302 392 324 384L322 330L328 326L324 176Q320 156 306 150L301 164Z" fill="#6a5433" ${H} stroke-width="2.4"/>`+tusche([T(301,162,300,260,302,386,3),T(282,180,287,260,283,330,3.4),T(306,152,316,190,302,214,3.4),T(296,152,288,190,300,214,3.4),T(306,300,314,302,322,299,2.6),zacken([[279,176],[277,328]],[1,.1],10,4,3)]);
    HEMDX.forEach((X,i)=>{if(i===this.weg)return;d+=`<path d="M${X} 150V143Q${X} 136 ${X+3} 138" fill="none" stroke="#c9a45c" stroke-width="1.6"/><path d="${hemdForm(X,146,1.12,.5)}" fill="${HEMDFARBE}" ${H} stroke-width="2"/>`+tusche([T(X-9,166,X-6,200,X-8,238,3.4),T(X+2,164,X+3,200,X+1,238,1.6),T(X+7,186,X+5,210,X+7,236,2)])});
    d+=`<path d="${R(x+3,396,b-6,7)}" fill="#7a4a22" ${H} stroke-width="1.8"/><path d="M344 444Q344 430 352 430H358Q362 438 376 440Q382 442 381 446H344ZM388 445Q388 431 396 431H402Q406 439 420 441Q426 443 425 446H388Z" fill="#3a2416" ${H} stroke-width="1.8"/><path d="M286 446V416H330V446Z" fill="#8a5a2c" ${H} stroke-width="2"/><path d="M286 424H330" ${H} stroke-width="1.6"/>`;
    this.bK.innerHTML=d+blatt2(x,1)+blatt2(x+b,-1)},
  schlafSchritt(){if(this.r!='schlaf')return;this.schrankZeichnen();this.falten.forEach((v,i)=>setz(this.faltB[i],'opacity',v.toFixed(2)));
    const d=new Date(),m=d.getHours()*60+d.getMinutes();if(m!==this.min2){this.min2=m;const Z=(w,l,b)=>`<path d="${T(543,342,543+Math.sin(w)*l/2,342-Math.cos(w)*l/2,543+Math.sin(w)*l,342-Math.cos(w)*l,b,1)}" fill="${I}"/>`;this.bU.innerHTML=Z(m/720*Math.PI*2,5,3)+Z(m/60*Math.PI*2,7.4,2.2)}},
  async schlaf(){await this.nach('schlaf');if(this.melde)this.melde(NAMEN.pause,'pause');await this.pause()},
  async hinlegen(){const f=this.f;await this.geh(BETTX,508);f.dir=1;await this.haltung('hoch',.65);await this.haltung('sitz',.5);await this.warte(.7);await this.haltung('kippt',1);const v=[...this.falten];this.neben(this.tween(1,q=>{this.falten=v.map(a=>Math.max(a,q))}));await this.haltung('liegt',1.1)},
  async aufsetzen(){await this.haltung('kippt',1);await this.haltung('sitz',.9)},
  async atmen(n,o={}){const f=this.f,p=f.p;for(let i=0;i<n;i++)await this.tween(3.6,q=>{const a=Math.sin(q*Math.PI)**2;f.p={...p,la:[p.la[0]+a*3,p.la[1]],ra:[p.ra[0]+a*3.6,p.ra[1]],le:[p.le[0]+a*1.4,p.le[1]],re:[p.re[0]+a*1.6,p.re[1]]}},gleich);f.p=p},
  schrankAuf(v,d=.9){const a=this.schrank;return this.tween(d,q=>{this.schrank=mix(a,v,q)})},

  async nickern(){const f=this.f; // SC1
    await this.geh(668,508);f.dir=-1;this.gesicht('ernst');f.hr='griff';await this.greif(HUTORT[0]+22,HUTORT[1]+4,.8);await this.warte(.2);this.bH.style.display='none';f.halte('hut');await this.haltung('tasse',.7);await this.warte(.5);
    await this.geh(BETTX,508,{tasse:1});f.dir=1;await this.haltung('hochHalt',.6);await this.haltung('sHalt',.45);await this.warte(.6);await this.haltung('kippt',1);const v=[...this.falten];this.neben(this.tween(1,q=>{this.falten=v.map(a=>Math.max(a,q))}));await this.haltung('liegt',1.1);this.nah(this.handy?1.05:1.3);
    this.gesicht('halb');await this.warte(.6);await this.haltung('hutAuf',1);f.halte('');f.hutAuf=true;this.gesicht('zu');await this.warte(.3);f.hr='locker';await this.haltung('liegt',1);await this.atmen(5);
    f.hr='griff';await this.haltung('hutAuf',.9);f.hutAuf=false;f.halte('hut');this.gesicht('halb');await this.haltung('liegt',.9);await this.warte(1);this.gesicht('ernst');this.nah(1);await this.haltung('kippt',1);await this.haltung('sHalt',.9);await this.warte(.8);await this.haltung('hochHalt',.5);await this.haltung('tasse',.7);
    await this.geh(668,508,{tasse:1});f.dir=-1;await this.greif(HUTORT[0]+22,HUTORT[1]+4,.8);f.halte('');this.bH.style.display='';f.hr='locker';await this.haltung('steh',.7)},

  async hemden(){const f=this.f; // SC2
    await this.schrankOeffnen();this.gesicht('ernst');await this.haltung('kinn',.8);this.nah(1.2);await this.warte(1.6);
    const nimm=async i=>{this.gesicht('ernst');f.hr='griff';await this.greif(HEMDX[i],150,.8);await this.warte(.2);this.weg=i;f.halte('hemd');await this.haltung('hemdHalt',.8)},haeng=async i=>{await this.greif(HEMDX[i],150,.8);this.weg=-1;f.halte('');await this.warte(.2)};
    await nimm(3);await this.warte(1.8);await this.haltung('hemdBrust',.7);this.gesicht('runter');await this.warte(1.4);await haeng(3);
    await nimm(1);this.gesicht('halb');await this.warte(2);await haeng(1);f.hr='locker';await this.haltung('kinn',.8);this.gesicht('halb');await this.warte(1.8);
    await nimm(3);await this.warte(1.1);await this.haltung('hemdBrust',.7);this.gesicht('runter');await this.warte(1.2);await haeng(3);f.hr='locker';await this.haltung('schraenk',.8);this.gesicht('halb');await this.warte(1.8);this.gesicht('laechelt');await this.warte(1.2);this.gesicht('ernst');
    await this.schrankSchliessen()},
  async schrankOeffnen(){const f=this.f;await this.geh(500,508);f.dir=-1;f.hr='griff';await this.greif(376,284,.8);await this.schrankAuf(1);f.hr='locker'},
  async schrankSchliessen(){const f=this.f;f.hr='griff';await this.greif(420,284,.7);this.neben(this.schrankAuf(0));await this.greif(372,284,.8);f.hr='locker';this.nah(1);await this.haltung('steh',.7)},

  async bettmachen(){const f=this.f; // SC3
    await this.geh(664,508);f.dir=1;this.gesicht('runter');await this.haltung('beide',.7);await this.warte(1);this.nah(1.15);
    for(let i=0;i<4;i++){const x=664+i*66,v=this.falten[i];await this.geh(x,508);f.dir=1;for(let k=0;k<2;k++){await this.greif(x+70,372,.7);await this.tween(.9,q=>{f.p=this.greifPose(x+70+q*44,372+q*6);this.falten[i]=v*(1-(k+q)/2)})}this.falten[i]=0}
    await this.haltung('steh',.8);this.gesicht('ernst');await this.warte(.6);await this.geh(742,508);f.dir=-1;this.gesicht('runter');for(let k=0;k<2;k++){await this.greif(664,340,.5);await this.greif(664,354,.35)}
    await this.haltung('steh',.7);await this.geh(800,560);f.dir=-1;await this.haltung('schraenk',.8);await this.warte(2);this.gesicht('laechelt');await this.warte(1.3);this.gesicht('ernst');this.nah(1);await this.haltung('steh',.7)},

  async wachliegen(){const f=this.f; // SC4
    await this.hinlegen();this.nah(this.handy?1.05:1.12);this.gesicht('ernst');await this.haltung('wachLiegt',.7);
    for(let i=0;i<3;i++){this.gesicht(i==1?'halb':'ernst');if(this.z.nacht){this.bL.style.display='';await this.tween(4.4,q=>{const x=mix(1240,-160,q),n=(a,b)=>`M${r1(x+a)} 40L${r1(x+a+70)} 40L${r1(x+b+96)} 300L${r1(x+b)} 300Z`;this.bP.setAttribute('d',n(0,-40)+n(92,76));this.bP.setAttribute('opacity',(.26*Math.sin(q*Math.PI)).toFixed(3))},gleich);this.bL.style.display='none'}else await this.atmen(1);if(i==0){this.gesicht('hoch');await this.warte(1.2)}await this.atmen(1)}
    this.gesicht('zu');await this.atmen(1);this.gesicht('ernst');await this.warte(.8);this.nah(1);await this.aufsetzen();this.gesicht('zu');await this.warte(1.2);this.gesicht('runter');await this.warte(1.4);this.gesicht('ernst');await this.aufrecht()},

  async mantel(){const f=this.f; // SC5
    await this.schrankOeffnen();await this.haltung('tasche',.7);await this.warte(1.2);await this.geh(412,508);f.dir=-1;this.nah(1.25);f.hr='griff';await this.greif(316,214,.8);await this.warte(.8);this.gesicht('runter');await this.greif(314,300,.9);await this.warte(.9);f.halte('zettel');await this.haltung('zettelNah',.9);await this.warte(2.2);this.gesicht('ernst');await this.warte(1);
    await this.haltung('brusttasche',.7);f.halte('');f.hr='locker';await this.haltung('steh',.5);await this.geh(500,508);f.dir=-1;await this.schrankSchliessen();
    await this.setzen(1430);f.hr='griff';await this.haltung('sBrust',.8);f.halte('zettel');await this.haltung('sNah',.8);this.nah(1.35);this.gesicht('runter');await this.warte(3);this.gesicht('halb');await this.warte(1.6);this.gesicht('ernst');await this.haltung('sBrust',.8);f.halte('');f.hr='locker';await this.haltung('sKinn',.9);await this.warte(2);this.nah(1);await this.haltung('sitz',.7);await this.aufrecht()}
});
/* Aus dem Liegen erst aufsetzen, dann aufstehen */
const aufrechtVor=Film.prototype.aufrecht;
Film.prototype.aufrecht=async function(){if(this.f.p.lehn<-50)await this.haltung('kippt',.7);if(this.f.p.lehn<-15)await this.haltung('sitz',.55);return aufrechtVor.call(this)};
const ruheVor2=Film.prototype.ruhe;
Film.prototype.ruhe=function(){ruheVor2.call(this);if(!this.gB)return;this.f.hutAuf=false;if(this.bH.style.display=='none'){this.bH.style.display='';this.neben(this.tween(.35,q=>this.bH.setAttribute('opacity',q)))}this.bL.style.display='none';this.weg=-1;if(this.schrank>0)this.neben(this.schrankAuf(0,.6))};

function heizBild(p){
      p(tusche(R(94,362,146,88)));for(let i=0;i<9;i++)p(K(`M${98+i*15} 440V364Q${98+i*15} 356 ${104.5+i*15} 356T${111+i*15} 364V440Q${111+i*15} 446 ${104.5+i*15} 446T${98+i*15} 440Z`,'#b9b494',{w:1.8,rand:[-2.2,1.2]}))}

function sesselBild(p,S){
p(tusche('M1330 474Q1430 452 1532 474L1548 484H1322Z'));
    p(K('M1358 300Q1360 268 1392 264Q1430 258 1468 264Q1500 268 1502 300V442H1358Z',S,{w:3,rand:[-2.4,3],innen:tusche(['M1350 256H1396Q1376 300 1384 442H1350Z',zacken([[1392,268],[1378,320],[1384,420]],[1,.1],30,4,3.6),...[[1408,300],[1452,300],[1430,330],[1408,360],[1452,360]].flatMap(([a,b])=>[T(a-9,b-7,a,b,a+9,b-6,2),T(a-7,b+8,a,b,a+8,b+7,2)])])}),K('M1376 394Q1376 380 1392 380Q1430 374 1468 380Q1484 380 1484 394V430H1376Z',S,{w:2.4,rand:[-2,3.2],innen:tusche([zacken([[1378,428],[1482,428]],[.2,-1],15,4,3.2),T(1400,390,1428,397,1462,389,2)])}),K('M1356 430H1504V460Q1430 468 1356 460Z',S,{w:2.6,innen:tusche([zacken([[1358,464],[1502,462]],[.2,-1],20,5,3.4),R(1350,428,50,40)])}));
    for(const x of[1340,1476])p(K(`M${x} 350Q${x} 328 ${x+22} 328T${x+44} 350V464H${x}Z`,S,{w:3,rand:[-2.6,3],innen:tusche([zacken([[x,346],[x,464]],[1,.1],x<1400?30:20,3.4,3.6),zacken([[x,462],[x+44,462]],[.1,-1],18,4,3.2)])}));for(const x of[1346,1504])p(K(R(x,464,10,12),'#3a2410',{w:1.6}));}
