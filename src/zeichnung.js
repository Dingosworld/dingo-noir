/* ---------- Werkzeuge ---------- */
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,ab=(a,b)=>a+rnd()*(b-a),n1=n=>n.toFixed(1);
const I='#07090c';let nr=0;
/* Tuschestrich, an beiden Enden (e=2) oder nur am Ziel (e=1) spitz */
function T(x1,y1,cx,cy,x2,y2,w=2,e=2){const L=[],R=[],N=9;for(let i=0;i<=N;i++){const t=i/N,u=1-t,x=u*u*x1+2*u*t*cx+t*t*x2,y=u*u*y1+2*u*t*cy+t*t*y2;let dx=2*u*(cx-x1)+2*t*(x2-cx),dy=2*u*(cy-y1)+2*t*(y2-cy);const l=Math.hypot(dx,dy)||1,b=(e==2?Math.pow(Math.sin(Math.PI*t),.75):Math.pow(1-t,.8))*w/2;L.push(n1(x-dy/l*b)+' '+n1(y+dx/l*b));R.push(n1(x+dy/l*b)+' '+n1(y-dx/l*b))}return 'M'+L.join('L')+'L'+R.reverse().join('L')+'Z'}
const tusche=(d,c=I,o=1)=>{const a=[d].flat(9).filter(Boolean);return `<g fill="${c}" opacity="${o}">${a.map(q=>`<path d="${q}"/>`).join("")}</g>`};
/* Zacken entlang einer Linie: so läuft Schwarz ins Licht aus */
function zacken(pts,[dx,dy],len,dicht=3.2,w=3){let d='';for(let i=1;i<pts.length;i++){const [a,b]=pts[i-1],[x,y]=pts[i],l=Math.hypot(x-a,y-b),n=Math.max(1,Math.round(l/dicht));for(let k=0;k<n;k++){const t=(k+rnd()*.5)/n,px=a+(x-a)*t,py=b+(y-b)*t,s=len*ab(.35,1.1);d+=T(px-dx*len*.16-dx*2,py-dy*len*.16-dy*2,px+dx*s*.5+dy*s*.07,py+dy*s*.5+dx*s*.07,px+dx*s,py+dy*s,w,1)}}return d}
/* Schraffur in einem Rechteck */
function schraff(x,y,w,h,win,ab0,dicke,laenge=30){let d='';const c=Math.cos(win),s=Math.sin(win);for(let i=0;i<w*h/(ab0*laenge);i++){const px=x+rnd()*w,py=y+rnd()*h,l=laenge*ab(.5,1);d+=T(px,py,px+c*l/2+s*1.5,py+s*l/2-c*1.5,px+c*l,py+s*l,dicke*ab(.6,1))}return d}
/* Körper: Umriss, Farbe, Licht, dunkle Seite, Lichtkante, eigene Tusche */
function K(d,farbe,o={}){const id='k'+(++nr),w=o.w??2;const sch=o.sch??[0,0],r=o.rand??[0,0],G='M-2000 -2000H3000V3000H-2000Z'+d;
  return `<path d="${d}" fill="${I}" stroke="${I}" stroke-width="${w*2}" stroke-linejoin="round"/><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${farbe}"/><g clip-path="url(#${id})">`
  +(o.licht===0?'':`<path d="${d}" fill="url(#${o.l||'warm'})"/><path d="${d}" fill="url(#${o.k||'kalt'})"/>`)+(o.farbe||'')
  +(sch[0]||sch[1]?`<path d="${G}" transform="translate(${sch})" fill="${I}" fill-rule="evenodd"/>`:'')+(o.innen||'')
  +(r[0]||r[1]?`<path d="${G}" transform="translate(${r})" fill="${o.rf||'#ffc65a'}" fill-rule="evenodd"/>`:'')+`</g>`}
const R=(x,y,w,h)=>`M${x} ${y}H${x+w}V${y+h}H${x}Z`;

/* ---------- Kopf: Scheitel y=-128, Kinn y=106, Augen y=-10, Licht von rechts ---------- */
function kopf(x,y,s,w=0,{hut=0,lw=3,bx=0,by=0,lid=0,mund=0}={}){sd=4242;let o='';const z=(...a)=>tusche(a);
  // Ohr
  o+=K('M-54 -22C-66 -32 -76 -20 -73 -2C-71 14 -66 30 -55 30Z','#a5642f',{licht:0,w:lw*.8,innen:z('M-90 -40H-66C-70 -10 -64 16 -56 34H-90Z',T(-66,-18,-56,-14,-60,10,4),T(-58,-6,-64,8,-58,20,3))});
  // Schädel mit Wangenknochen, Kieferwinkel und kantigem Kinn
  const f='M-58 -34C-60 -78 -30 -106 8 -106C38 -106 54 -88 55 -62C55 -48 60 -38 59 -28C58 -20 53 -16 53 -8C57 0 60 8 58 18C56 30 52 38 51 48C51 58 50 68 47 78C45 90 40 99 31 104C22 108 6 108 -3 103C-16 95 -32 82 -46 62C-54 46 -56 20 -58 -4Z';
  const st=[];for(let i=0;i<260;i++){const a=ab(-24,50),b=ab(36,103);if(b<64&&a>-4&&a<46)continue;if(a>2&&a<38&&b>80&&b<100&&rnd()<.55)continue;st.push(T(a,b,a+.6,b+2,a+ab(-.4,1.6),b+ab(3,5.4),1.25))}
  o+=K(f,'#dc9048',{licht:0,w:lw,rand:[-2.6,1.2],rf:'#ffdf95',farbe:
    // helle Flächen: Stirn, Jochbein, Kinn; braune Halbtöne: Wange, Schläfe, Kiefer
    `<path d="M8 -92C34 -92 50 -76 50 -58L46 -40C30 -46 16 -44 6 -38L-6 -60Z" fill="#f6bb66"/><path d="M34 6C44 0 56 4 58 14L52 34C44 34 34 26 30 16Z" fill="#fbcb7c"/><path d="M-12 14C-2 8 10 14 12 24L2 40C-8 36 -14 26 -12 14Z" fill="#efab58"/><path d="M8 84C16 78 34 78 41 84L36 99C26 105 14 104 9 99Z" fill="#f4b660"/>
     <path d="M-60 30C-30 40 -14 44 -2 48L4 60L2 76L10 84L4 110H-60Z" fill="#8a4c22" opacity=".62"/><path d="M52 40L46 62L42 80L48 92L60 60Z" fill="#a75f2a" opacity=".6"/><path d="M-60 -60L-20 -52L-14 -30L-22 0L-60 10Z" fill="#8a4c22" opacity=".6"/>`,
    innen:z(
      // Schattenseite, folgt Schläfe, Jochbein, hohler Wange und Kiefer
      'M-90 -120H-34C-42 -92 -40 -66 -35 -46C-37 -30 -36 -16 -30 -6C-30 4 -27 10 -22 16C-34 22 -36 30 -30 40C-26 52 -24 62 -27 72C-20 84 -12 94 -4 104L0 124H-90Z',
      zacken([[-38,-74],[-35,-46],[-33,-22]],[1,.18],15,4,3.4),zacken([[-31,-6],[-22,16]],[1,.25],10,3.6,3),
      // hohle Wange: lange Federstriche vom Kiefer Richtung Mund
      zacken([[-34,22],[-31,40],[-26,56]],[1,.34],27,3.6,3.6),zacken([[-27,56],[-27,72],[-14,92]],[1,-.16],17,3.6,3.4),
      // Kinn: Schatten links und Unterkante, Grübchen
      zacken([[-8,96],[-2,104],[14,108],[34,105]],[.2,-1],6,3.4,2.6),T(1,78,-3,88,5,98,3.4),T(5,80,2,88,8,96,2),T(24,86,22.6,92,24,99,3),T(41,74,45,84,39,95,2.6),
      ...st)});
  // Augenhöhlen
  o+=z('M-20 -24C-8 -34 10 -33 22 -21L21 -8C16 -14 6 -18 -4 -16C-12 -14 -17 -10 -20 -6Z','M31 -20C38 -31 48 -32 56 -24L54 -12C48 -17 40 -17 33 -10Z')
    +tusche('M-18 -4C-10 6 8 7 19 -2L17 4C8 12 -8 11 -17 3ZM33 -4C40 4 48 3 53 -2L52 4C46 8 38 8 34 3Z','#8a4c22',.8);
  o+=tusche('M-13 -9.5C-5 -17 8 -17 16 -7.5C8 -3 -5 -2.6 -13 -9.5ZM34 -8C39 -15 47 -15.5 52 -9.5C48 -4 39 -3.6 34 -8Z','#f3dcae')
    +`<circle cx="${4.6+bx}" cy="${-10.4+by}" r="5" fill="#3b4a40"/><circle cx="${43.6+bx}" cy="${-10.4+by}" r="4.4" fill="#3b4a40"/><circle cx="${4.6+bx}" cy="${-10.4+by}" r="2.7" fill="${I}"/><circle cx="${43.6+bx}" cy="${-10.4+by}" r="2.4" fill="${I}"/><circle cx="${6.8+bx}" cy="${-12.2+by}" r="1.3" fill="#fff"/><circle cx="${45.6+bx}" cy="${-12.2+by}" r="1.2" fill="#fff"/>`;
  o+=z('M-17 -7C-8 -20 8 -21 19 -7.4L17 -6C8 -14.5 -6 -14.5 -17 -7ZM32 -7C38 -18.5 48 -19.5 54.5 -10.5L53 -9.6C47 -14.4 39 -13.6 32 -7Z',T(-12,-8,-2,-2,15,-6.6,1.7),T(35,-7,42,-3,51,-8,1.5),
    T(-15,1,-2,11,14,4,2.4),T(-10,6,0,13,11,9,1.6),T(35,2,42,7,50,3,2),T(-20,-6,-26,-3,-29,3,2),T(-20,-9,-27,-9,-31,-5,2),T(-19,-2,-23,3,-25,8,1.7),
    // kräftige, unruhige Brauen
    'M-24 -24C-14 -38 6 -38 24 -24L22 -17C8 -27 -10 -28 -24 -24ZM31 -22C40 -35 52 -36 59 -27C50 -29 40 -26 32 -16Z',zacken([[-20,-28],[-4,-34],[14,-30]],[.7,-.8],5,3,2.4),zacken([[36,-26],[50,-32]],[.7,-.7],4,3,2),
    T(25,-28,28,-22,26,-14,2.2),T(30,-27,29,-21,31,-16,1.8),T(-6,-56,14,-62,42,-55,2),T(2,-66,20,-70,40,-65,1.7),T(4,-47,20,-51,38,-46,1.6),
    // Nase: gerader Rücken, Schattenseite, Flügel
    'M23 -18C23 -4 20 8 14 19C9 24 8 33 14 36C19 38 23 35 26 35C31 39 38 38 43 33C38 33 33 31 30 27C24 24 22 16 25 6C26 -3 26 -12 26 -18Z',T(33,-12,37,6,44,20,1.8),T(43,18,49,25,44,33,2.4),T(12,18,5,25,9,35,2.4),
    T(20,40,21,45,20,49,1.8),T(27,40,29,45,29,48,1.6),
    // Falten neben Nase und Mund
    T(7,28,-7,40,-6,60,3.2),T(3,36,-9,48,-9,62,1.8),T(47,32,53,42,49,58,2),
    // Mund: ruhig, ein Mundwinkel leicht oben
    'M-2 58C6 55 14 52 20 53C23 55 27 55 30 53C36 53 42 54 47 52C42 58 34 59 26 59C16 60 6 60 -2 58Z',T(-6,54,-3,58,2,59,2.4),T(44,55,48,52,49,48,2),'M8 70C16 75 34 75 40 69C36 79 14 80 8 70Z',zacken([[12,72],[36,72]],[.1,1],5,3,1.8));
  o+=tusche(T(8,64,22,69,38,63,4),'#c06f3a')+tusche([T(33,-14,36,4,40,20,2.6),T(36,26,39,29,41,27,3),T(14,87,24,83,35,87,2)],'#ffe9b4');
  if(lid==1)o+=tusche(["M-18 -7C-8 -20 8 -21 20 -7.4C10 1 -6 2 -18 -7Z","M31 -7C38 -19 48 -20 55 -10.5C49 -1 39 0 31 -7Z"],"#b26c34")+z(T(-17,-8,0,3,19,-7,3.4),T(32,-7,43,.6,55,-10,3),T(-12,-13,0,-17,14,-12,1.6),T(36,-13,44,-17,52,-13,1.5));
  else if(lid)o+=tusche(["M-14 -10C-5 -18 8 -18 17 -8C8 -11 -4 -12 -14 -10Z","M33 -8.6C39 -16 47 -16.4 53 -10C46 -12 39 -11.6 33 -8.6Z"],"#b26c34")+z(T(-15,-9.4,1,-14,18,-7.6,2.6),T(32,-8,43,-13.6,54,-9.6,2.4));
  if(mund==1)o+=z(T(42,57,50,53,52,45,4),T(48,38,56,46,53,58,2.4),T(-4,58,-8,54,-9,50,3));
  if(mund==2)o+=`<ellipse cx="23" cy="65" rx="15" ry="17" fill="${I}"/><path d="M12 74Q23 66 34 74Q30 81 23 81Q16 81 12 74Z" fill="#8a3a22"/><path d="M13 55Q23 50 33 55L31 58Q23 55 15 58Z" fill="#ead9ae"/>`;
  if(!hut){
    // Haar: zurückgekämmt, aber verstrubbelt, mit Strähne in der Stirn
    const H='M-54 22C-60 6 -64 -6 -66 -22C-78 -36 -80 -64 -70 -84C-76 -88 -80 -94 -80 -100C-72 -98 -64 -100 -58 -106C-54 -116 -44 -124 -34 -126C-34 -120 -30 -118 -24 -120C-12 -134 10 -138 26 -132C22 -130 22 -126 26 -124C42 -128 58 -118 63 -104C58 -106 56 -102 60 -96C67 -84 64 -66 57 -52C56 -64 52 -74 44 -80C46 -72 44 -62 38 -52C38 -64 34 -74 24 -80C14 -84 0 -78 -8 -68C-6 -76 -8 -80 -14 -80C-28 -72 -40 -58 -44 -40C-46 -26 -46 -8 -54 22Z',b=[],l=[];
    for(let i=0;i<38;i++){const t=i/37,a=-52+t*100,c=-78-Math.sin(t*2.7+.2)*16;b.push(T(a-ab(0,8),c+ab(0,10),a+ab(-4,6),c-ab(14,24),a+ab(12,26),c-ab(20,34),ab(1.6,3.6)))}
    for(let i=0;i<17;i++){const a=ab(0,46);l.push(T(a,-86-ab(0,10),a+5,-104-ab(0,8),a+ab(10,18),-108-ab(0,14),ab(1.2,2.6)))}
    o+=K(H,I,{licht:0,w:lw*.5,rand:[-1.8,1.8],rf:'#eda23a',innen:tusche(b,'#5f3116')+tusche(l,'#d08034')+tusche([T(-58,-20,-60,-40,-52,-60,2),T(-52,-10,-54,-34,-46,-56,1.6)],'#8d8f86')});
    o+=z(T(-40,-66,-41,-12,-54,26,9));
    o+=z(T(16,-82,38,-74,34,-44,6),T(22,-82,44,-70,43,-52,4),T(6,-82,20,-74,18,-60,3.6));
  }else{
    // Hut: Schatten auf der Stirn, Krempe, Band
    o+=z('M-58 -40C-56 10 -58 0 -54 20C-50 0 -46 -20 -40 -34Z','M-52 -112H44L52 -34C40 -42 6 -46 -20 -38L-60 -30Z',zacken([[-22,-40],[6,-46],[34,-43],[58,-36]],[.1,1],9,4,3.4));
    o+=K('M-62 -52C-66 -92 -56 -128 -34 -142C-22 -150 -10 -140 4 -142C22 -148 40 -144 48 -128C56 -108 58 -80 58 -56C20 -72 -30 -70 -62 -52Z','#5b4a34',{licht:0,w:lw,rand:[-3.4,2.4],innen:z('M-90 -160H-30C-42 -120 -44 -80 -40 -40H-90Z',zacken([[-32,-150],[-42,-110],[-41,-60]],[1,.12],30,4,4.4),T(-20,-142,2,-126,14,-100,8),T(-8,-140,8,-126,20,-108,4),schraff(-20,-130,70,60,1.3,10,1.8,18))});
    o+=K('M-63 -70C-30 -88 20 -90 55 -76L56 -53C20 -70 -30 -68 -63 -48Z','#1a1614',{licht:0,w:lw*.6,rand:[-3,2.4],rf:'#d08a34'});
    o+=K('M-104 -34C-92 -56 -40 -74 8 -72C54 -72 92 -58 100 -40C88 -36 70 -42 50 -46C10 -54 -40 -50 -66 -36C-84 -28 -98 -26 -104 -34Z','#6a563b',{licht:0,w:lw,rand:[-3,3.4],innen:z(zacken([[-104,-30],[-50,-46],[10,-52],[60,-44],[98,-38]],[.1,-1],9,4,3.6),'M-110 -20V-70L-60 -62L-50 -38Z',zacken([[-60,-62],[-52,-40]],[1,0],30,3.6,4))});
  }
  return `<g transform="translate(${x} ${y}) rotate(${w}) scale(${s})">${o}</g>`}

/* Wohnzimmer im Noir-Stil, 1500 x 620. Einmal je Lichtzustand gezeichnet und als Bild abgelegt. */
let RB=1720;const RH=620;
/* Wetterlage, die gerade gezeichnet wird (siehe wetter.js) */
let HIMMEL='heiter';const grauer=()=>TRUEB.includes(HIMMEL);
const himmelFarben=N=>({schnee:N?['#26363d','#2d3f46','#364a50','#40555a']:['#a9b5b5','#b5c0be','#c1cac6','#ccd4ce'],nebel:N?['#25353a','#2b3c41','#324449','#394c50']:['#a7b2ae','#b1bbb6','#bbc4be','#c4ccc5'],gewitter:N?['#0f1a21','#14222a','#1b2c33','#23373d']:['#4f5d63','#5d6b6f','#6d7a7b','#7f8b88'],regen:N?['#16262c','#1a2d33','#1f353b','#243c42']:['#8d9f9c','#99aaa4','#a5b5ac','#b1bfb3'],wolkig:N?['#18292f','#1d3138','#233a41','#2a444a']:['#96a8a6','#a3b3af','#b0beb7','#bdc9bf']})[HIMMEL]||(N?['#102833','#15323e','#1b3f4b','#234d58']:['#7fb0bc','#93bfc4','#abcdc8','#c6d9c8']);
/* Himmel in der Scheibe: Sonne, Mond, Sterne, Wolken. Der Zufall für den übrigen Raum bleibt davon unberührt. */
function scheibenHimmel(N){const S=sd;sd=4711;let o='';const w=(x,y,a,b,f)=>`<path d="${busch(x+2,y+4,a,b,8)}" fill="${I}" opacity=".32"/><path d="${busch(x,y,a,b,8)}" fill="${f}"/>`;
  if(grauer()){himmelFarben(N).forEach((f,i)=>o+=`<path d="M78 ${106+i*42}Q120 ${112+i*42} 164 ${106+i*42}T250 ${109+i*42}V316H78Z" fill="${f}"/>`);
    if(HIMMEL!='nebel'){const [a,b]={wolkig:N?['#33484d','#2c4046']:['#c9d2c9','#b4c0ba'],regen:N?['#2a3f45','#22353b']:['#7f908d','#8b9b97'],gewitter:N?['#1d2b32','#17242a']:['#3f4c52','#4a575c'],schnee:N?['#475a5f','#3d5055']:['#dbe2dd','#cbd4cf']}[HIMMEL];o+=w(196,152,44,16,b)+w(108,136,44,18,a)+w(228,122,40,16,a)+w(160,116,40,13,b)}}
  else if(N){o+='<circle cx="206" cy="154" r="17" fill="#e9dfb4"/><circle cx="206" cy="154" r="30" fill="#e9dfb4" opacity=".14"/>';if(HIMMEL=='klar'){let s='';for(let i=0;i<26;i++){const x=ab(84,244),y=ab(114,226),r=ab(.6,1.5);if(Math.hypot(x-206,y-154)<34)continue;s+=`M${n1(x-r)} ${n1(y)}a${n1(r)} ${n1(r)} 0 1 0 ${n1(2*r)} 0a${n1(r)} ${n1(r)} 0 1 0 ${n1(-2*r)} 0Z`}o+=`<path d="${s}" fill="#e9e6cc"/>`}}
  else if(HIMMEL=='klar')o+='<circle cx="206" cy="150" r="40" fill="#fff3c0" opacity=".22"/><circle cx="206" cy="150" r="27" fill="#fff3c0" opacity=".35"/><circle cx="206" cy="150" r="16" fill="#fff6d2"/>';
  else o+='<path d="M96 150Q110 134 128 144Q146 130 160 150Z M196 172Q208 160 222 168Q236 158 246 172Z" fill="#fff8e0" opacity=".8"/>';
  sd=S;return o}
/* weit: Licht reicht in großen Räumen weiter */
const farben=r=>{const {lampe:LAMPE,fenster:FENSTER,weit:W=1}=RAEUME[r];return {
  lampe:{q:LAMPE,w:[['#ffb534',.75],['#f08a1c',.48],['#9a4a12',.2]],wr:560*W,k:[.2,.36],kr:1000*W,tu:.76},
  mond:{q:FENSTER,w:[['#a9d0d2',.34],['#5f8d98',.2],['#2c4a55',.1]],wr:620*W,k:[.4,.66],kr:1000*W,tu:1.0},
  tag:grauer()?{q:FENSTER,w:[['#eeead4',.46],['#d3d3bf',.3],['#aeb5a8',.2]],wr:1300,k:HIMMEL=='gewitter'?[.24,.5]:[.1,.36],kr:1500,tu:.5}:{q:FENSTER,w:[['#ffedb8',.66],['#ffd98a',.42],['#e8b45c',.26]],wr:1300,k:[.04,.26],kr:1600,tu:.42}}};
const lichtArt=z=>z.nacht?(z.steh?'lampe':'mond'):'tag';
function licht(F,dx){const [x,y]=F.q,X=x-dx,w=F.w;return `<radialGradient id="warm_${dx}" gradientUnits="userSpaceOnUse" cx="${X}" cy="${y}" r="${F.wr}"><stop offset="0" stop-color="${w[0][0]}" stop-opacity="${w[0][1]}"/><stop offset=".35" stop-color="${w[1][0]}" stop-opacity="${w[1][1]}"/><stop offset=".75" stop-color="${w[2][0]}" stop-opacity="${w[2][1]}"/><stop offset="1" stop-color="${w[2][0]}" stop-opacity="0"/></radialGradient><radialGradient id="kalt_${dx}" gradientUnits="userSpaceOnUse" cx="${X}" cy="${y}" r="${F.kr}"><stop offset=".2" stop-color="#0a161c" stop-opacity="0"/><stop offset=".6" stop-color="#0a161c" stop-opacity="${F.k[0]}"/><stop offset="1" stop-color="#081218" stop-opacity="${F.k[1]}"/></radialGradient>`}
function fensterBild(N,tag){let L='';const p=(...a)=>L+=a.join('');
  p(K(R(66,96,196,232),'#7d5a34',{w:3,innen:tusche([zacken([[66,96],[66,328]],[1,.05],8,5,3)])}));
    p(K(R(80,110,168,204),'url(#nacht)',{licht:0,innen:scheibenHimmel(N)+tusche(['M76 262L104 236L112 242V222L128 210L146 226V318H76Z','M146 270Q160 226 182 232Q196 206 218 226Q240 224 252 252V318H146Z',zacken([[146,262],[182,234],[218,228],[250,250]],[.1,-1],12,3,2.4),
      ''],HIMMEL=='nebel'?(N?'#1b2a2f':'#7f8d8a'):I)+(HIMMEL=='schnee'?`<path d="M76 261L104 235L112 241M112 221L128 209L146 225M148 262Q161 225 182 231Q196 205 218 225Q240 223 250 249" fill="none" stroke="${N?'#a9bcc0':'#f2f6f3'}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M78 316V307Q110 299 150 305T250 303V316Z" fill="${N?'#a9bcc0':'#f2f6f3'}"/>`:'')+tusche(['M116 246H124V256H116Z','M130 246H137V256H130Z'],N?'#ffc24a':'#3a4a4c')}));
  p(K(R(159,106,9,212),'#8d6538',{rand:[-2,0]}),K(R(76,206,176,8),'#8d6538',{rand:[0,3]}),K(R(56,322,216,15),'#99683a',{rand:[-3,3],innen:tusche(schraff(56,326,216,10,0,5,1.6,30))}));
  return L}
function wohnzimmer(z){sd=11;nr=0;const RB=RAEUME.wohn.b,LAMPE=[640,195],art=lichtArt(z),F=farben("wohn")[art],tag=art=='tag',N=z.nacht;let L='';const p=(...a)=>L+=a.join(''),off=new Set([0]);
  const grp=(dx,fn)=>{off.add(dx);const m=L;L='';fn();const c=L;L=m+`<g transform="translate(${dx} 0)">${c.replace(/url\(#(warm|kalt)\)/g,`url(#$1_${dx})`)}</g>`};
  const [QX,QY]=F.q;p(`<rect width="${RB}" height="620" fill="${I}"/>`);
  let hell='',ink='';for(let r=0;r<25;r++)for(let c=-1;c<Math.ceil(RB/48)+1;c++){const x=c*48+(r%2)*24+ab(-1,1),y=r*18,zu=ab(-.13,.13),D=Math.min(1,Math.hypot(x+24-QX,(y+9-QY)*1.15)/(art=='lampe'?760:900))*F.tu,e=D+zu*F.tu,g=['#a85a26','#9c4f20','#b5652c','#8f4a20'][Math.floor(rnd()*4)],q=()=>ab(-.9,.9);if(e>.95)continue;
    hell+=`<path d="M${n1(x+1+q())} ${n1(y+1+q())}L${n1(x+46+q())} ${n1(y+1+q())}L${n1(x+46+q())} ${n1(y+16+q())}L${n1(x+1+q())} ${n1(y+16+q())}Z" fill="${g}"/>`;
    ink+=T(x+1,y+16,x+24,y+17.4+q(),x+47,y+16,1.4+D*2.4)+T(x+1,y+1,x+1.5,y+9,x+1,y+17,1.4+D*2);
    const n=Math.max(0,Math.round((e-.2)*16));for(let k=0;k<n;k++){const a=x+ab(1,34),b=y+ab(3,16);ink+=T(a,b,a+6,b+q(),a+ab(8,22),b+ab(-1,1),ab(.7,1.2)+D*2.2)}
    if(e<.4&&rnd()<.35)ink+=T(x+ab(6,30),y+ab(4,12),x+ab(12,34),y+ab(4,12),x+ab(14,42),y+ab(4,12),.9)}
  p(`<g>${hell}</g><rect width="${RB}" height="450" fill="url(#warm)"/><rect width="${RB}" height="450" fill="url(#kalt)"/>`,z.steh?`<ellipse cx="${LAMPE[0]}" cy="185" rx="${tag?200:340}" ry="${tag?160:260}" fill="url(#hof)" opacity="${tag?.6:1}"/>`:'',tusche(ink));
  const dk=tag?-22:0;p(`<g transform="translate(0 ${dk})">`,tusche([`M0 -30H${RB}V52L1500 44L1200 30L900 14L640 8L420 16L220 34L0 56Z`,zacken([[0,54],[220,32],[420,14],[640,6],[900,12],[1200,28],[1500,42],[RB,50]],[.12,1],tag?26:42,4.5,5)]),'</g>');
  if(tag&&!grauer())p('<path d="M100 120L262 120L620 450H330Z" fill="#fff3c8" opacity=".16"/>');
  // Fenster
  p(fensterBild(N,tag));
  // Vorhang rechts am Fenster
  for(const [x,b]of[[26,60],[252,56]]){const d=`M${x} 74H${x+b}C${x+b-4} 200 ${x+b+8} 330 ${x+b+2} 440H${x-6}C${x+2} 320 ${x-4} 190 ${x} 74Z`,S=[];for(let i=0;i<5;i++){const a=x+6+i*b/5;S.push(T(a,74,a+ab(-3,3),260,a+ab(-4,4),446,7),zacken([[a+1,90],[a+2,250],[a,430]],[1,.1],b/6,6,3))}
    p(K(d,'#5c6a4a',{w:2.6,innen:tusche(S),rand:[-2.4,0],rf:x>200?'#f2a93e':'#3f5a5c'}))}
  p(K(R(8,64,320,8),'#6b4a26',{rand:[0,3]}));
  // Gemälde: eine Landstraße, ein einzelner Wagen
  p(tusche(R(384,106,192,144)),K(R(390,98,184,142),'#8a5a2c',{w:2.8,rand:[-3,2.6],innen:tusche([schraff(390,98,184,142,.1,8,1.4,36),zacken([[391,100],[391,238]],[1,0],10,4,2.6)])}),K(R(404,112,156,114),'#8fa79a',{w:2,innen:'<path d="M404 112H560V150H404Z" fill="#c9a45c" opacity=".55"/><circle cx="522" cy="152" r="13" fill="#efd9a0"/><path d="M404 170L440 148L470 162L500 144L560 168V226H404Z" fill="#4f6a5c"/><path d="M404 182Q480 168 560 180V226H404Z" fill="#7a7440"/><path d="M438 226Q470 200 484 188T496 174H501Q500 186 502 194T520 226Z" fill="#c9b486"/>'+tusche([T(404,170,440,148,470,162,2.4),T(470,162,500,144,560,168,2.4),zacken([[404,184],[480,173],[560,181]],[.1,1],9,4,2.2),T(476,222,488,204,495,188,2.2),'M489 189L491 183H498L500 189V194H489Z','M534 180V152H537V180Z','M526 158H545V161H526Z',T(545,159,553,166,560,164,1.2),zacken([[404,112],[404,226]],[1,0],8,4,2.4)])+'<path d="M490 191H492V193H490ZM497 191H499V193H497Z" fill="#ffe39a"/>'}));
  // Boden
  let bo='',bi='';for(let i=-24;i<40+Math.ceil((RB-1720)/44);i++){const a=750+(i*62-120)*.72,b=750+(i*62-120)*1.55,a2=a+44.6,b2=b+96;bo+=`<path d="M${a} 440L${b} 620H${b2}L${a2} 440Z" fill="${['#8a4f22','#7a4319','#95592a'][((i*7)%3+3)%3]}"/>`;bi+=T(a,438,(a+b)/2,530,b,624,3.2);
    for(let k=0;k<9;k++){const t=ab(0,.8),t2=t+ab(.08,.22),u=ab(.1,.9),x1=a+(b-a)*t+(a2-a+(b2-b-a2+a)*t)*u,x2=a+(b-a)*t2+(a2-a+(b2-b-a2+a)*t2)*u,D=Math.min(1,Math.abs(x1-QX)/900)*F.tu;if(rnd()<D*1.5+.1)bi+=T(x1,440+180*t,(x1+x2)/2+1,440+90*(t+t2),x2,440+180*t2,1.2+D*4)}
    const t=ab(.1,.9),y=440+180*t;bi+=T(a+(b-a)*t,y,a2+(b2-a2)*t-20,y+.6,a2+(b2-a2)*t,y,2)}
  p(`<clipPath id="bod"><rect y="440" width="${RB}" height="180"/></clipPath><g clip-path="url(#bod)">${bo}<rect y="440" width="${RB}" height="180" fill="url(#warm)"/><rect y="440" width="${RB}" height="180" fill="url(#kalt)"/>${z.steh?`<ellipse cx="${LAMPE[0]}" cy="520" rx="340" ry="80" fill="url(#hof)" opacity="${tag?.5:1}"/>`:''}${tag||!z.steh?`<path d="M250 440H330L520 620H330ZM350 440H430L680 620H550Z" fill="${tag?'#fff0bd':'#a9d0d2'}" opacity="${(tag?.42:.2)*(grauer()?.28:1)}"/>`:''}${tusche(bi)}</g>`);
  p(K(R(-5,424,RB+10,18),'#6f4a28',{innen:tusche(schraff(0,428,tag?200:400,14,0,5,2,34)),rand:[0,3]}));
  // Fernseher
  if(HIER('fernseher'))p(fernsehGeraet(tag));else{kommode(p,446,586);topf(p,516,372)}
  // Beistelltisch
  p(tusche('M296 482Q345 470 400 482Q345 494 296 482Z'),K(R(341,404,8,74),'#6b431f',{rand:[-2.4,0]}),K('M318 482Q345 462 372 482Z','#6b431f',{rand:[0,2.4]}),K('M296 402Q296 392 345 392T394 402Q394 412 345 412T296 402Z','#8a5a2c',{w:2.4,rand:[0,3],innen:tusche(zacken([[296,410],[394,410]],[.1,-1],8,4,2.4))}));
  p(K('M308 396V372Q306 360 314 356H334Q342 360 340 372V396Q324 402 308 396Z','#4f6a6c',{w:2.2,rand:[-3,1],innen:tusche([zacken([[308,358],[308,398]],[1,0],13,3,2.6)])}),K('M306 368Q294 368 296 380T308 388','none',{licht:0,w:1.6}),K('M312 356Q324 344 336 356Z','#4f6a6c',{w:2}));
  grp(443,()=>{
  // Bücherregal rechts
  p(tusche(['M884 118H900V470H884Z',zacken([[752,446],[752,140]],[-1,.1],20,5,3)]),K(R(752,112,132,346),'#6b3f1b',{w:3,sch:[-7,0],innen:tusche(schraff(752,112,132,346,1.57,9,1.6,40))}));
  const bf=['#a03a22','#c98a2c','#3f6468','#66703c','#d9b877','#7a4a26','#2f4a52'];
  for(let i=0;i<4;i++){const y=124+i*82;p(K(R(762,y,108,70),'#1a0f08',{licht:0}));let x=764;for(let k=0;k<11;k++){const w=ab(7,12),h=ab(44,62);if(x+w>(i==1?826:868))break;p(K(R(x,y+70-h,w,h),bf[Math.floor(rnd()*7)],{w:1.2,rand:[2,0],rf:'#ffb84a',innen:tusche([T(x+w,y+70-h,x+w-1,y+50,x+w,y+72,w*.8),T(x,y+82-h,x+w/2,y+83-h,x+w,y+82-h,1.6),T(x,y+62,x+w/2,y+63,x+w,y+62,1.6)])}));x+=w+1}
    if(i==1)p(K('M838 275H862Q870 258 858 244V232H842V244Q830 258 838 275Z','#4a7a78',{w:1.6,rand:[3,0],innen:tusche(T(840,232,838,254,842,275,9))}));p(tusche(R(762,y,108,9)),tusche(zacken([[762,y+8],[870,y+8]],[0,1],12,4,2.6)))}
  });
  grp(598,()=>{
  // Sofa
  const S='#8e2f1c';
  p(tusche('M96 462Q330 440 566 462L590 478Q330 492 70 478Z'));
  p(K('M118 322Q118 284 156 284Q330 276 506 284Q544 284 544 322V440H118Z',S,{w:3,innen:tusche(['M110 270H172Q150 300 160 440H110Z',zacken([[166,286],[152,330],[158,430]],[1,.1],44,4,4),T(330,280,326,330,331,392,6),zacken([[331,286],[330,390]],[1,.15],22,5,3),zacken([[329,300],[330,390]],[-1,.2],16,6,2.6),zacken([[170,392],[330,394],[530,392]],[.1,-1],26,5,3.4),T(230,300,260,310,300,302,2.4),T(420,304,460,314,500,300,2.4),T(250,340,280,346,310,336,2)]),rand:[-2,3.4]}));
  for(const [x,b]of[[150,182],[334,178]])p(K(`M${x} 394Q${x} 380 ${x+16} 380Q${x+b/2} 374 ${x+b-16} 380Q${x+b} 380 ${x+b} 394V426H${x}Z`,S,{w:2.4,rand:[-2,3.4],innen:tusche([R(x,414,b,14),zacken([[x,416],[x+b,416]],[.25,-1],17,4,3.4),x<200?zacken([[x,384],[x,424]],[1,0],52,3,3.4):'',T(x+40,390,x+70,398,x+110,389,2),T(x+b-60,392,x+b-40,400,x+b-14,390,2)])}));
  p(K('M118 424H544V462Q330 470 118 462Z',S,{w:2.6,innen:tusche([R(110,424,230,46),zacken([[340,424],[340,466]],[1,0],90,3,4),zacken([[330,466],[544,464]],[.2,-1],20,5,3.4)]),rand:[0,2.4]}));
  for(const [x,v]of[[92,0],[520,1]])p(K(`M${x} 356Q${x} 332 ${x+26} 332T${x+52} 356V466H${x}Z`,S,{w:3,rand:v?[-3.4,3]:[-2,2],innen:tusche(v?[zacken([[x,350],[x,466]],[1,.1],26,3.4,3.6),T(x+30,352,x+40,400,x+34,460,2.4),zacken([[x,464],[x+52,464]],[.1,-1],22,4,3.4)]:[`M${x} 330H${x+26}L${x+22} 466H${x}Z`,zacken([[x+26,336],[x+22,400],[x+22,466]],[1,.1],24,3,3.6)])}));
  });
  // Plattenspieler auf Schränkchen
  plattenSchrank(p,HIER('musik'));if(!HIER('musik'))topf(p,1418,392);
  grp(12,()=>{const LX=628,LY=195;
  // Stehlampe
  p(K(R(LX-3,240,6,220),'#7a5426',{w:1.8,rand:[-2,0]}),K(`M${LX-34} 470Q${LX} 446 ${LX+34} 470Z`,'#7a5426',{w:2,rand:[0,3],innen:tusche(zacken([[LX-34,470],[LX+34,470]],[0,-1],10,4,3))}));
  p(z.steh?`<ellipse cx="${LX}" cy="${LY+10}" rx="120" ry="100" fill="url(#hof)"/>`:"",K(`M${LX-32} 146H${LX+32}L${LX+62} 236Q${LX} 248 ${LX-62} 236Z`,'url(#schirm)',{licht:0,w:2.6,innen:tusche([zacken([[LX-32,146],[LX-62,236]],[1,.05],15,5,2.2),zacken([[LX+32,146],[LX+62,236]],[-1,.05],12,6,1.8),T(LX-14,150,LX-22,196,LX-26,238,1.2),T(LX+14,150,LX+22,196,LX+26,238,1.2)],z.steh?'#a3550f':'#3a2a18')}),z.steh?`<path d="M${LX-60} 236Q${LX} 248 ${LX+60} 236" fill="none" stroke="#fff7cf" stroke-width="2.4"/>`:"");
  });
  p(rahmen(RAEUME.wohn.tueren[0]));ANBAU('wohn',{p,grp:(dx,g)=>grp(dx,()=>g(p)),tag,N});
  p(tusche(['M-10 0H14L6 300L12 620H-10Z',zacken([[12,0],[6,300],[12,620]],[1,.05],tag?12:26,6,5),`M${RB+10} 0H${RB-8}V620H${RB+10}Z`,zacken([[RB-6,0],[RB-6,620]],[-1,.05],tag?12:26,6,5),zacken([[0,623],[RB,623]],[.1,-1],tag?9:15,5,5)]));
  return abschluss(L,off,F,z,RB,tag)}
function abschluss(L,off,F,z,RB,tag){
  const H=tag?['#7fb0c0','#d9e2cf']:['#10212c','#4a6a70'],defs=`<defs>${[...off].map(d=>licht(F,d)).join('')}<radialGradient id="schirm" cx=".5" cy=".75" r=".8">${z.steh?'<stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffdc77"/><stop offset="1" stop-color="#ef9420"/>':tag?'<stop offset="0" stop-color="#e2c78c"/><stop offset="1" stop-color="#b58a4c"/>':'<stop offset="0" stop-color="#7a7a62"/><stop offset="1" stop-color="#4a4c42"/>'}</radialGradient><radialGradient id="hof"><stop offset="0" stop-color="#ffcf60" stop-opacity=".75"/><stop offset=".4" stop-color="#f79a22" stop-opacity=".34"/><stop offset="1" stop-color="#f79a22" stop-opacity="0"/></radialGradient><linearGradient id="nacht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${H[0]}"/><stop offset="1" stop-color="${H[1]}"/></linearGradient><filter id="rau" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="1.8" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${RB} ${RH}" width="${RB*2}" height="${RH*2}">${defs}<g filter="url(#rau)">${L.replace(/url\(#(warm|kalt)\)/g,'url(#$1_0)')}</g></svg>`}
/* Dunkelheit über Raum und Figur, wird multipliziert */
function schleier(r,z){const RB=RAEUME[r].b,a=lichtArt(z);if(a=='tag')return null;const [x,y]=farben(r)[a].q;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${RB} ${RH}" width="${RB/2}" height="${RH/2}"><radialGradient id="g" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y+60}" r="${(a=='lampe'?900:800)*(RAEUME[r].weit||1)}">${a=='lampe'?'<stop offset=".25" stop-color="#fff"/><stop offset=".6" stop-color="#d2c6ba"/><stop offset="1" stop-color="#a9b8c0"/>':'<stop offset="0" stop-color="#9cc3cf"/><stop offset=".5" stop-color="#5b8798"/><stop offset="1" stop-color="#35566a"/>'}</radialGradient><rect width="${RB}" height="${RH}" fill="url(#g)"/></svg>`}

/* Schränkchen für die Platten, voll = mit Plattenspieler */
function plattenSchrank(p,voll){
  p(tusche('M1340 474Q1415 458 1500 474V486H1340Z'),K(R(1352,392,132,74),'#7a4a22',{w:3,rand:[2.4,3],innen:tusche([R(1415,392,3,74),zacken([[1484,392],[1484,466]],[-1,.1],40,3.6,3.6),zacken([[1352,464],[1484,464]],[.1,-1],14,4,3),schraff(1354,396,60,66,0,9,1.4,36)])}),K(R(1360,464,8,14),'#4a2c12'),K(R(1468,464,8,14),'#4a2c12'));
  for(const x of[1406,1424])p(K(R(x,424,4,12),'#d9a23c',{licht:0,w:1.2}));
  if(voll)  p(K('M1360 376L1372 312H1470L1482 376Z','#2d3a3c',{w:2.4,rand:[2,2],rf:'#c98a3a',innen:tusche([zacken([[1372,314],[1470,314]],[.05,1],24,5,3)])}),K('M1352 376H1486V392H1352Z','#8a5a2c',{w:2.4,rand:[0,2.4]}));}
