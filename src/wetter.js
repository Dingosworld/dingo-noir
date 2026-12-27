/* Wetter: Himmel je Wetterlage (im Raumbild), dazu Schnee, Nebel und Blitze als bewegte Ebene in der Scheibe und im Freien.
   Lagen: klar, heiter, wolkig, regen, gewitter, schnee, nebel. Ohne Wetter-Entität gilt heiter. */
const TRUEB=['wolkig','regen','gewitter','schnee','nebel'];
const NEBELRAND='<radialGradient id="weNe"><stop offset=".25" stop-color="#e3e9e4"/><stop offset="1" stop-color="#e3e9e4" stop-opacity="0"/></radialGradient>';
const bildVorWe=Film.prototype.bildVon,ebenenVorWe=Film.prototype.ebenen,ladenVorWe=Film.prototype.hausBauen,schrittVorWe=Film.prototype.hausSchritt,mischeVorWe=Film.prototype.mischeBeutel;
Object.assign(Film.prototype,{
  wetterArt(){const a=this.z.art||'heiter';return this.z.regen&&a!='gewitter'?'regen':a},
  hausBauen(){Object.assign(this,{weT:0,blitzAb:-9,blitzNaechster:0,weDa:''});this.ruhig=typeof matchMedia=='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
    const S=sd;sd=1717;this.weFlocken=Array.from({length:130},()=>[ab(0,1),ab(0,1),ab(1.5,3.5),ab(26,58),ab(0,6.3),ab(6,18)]);this.weDicht=[...this.rt,...Array.from({length:50},()=>[ab(76,262),ab(0,240),ab(20,46),ab(300,430)])];this.weDuenn=this.rt;sd=S;
    const g=this.gW.lastChild,E=(n,a,p)=>el(n,a,p);this.weN=E('g',{},g);this.weN.innerHTML=NEBELRAND+[[110,250,110,34],[210,226,100,30],[160,292,150,32]].map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#weNe)" opacity=".7"/>`).join('');
    this.weB=E('path',{d:'M80 110H248V314H80Z',fill:'#e6eeff',opacity:0},g);this.weZ=E('path',{fill:'#fffbe6',stroke:'#cfdcff','stroke-width':1.5},g);this.weS=E('path',{fill:'#f4f8f5'},g);
    this.weH=document.createElement('div');this.weH.style.cssText='position:absolute;inset:0;background:#cfdcff;mix-blend-mode:soft-light;opacity:0;pointer-events:none';this.cS.before(this.weH);
    this.gGw.insertAdjacentHTML('beforeend','<g data-n></g><path data-z fill="#fffbe6" stroke="#cfdcff" stroke-width="2"/><path data-f fill="#f4f8f5"/>');const q=s=>this.gGw.querySelector(`[data-${s}]`);this.waN=q('n');this.waZ=q('z');this.waF=q('f');
    this.waN.innerHTML=NEBELRAND+'<rect x="-200" y="-20" width="2600" height="660" fill="#c3cdc8" opacity=".2"/>'+[[700,400,420,60],[1300,360,480,70],[1750,430,420,60],[1000,480,520,50]].map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#weNe)" opacity=".6"/>`).join('');return ladenVorWe.call(this)},
  /* Neue Wetterlage: alle fertigen Raumbilder verwerfen, der Himmel steckt darin */
  bildVon(r){const a=this.wetterArt();if(a!==this.wArt){this.wArt=a;this.bilder.clear();this.gdArt=null}HIMMEL=a;return bildVorWe.call(this,r)},
  ebenen(){ebenenVorWe.call(this);const a=this.wetterArt(),z=this.z,da=RAEUME[this.r].scheibe!=null;this.gW.style.display=da&&(z.regen||z.flocken||['schnee','nebel','gewitter'].includes(a))?'':'none';this.rt=z.stark?this.weDicht:this.weDuenn;if(!z.regen)this.rp.setAttribute('d','M0 0');this.weN.style.display=a=='nebel'?'':'none';this.waN.style.display=a=='nebel'?'':'none';if(a!='gewitter')this.blitzNaechster=0;setz(this.weB,'d',this.r=='wohn'?'M90 110H248V314H90Z':'M80 110H248V314H80Z')},
  /* Zackenlinie von oben nach unten, als schmale Fläche */
  blitzForm(x,y,h,b){const P=[[x,y]];let X=x;for(let i=1;i<=6;i++){X+=wuerfel(-b,b);P.push([X,y+h*i/6])}const d=P.map(([a,c],i)=>[a+(6-i)*.5+.4,c]),k=P[2+Math.floor(wuerfel(0,2))],s=Math.random()<.5?-1:1;return 'M'+P.map(p=>p.map(r1).join(' ')).join('L')+'L'+d.reverse().map(p=>p.map(r1).join(' ')).join('L')+`ZM${r1(k[0])} ${r1(k[1])}l${r1(s*b*1.2)} ${r1(h*.12)}l${r1(s*b*.5)} ${r1(h*.13)}l${r1(-s*b*.7)} ${r1(-h*.12)}Z`},
  hausSchritt(){HIMMEL=this.wArt||'heiter';schrittVorWe.call(this);const t=this.t,a=this.wetterArt(),z=this.z,r=this.r,drin=RAEUME[r].scheibe!=null,frei=r=='garten'||r=='haus';
    // Schnee: in der Scheibe klein, im Freien groß
    const fl=(a=='schnee'||z.flocken)&&(drin||frei);let d='';if(fl){const V=this.sicht||[0,0,900];this.weFlocken.forEach(([u,v,g,w,p,s],i)=>{if(drin&&i>69)return;const y=drin?100+(v*220+t*w*.8)%220:-10+(v*650+t*w*1.9)%650,x=drin?76+(((u*180+Math.sin(t*.9+p)*s*.5-t*5)%180)+180)%180:V[0]-30+(((u*(V[2]+60)*1.6+Math.sin(t*.8+p)*s-t*16-V[0])%(V[2]+60))+V[2]+60)%(V[2]+60),q=drin?g*.72:g*1.4;if(frei&&x<590)return;d+=`M${r1(x-q)} ${r1(y)}a${r1(q)} ${r1(q)} 0 1 0 ${r1(2*q)} 0a${r1(q)} ${r1(q)} 0 1 0 ${r1(-2*q)} 0Z`})}
    const D=fl?d:'M0 0';setz(this.weS,'d',drin?D:'M0 0');setz(this.waF,'d',frei?D:'M0 0');
    // Nebel zieht langsam
    if(a=='nebel'){const n=drin?this.weN:frei?this.waN:null;if(n)[...n.querySelectorAll('ellipse')].forEach((e,i)=>setz(e,'transform',`translate(${r1(Math.sin(t*(.05+i*.017)+i*2)*(drin?34:150))} 0)`))}
    // Blitz: zwei kurze Schläge, selten. Wer weniger Bewegung wünscht, sieht keinen.
    let h=0;if(a=='gewitter'&&!this.ruhig&&(drin||frei)){if(!this.blitzNaechster)this.blitzNaechster=t+wuerfel(5,14);if(t>=this.blitzNaechster){this.blitzAb=t;this.blitzNaechster=t+wuerfel(16,42);setz(this.weZ,'d',this.blitzForm(wuerfel(100,228),110,wuerfel(90,130),11));const V=this.sicht||[600,0,900];setz(this.waZ,'d',this.blitzForm(klemm(V[0]+V[2]*wuerfel(.3,.9),660,RAEUME[r].b-60),0,wuerfel(200,280),26))}
      const q=t-this.blitzAb;h=q<.1?1:q<.22?.12:q<.3?.75:q<.75?.75*(1-(q-.3)/.45):0}
    if(h!==this.weHell){this.weHell=h;setz(this.weB,'opacity',(h*.7).toFixed(2));const s=h>.1?'':'none';this.weZ.style.display=drin?s:'none';this.waZ.style.display=frei?s:'none';this.weH.style.opacity=(h*.55).toFixed(2)}},
  /* Kein Garten bei Gewitter, keine Sterne ohne freien Himmel */
  mischeBeutel(){const a=this.wetterArt();return mischeVorWe.call(this).filter(n=>!(a=='gewitter'&&ORT[n]=='garten')&&!(n=='sterne'&&TRUEB.includes(a)))}
});
