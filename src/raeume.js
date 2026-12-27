/* Flur und Küche im Noir-Stil, dazu die Türen aller Räume. Wohnzimmer steht in zeichnung.js. */
const RAEUME={
  wohn:{b:1720,name:'Wohnzimmer',lampe:[640,195],fenster:[165,200],scheibe:0,tueren:[{nach:'flur',x:1545,b:150}]},
  flur:{b:1230,name:'Flur',lampe:[424,130],fenster:[585,230],scheibe:null,tueren:[{nach:'kueche',x:70,b:150,l:1},{nach:'haus',x:500,b:170,vor:1},{nach:'wohn',x:1010,b:150}]},
  kueche:{b:1330,name:'Küche',lampe:[660,130],fenster:[165,200],scheibe:0,tueren:[{nach:'flur',x:1130,b:150}]}};
const TOP=130,TH=316; // Türöffnung von y=130 bis 446
/* Jeder Raum hat eine Tür, sie führt dorthin, wo er gerade hinwill. Der Flur ist nur noch der kleine Eingang mit der Haustür. */
const tuer=(r,n)=>{const T=RAEUME[r].tueren;return T.find(t=>t.nach==n)||T.find(t=>t.nach==(r=='flur'?'wohn':'flur'))};
const MALER={wohn:z=>wohnzimmer(z),flur:z=>flur(z),kueche:z=>kueche(z)};

/* Grundgerüst: Wand, Decke, Boden, Rand */
function blatt(r,z,saat,wand,boden,fn){sd=saat;nr=0;const B=RAEUME[r].b,art=lichtArt(z),F=farben(r)[art],tag=art=='tag',[QX,QY]=F.q;let L='';const p=(...a)=>L+=a.join(''),off=new Set([0]),grp=(dx,g)=>{off.add(dx);let c='';g((...a)=>c+=a.join(''));L+=`<g transform="translate(${dx} 0)">${c.replace(/url\(#(warm|kalt)\)/g,`url(#$1_${dx})`)}</g>`};
  const D=(x,y)=>Math.min(1,Math.hypot(x-QX,(y-QY)*1.15)/((art=='lampe'?760:900)*(RAEUME[r].weit||1)))*F.tu;
  p(`<rect width="${B}" height="620" fill="${I}"/>`);const w=wand(B,D);
  p(w[0],`<rect width="${B}" height="450" fill="url(#warm)"/><rect width="${B}" height="450" fill="url(#kalt)"/>`,z.steh?`<ellipse cx="${QX}" cy="${QY}" rx="${tag?200:330}" ry="${tag?150:250}" fill="url(#hof)" opacity="${tag?.6:1}"/>`:'',tusche(w[1]));
  p(`<g transform="translate(0 ${tag?-22:0})">`,tusche([`M0 -30H${B}V46L${B*.8} 28L${B*.6} 12L${B*.4} 8L${B*.2} 22L0 50Z`,zacken([[0,48],[B*.2,20],[B*.4,6],[B*.6,10],[B*.8,26],[B,44]],[.12,1],tag?22:36,4.5,5)]),'</g>');
  // Boden: Fliesen in Fluchtperspektive
  const S=y=>.72+(y-440)/180*.83,Y=d=>440+180*(1/d-.72)/.83;let bo='',bi='';const ds=[1.389];while(ds[ds.length-1]>.645)ds.push(ds[ds.length-1]-.135);
  for(let i=0;i<ds.length-1;i++){const a=Y(ds[i]),b=Math.min(622,Y(ds[i+1])),n=Math.ceil(B/2/(boden.b*.72))+1;for(let k=-n;k<n;k++){const X=(q,y)=>B/2+q*boden.b*S(y),x1=X(k,a),x2=X(k+1,a),x3=X(k+1,b),x4=X(k,b);if(x3<-20&&x2<-20||x1>B+20&&x4>B+20)continue;const dkl=(k+i)&1;
      bo+=`<path d="M${n1(x1)} ${n1(a)}L${n1(x2)} ${n1(a)}L${n1(x3)} ${n1(b)}L${n1(x4)} ${n1(b)}Z" fill="${boden.f[dkl]}"/>`;bi+=T(x1,a,(x1+x4)/2,(a+b)/2,x4,b,2.4)+T(x1,a,(x1+x2)/2,a+.6,x2,a,2);
      const c=Math.round(D((x1+x3)/2,440)*(dkl?3:6)+rnd());for(let j=0;j<c;j++){const px=ab(x1,x2),py=ab(a+2,b-2);bi+=T(px,py,px+10,py+.5,px+ab(14,34),py+ab(-1,1),ab(1.2,2.8))}}}
  p(`<clipPath id="bod"><rect y="440" width="${B}" height="180"/></clipPath><g clip-path="url(#bod)">${bo}<rect y="440" width="${B}" height="180" fill="url(#warm)"/><rect y="440" width="${B}" height="180" fill="url(#kalt)"/>${z.steh?`<ellipse cx="${QX}" cy="524" rx="330" ry="78" fill="url(#hof)" opacity="${tag?.4:.9}"/>`:''}${tusche(bi)}</g>`);
  p(K(R(-5,426,B+10,16),'#5f3d20',{innen:tusche(schraff(0,430,tag?200:B*.4,12,0,5,2,34)),rand:[0,3]}));
  for(const t of RAEUME[r].tueren)p(rahmen(t));
  fn(p,{tag,N:z.nacht,z,B,QX,QY,D,grp});ANBAU(r,{p,grp,tag,N:z.nacht});
  const k=tag?10:22;p(tusche([`M-10 0H12L5 300L10 620H-10Z`,zacken([[10,0],[5,300],[10,620]],[1,.05],k,6,5),`M${B+10} 0H${B-8}V620H${B+10}Z`,zacken([[B-6,0],[B-6,620]],[-1,.05],k,6,5),zacken([[0,623],[B,623]],[.1,-1],tag?9:15,5,5)]));
  return abschluss(L,off,F,z,B,tag)}
const rahmen=t=>tusche(R(t.x-20,TOP-14,t.b+36,TH+16))+K(`M${t.x-14} ${TOP-14}H${t.x+t.b+14}V446H${t.x+t.b}V${TOP}H${t.x}V446H${t.x-14}Z`,'#7a4a22',{w:2.6,rand:[-2.4,2.4],innen:tusche([zacken([[t.x-14,TOP],[t.x-14,446]],[1,.1],7,6,2.4),zacken([[t.x+t.b,TOP],[t.x+t.b,446]],[1,.1],7,6,2.4),schraff(t.x-10,TOP-12,t.b+20,10,0,6,1.4,40)])})+`<path d="${R(t.x,TOP,t.b,TH)}" fill="${I}"/>`;
function pendel(z,[x,y]){return K(R(x-1.5,-10,3,y-36),'#3a2a18',{licht:0,w:1})+(z.steh?`<ellipse cx="${x}" cy="${y+6}" rx="120" ry="90" fill="url(#hof)"/>`:'')+K(`M${x-9} ${y-46}H${x+9}L${x+14} ${y-34}Q${x+54} ${y-22} ${x+60} ${y+10}Q${x} ${y+22} ${x-60} ${y+10}Q${x-54} ${y-22} ${x-14} ${y-34}Z`,'url(#schirm)',{licht:0,w:2.6,innen:tusche([zacken([[x-14,y-34],[x-60,y+10]],[1,.2],18,4,2.6),zacken([[x+14,y-34],[x+60,y+10]],[-1,.2],12,5,2)],z.steh?'#a3550f':'#2a2014')})+(z.steh?`<ellipse cx="${x}" cy="${y+13}" rx="50" ry="6" fill="#fffbe0"/>`:'')}

/* ---------- Flur ---------- */
function flur(z){return blatt('flur',z,71,(B,D)=>{let h='',t='';
    h+=`<rect width="${B}" height="300" fill="#8c7a3c"/><rect y="296" width="${B}" height="150" fill="#6b3d1b"/>`;
    for(let y=6;y<292;y+=15)for(let x=4;x<B;x+=24){const e=D(x,y)+ab(-.12,.12),n=Math.max(0,Math.round((e-.16)*7));for(let k=0;k<n;k++){const a=x+ab(-8,20),b=y+ab(-6,10);t+=T(a,b,a+9,b+4,a+ab(12,24),b+ab(5,11),ab(.9,1.4)+e*2)}if(rnd()<.05)t+=T(x,y,x+5,y+2,x+ab(6,12),y+ab(-2,4),1.2)}
    for(let x=-10;x<B;x+=62){h+=`<path d="${R(x+12,318,40,98)}" fill="#7d4a22"/>`;const e=D(x+30,366);t+=T(x,304,x+.6,370,x,440,2.6)+T(x+12,318,x+12.5,368,x+12,416,2+e*3)+T(x+12,318,x+32,318.6,x+52,318,2+e*2)+T(x+52,318,x+52.4,370,x+52,416,1.4)+T(x+12,416,x+30,416.6,x+52,416,1.4);t+=zacken([[x+13,320],[x+13,414]],[1,.1],5+e*30,5,2.2);t+=schraff(x+2,304,58,130,1.57,14-e*7,1.3,32)}
    return [h,t]},{b:66,f:['#c9b486','#2a2520']},(p,{z,N})=>{
    for(const [a,b]of[[-5,61],[234,252],[684,312],[1174,82]])p(K(R(a,288,b,12),'#7a4a22',{rand:[0,3],innen:tusche(schraff(a,290,b,9,0,7,1.6,40))}));
    // Garderobe mit Mantel und Hut
    p(tusche(R(262,176,176,20)),K(R(268,170,170,18),'#7a4a22',{w:2.4,rand:[-2,2.4],innen:tusche(schraff(268,172,170,14,0,8,1.4,30))}));
    for(const x of[290,340,392,424])p(K(`M${x} 182V198Q${x} 206 ${x+8} 202`,'none',{licht:0,w:2}));
    garderobeMantel();garderobeHut();
    // Bank
    p(tusche('M262 462Q350 452 440 464V472H262Z'),K(R(264,396,172,13),'#8a5a2c',{w:2.4,rand:[0,3],innen:tusche(schraff(264,398,172,10,0,6,1.6,30))}));for(const x of[274,416])p(K(R(x,409,10,52),'#6b431f',{rand:[-2,0]}));
    p(K('M318 460Q318 446 326 446H334Q338 452 352 454Q358 456 357 461Z M352 463Q352 449 360 449H368Q372 455 386 457Q392 459 391 464Z','#3a2416',{w:1.8,rand:[-1.6,1.4]}));
    // Fußmatte
    p(K('M494 462H676L692 484H478Z','#5a4a30',{w:2.4,innen:tusche([zacken([[494,462],[676,462]],[0,1],8,4,2.4),schraff(486,464,200,18,0,5,1.6,16)])}));
    // Schirmständer
    p(K('M698 396H734L729 458H703Z','#3f5a5c',{w:2.4,rand:[-2.4,2],innen:tusche(zacken([[698,396],[703,458]],[1,0],20,3.4,3))}),K('M712 398L706 306Q706 292 716 294','none',{licht:0,w:2.4}),K('M708 398L704 326L712 320L722 398Z','#2c2a2c',{w:1.8,rand:[-1.6,0]}));
    // Spiegel und Konsole
    p(tusche('M756 212C756 104 872 104 872 212S756 320 756 212Z'),K('M762 206C762 100 878 100 878 206S762 312 762 206Z','#9a6a2c',{w:2.8,rand:[-3,2.4]}),K('M772 206C772 114 868 114 868 206S772 298 772 206Z',N?'#22343a':'#6f8a8a',{w:1.8,innen:tusche([T(784,230,804,190,826,140,3),T(794,244,814,204,838,152,2)],'#cfe0dc',.35)}));
    p(tusche('M748 464Q826 454 908 466V474H748Z'),K(R(744,326,164,13),'#8a5a2c',{w:2.6,rand:[0,3],innen:tusche(schraff(744,328,164,10,0,6,1.6,30))}),K(R(754,339,144,26),'#6b431f',{rand:[-2,0],innen:tusche([zacken([[754,341],[898,341]],[0,1],10,4,3)])}));for(const x of[756,888])p(K(`M${x} 365H${x+10}L${x+7} 462H${x+3}Z`,'#6b431f',{rand:[-2,0]}));p(K('M822 350a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z','#d9a23c',{licht:0,w:1.4}));
    // Telefon
    p(K('M842 326L848 306H884L892 326Z','#2a2a2c',{w:2.2,rand:[-2,1.6],innen:'<circle cx="867" cy="315" r="7" fill="#cbb98a"/><circle cx="867" cy="315" r="2.6" fill="#07090c"/>'}),K('M838 304Q838 292 850 296Q867 300 882 296Q896 292 896 304Q890 310 882 304Q867 300 852 304Q844 310 838 304Z','#2a2a2c',{w:2.2,rand:[-1.4,1.8]}));
    // Klingelkasten über der Haustür
    p(pendel(z,RAEUME.flur.lampe))})}

/* ---------- Küche ---------- */
function kueche(z){return blatt('kueche',z,37,(B,D)=>{let h='',t='';const q=()=>ab(-.8,.8);
    for(let r=0;r<18;r++)for(let c=-1;c<B/38;c++){const x=c*38+(r%2)*19,y=r*25,e=D(x+19,y+12)+ab(-.1,.1);h+=`<path d="M${n1(x+1+q())} ${n1(y+1+q())}H${n1(x+37+q())}V${n1(y+24+q())}H${n1(x+1+q())}Z" fill="${['#b9a872','#ad9c66','#c4b47e','#a59560'][Math.floor(rnd()*4)]}"/>`;t+=T(x+1,y+24,x+19,y+24.6+q(),x+38,y+24,1.3+e*2.4)+T(x+1,y+1,x+1.4,y+12,x+1,y+24,1.3+e*2);const n=Math.max(0,Math.round((e-.2)*11));for(let k=0;k<n;k++){const a=x+ab(2,20),b=y+ab(3,20);t+=T(a,b,a+7,b+q()*2,a+ab(10,22),b+q()*2,ab(1,1.5)+e*2)}if(e<.4&&rnd()<.3)t+=T(x+8,y+ab(6,10),x+14,y+6,x+22,y+ab(4,8),1)}
    return [h,t]},{b:62,f:['#a5602f','#5e3219']},(p,{z,N,tag})=>{
    p(fensterBild(N,tag));p(K('M44 74H284V112Q274 128 262 112Q250 128 238 112Q226 128 214 112Q202 128 190 112Q178 128 166 112Q154 128 142 112Q130 128 118 112Q106 128 94 112Q82 128 70 112Q58 128 44 112Z','#8a3a22',{w:2.4,rand:[-2,2],innen:tusche([zacken([[44,76],[284,76]],[.05,1],24,5,3),...[70,118,166,214,262].map(x=>T(x,78,x+2,96,x,114,3))])}));
    // Hängeregal mit Tassen
    p(tusche(R(296,208,116,16)),K(R(300,200,112,10),'#7a4a22',{w:2.4,rand:[-2,2.4]}));for(const [x,f,h]of[[308,'#4f6a6c',26],[334,'#a03a22',22],[360,'#c9a45c',34],[386,'#66703c',28]])p(K(`M${x} ${200-h}H${x+18}V200H${x}Z`,f,{w:1.8,rand:[-2,1.6],innen:tusche(zacken([[x,200-h],[x,200]],[1,0],10,3,2.4))}));
    // Haube
    p(K('M462 -10H518V96L566 150V172H420V150L462 96Z','#59605a',{w:2.8,rand:[-3,2.4],innen:tusche([zacken([[462,0],[462,96],[420,150]],[1,.1],24,4,3.4),T(462,96,490,97,518,96,2.4),T(420,150,490,151,566,150,2.6),schraff(470,10,46,84,1.57,12,1.4,30)])}));
    // Unterschränke
    p(tusche('M20 464Q380 452 762 466V474H20Z'));const F='#4f6048';
    for(const [x,b]of[[26,88],[114,130],[244,86],[330,88],[572,94],[666,92]]){p(K(R(x,342,b,112),F,{w:2.4,rand:[-2,0],innen:tusche([zacken([[x,342],[x,454]],[1,.1],b*.3,3.8,3.4),zacken([[x,345],[x+b,345]],[0,1],12,4,3),T(x+9,356,x+b/2,357,x+b-9,356,1.8),T(x+b-9,356,x+b-8.6,400,x+b-9,444,1.8),T(x+9,444,x+b/2,443,x+b-9,444,1.8),T(x+9,356,x+9.5,400,x+9,444,2.2)])}),K(R(x+b-22,366,4,18),'#d9a23c',{licht:0,w:1.2}))}
    p(K(R(18,328,402,14),'#a9753a',{w:2.6,rand:[0,3.4],innen:tusche(schraff(18,331,402,10,0,6,1.6,40))}),K(R(566,328,198,14),'#a9753a',{w:2.6,rand:[0,3.4],innen:tusche(schraff(566,331,198,10,0,6,1.6,40))}));
    // Spüle mit Hahn
    p(K('M120 328H236V336H120Z','#8fa09a',{w:1.8,rand:[0,2]}),K('M178 328V292Q178 278 194 278T208 292V300H201V293Q201 285 194 285T185 293V328Z','#b9b48e',{licht:0,w:2,rand:[-2,1]}));
    p(K('M40 328V300Q38 292 46 290V278H56V290Q64 292 62 300V328Z','#3f6b48',{w:1.8,rand:[-2.4,0]}),K('M70 328L73 304H93L96 328Z','#cbb98a',{w:1.8,rand:[-2,1.6]}));
    // Herd
    p(K(R(420,330,146,126),'#c8bd96',{w:3,rand:[-3,3],innen:tusche([zacken([[420,330],[420,456]],[1,.05],36,3.6,3.6),zacken([[420,454],[566,454]],[.1,-1],14,4,3)])}),K(R(436,372,114,64),'#17110c',{licht:0,w:2.4,innen:`<path d="M440 432L470 376H486L452 436Z" fill="#c98a3a" opacity=".35"/>`}),K(R(438,361,110,5),'#d9a23c',{licht:0,w:1.4}));
    for(const x of[442,466,520,544])p(K(`M${x-6} 347a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z`,'#3a2a20',{licht:0,w:1.4,rand:[-1.4,1.2]}));p(K(R(428,324,130,7),'#26282a',{w:1.8,rand:[0,1.6]}));
    p(K('M452 292H516V318Q516 324 508 324H460Q452 324 452 318Z','#6f3a22',{w:2.6,rand:[-3,2.4],rf:'#ffcf7a',innen:tusche(zacken([[452,292],[452,324]],[1,0],28,3.2,3.2))}),K('M444 298H452V306H444Z M516 298H524V306H516Z','#3a2416',{w:1.6}),'<ellipse cx="484" cy="292" rx="32" ry="5" fill="#2a1408" stroke="#07090c" stroke-width="2.6"/>');
    // Brett, Messer, Kanne
    p(K('M586 328L592 318H652L656 328Z','#c9954e',{w:1.8,rand:[0,2]}),K('M600 319Q606 308 616 312Q624 306 628 319Z','#a5341e',{w:1.6,rand:[-1.6,1]}),K('M690 328V304Q688 294 698 292H716Q726 294 724 304V328Z M724 300Q738 300 734 314T724 322','#4f6a6c',{w:2.2,rand:[-2.4,1.6],innen:tusche(zacken([[690,296],[690,328]],[1,0],13,3,2.8))}));
    // Kühlschrank (die Tür kommt beim Öffnen als eigene Ebene)
    p(tusche('M764 466Q850 456 926 468V476H764Z'),K('M776 190Q776 168 798 168H884Q906 168 906 190V456H776Z','#b3b48e',{w:3.2,rand:[-3.4,3],innen:tusche(['M770 160H784V460H770Z',zacken([[782,176],[782,456]],[1,.05],34,3.6,3.8),T(776,238,840,239.4,906,238,3),zacken([[776,452],[906,452]],[.1,-1],16,4,3)])}),K(R(790,252,7,46),'#d9d3ac',{licht:0,w:1.8}),K(R(790,206,7,20),'#d9d3ac',{licht:0,w:1.8}));
    // Tisch und Stuhl
    p(tusche('M930 466Q1010 456 1104 468V478H930Z'),K('M1052 300H1060V400H1052Z M1084 300H1092V400H1084Z M1052 304H1092V316H1052Z M1052 330H1092V340H1052Z','#6b431f',{w:2,rand:[-1.8,1.4]}),K('M1046 396H1098V404H1046Z M1050 404H1057V466H1050Z M1088 404H1095V466H1088Z','#6b431f',{w:2,rand:[-1.8,1.6]}));
    p(K(R(938,362,104,11),'#8a5a2c',{w:2.6,rand:[0,3],innen:tusche(schraff(938,364,104,8,0,6,1.6,30))}),K('M948 373H957L954 464H950Z M1023 373H1032L1030 464H1026Z','#6b431f',{w:2,rand:[-1.8,0]}),K('M972 362Q970 346 990 346T1008 362Z','#c9a45c',{w:2,rand:[-2,1.4]}),K('M980 350a8 8 0 1 1 10 -6a8 8 0 1 1 10 8Z','#a5341e',{w:1.6,rand:[-1.6,1.2]}));
    p(pendel(z,RAEUME.kueche.lampe))})}

/* ---------- Türblätter: q=0 zu, q=1 offen. Punkte werden perspektivisch gekippt. ---------- */
function blattForm(t,q){const w=Math.cos(q*1.36),s=Math.sin(q*1.36)*(t.vor?.15:-.1),hx=t.l?t.x:t.x+t.b,v=t.l?1:-1;
  return (u,y)=>[hx+v*(t.l?u:t.b-u)*w,290+(y-290)*(1+s*(t.l?u:t.b-u)/t.b)]}
const kippen=(d,P)=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,a,b)=>{const [x,y]=P(+a,+b);return x.toFixed(1)+' '+y.toFixed(1)});
const RR=(x,y,w,h)=>{let d=`M${x} ${y}`;for(const [a,b]of[[x+w,y],[x+w,y+h],[x,y+h]])d+=`L${a} ${b}`;return d+'Z'};
function blattTeile(t){sd=61;const b=t.b,U=TOP,g=t.l?b-18:18,A=[[I,RR(-1,U-1,b+2,TH+2)],[(t.vor||t.aussen)?'#6e2f1a':'#7f4c24',RR(1,U+1,b-2,TH-2)]],s=[];
  if((t.vor||t.aussen)){A.push([I,RR(32,U+24,b-64,120)],['GLAS',RR(35,U+27,b-70,114)]);s.push(RR(b/2-2,U+26,4,116),RR(34,U+82,b-68,4));for(const x of[24,b/2+6])s.push(T(x,300,x+.5,360,x,424,3),T(x,300,x+28,300.6,x+56,300,2.6),T(x+56,300,x+56.4,360,x+56,424,1.6),T(x,424,x+28,424.5,x+56,424,1.8),zacken([[x+1,302],[x+1,422]],[1,.1],16,4,2.8))}
  else for(const [y,h]of[[U+22,120],[U+168,124]]){s.push(T(22,y,22.6,y+h/2,22,y+h,3.4),T(22,y,b/2,y+.8,b-22,y,3),T(b-22,y,b-21.6,y+h/2,b-22,y+h,1.8),T(22,y+h,b/2,y+h+.6,b-22,y+h,2),zacken([[23,y+2],[23,y+h-2]],[1,.1],30,3.8,3))}
  s.push(zacken([[1,U+2],[1,U+TH-2]],[1,.08],14,4,2.8),zacken([[2,U+TH-2],[b-2,U+TH-2]],[.1,-1],12,4.4,3),schraff(6,U+4,b-14,TH-10,1.57,16,1.2,40));
  A.push([I,s.join('')],['#ffc65a',RR(b-3.6,U+2,2.2,TH-4)],[I,RR(g-8,286,16,30)],['#d9a23c',RR(g-5,289,10,24)],['#ffe39a',RR(t.l?g-20:g-2,297,22,5)]);return A}
/* Nachtstraße vor der Haustür und der Besuch */
function strasse(t,N){const c=t.x+t.b/2;sd=17;return `<path d="${R(t.x,TOP,t.b,TH)}" fill="${N?'#132831':'#9fc0c0'}"/>`+(N?`<circle cx="${c+48}" cy="188" r="58" fill="#ffcf60" opacity=".16"/><circle cx="${c+48}" cy="188" r="26" fill="#ffcf60" opacity=".3"/>`:'')+tusche([`M${t.x} 250L${t.x+22} 236V214L${t.x+44} 198L${t.x+66} 214V300H${t.x}Z`,`M${c+45} 446V190H${c+51}V446Z`,`M${c+36} 172H${c+60}L${c+55} 200H${c+41}Z`,zacken([[t.x,404],[t.x+t.b,400]],[.1,1],20,4,3)])+tusche([`M${c+41} 177H${c+55}L${c+52} 196H${c+44}Z`,`M${t.x+30} 240H${t.x+37}V250H${t.x+30}Z`],N?'#ffe39a':'#e9e2c4')+`<path d="M${t.x} 406H${t.x+t.b}V446H${t.x}Z" fill="${N?'#26414a':'#7f8f86'}"/>`+tusche([T(c+30,412,c+46,413,c+66,412,4),T(c+34,424,c+46,425,c+60,424,3)],N?'#ffcf60':'#e9e2c4',.7)+tusche(schraff(t.x,406,t.b,40,0,6,2,30))}
function besucher(t,N){const c=t.x+t.b/2-6;sd=23;return K(`M${c-40} 214Q${c-22} 206 ${c-22} 206Q${c-24} 178 ${c} 178T${c+23} 206Q${c+24} 206 ${c+42} 214Q${c+22} 222 ${c+16} 221L${c+14} 238Q${c+46} 246 ${c+50} 280L${c+52} 446H${c-52}L${c-50} 280Q${c-46} 246 ${c-14} 238L${c-16} 221Q${c-24} 222 ${c-40} 214Z`,N?'#1b2224':'#3a3c36',{licht:0,w:2.4,rand:[-3,2],rf:N?'#f2a93e':'#e9d9a8',innen:tusche([zacken([[c-50,250],[c-50,446]],[1,.1],50,4,4.4),T(c-10,240,c-2,300,c-2,440,4),T(c+12,240,c+3,280,c+1,300,4),schraff(c-20,300,60,140,1.5,10,2,34)])})+tusche([`M${c-14} 214Q${c} 222 ${c+14} 214V226Q${c} 240 ${c-14} 226Z`],'#8a4c22',.8)}
const BRIEF='M-17 -11L17 -11L17 11L-17 11Z';

/* Hängen an der Garderobe und werden im Ablauf darübergelegt; im Flurbild laufen nur die Zufallszahlen weiter */
const garderobeMantel=()=>[tusche('M284 206Q276 300 286 386L352 392V210Z'),K('M306 196Q326 190 344 198Q362 214 364 246Q370 320 362 384Q330 394 296 384Q292 300 296 236Q296 208 306 196Z','#6a5433',{w:2.8,rand:[-2.4,1.6],innen:tusche(['M290 190H312Q304 280 316 392H286Z',zacken([[310,206],[306,290],[314,386]],[1,.1],24,3.6,3.4),T(330,196,326,290,330,388,3.2),T(344,204,352,290,346,386,3),T(316,198,322,226,330,240,4),T(346,200,340,226,331,240,4),zacken([[300,386],[360,386]],[.1,-1],16,4,3),T(334,300,346,304,356,300,2.4)])})].join(''),garderobeHut=()=>[K('M390 214Q376 210 374 202Q398 192 446 204Q444 212 430 214Z M388 202Q388 176 402 174Q412 180 422 176Q434 180 432 204Q410 210 388 202Z','#4b4a40',{w:2.4,rand:[-2.4,1.4],innen:tusche([zacken([[388,180],[388,206]],[1,.1],16,3,2.8),R(386,196,48,7)])})].join('');
