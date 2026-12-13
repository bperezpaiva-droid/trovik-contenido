// Motor común Trovik AI — estética de trovikai.com
const C={bg:'#eef4fb',bg1:'#e6eef8',bg3:'#dbe7f4',card:'#ffffff',ink:'#0d1b2a',soft:'#4a5c70',mute:'#7a8b9d',
  acc:'#0090b0',logo:'#0e9fc2',or:'#d1551b',vio:'#6b55e0',wa:'#25D366',line:'rgba(13,27,42,0.12)',red:'#e5484d'};
let W=1080,H=1920;
const cv=document.getElementById('c'),x=cv.getContext('2d');
function setSize(w,h){W=w;H=h;cv.width=w;cv.height=h;}
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const P=(t,a,b)=>clamp((t-a)/(b-a));
const oC=p=>1-Math.pow(1-p,3);
const ioC=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const oB=p=>{const c1=1.7,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)};
function rgba(hex,a){const n=parseInt(hex.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`}
function rr(X,Y,w,h,r){x.beginPath();x.roundRect(X,Y,w,h,r);}
function pop(u,t0,d=.4){return oB(P(u,t0,t0+d));}
function fade(u,t0,d=.3){return oC(P(u,t0,t0+d));}
function withA(a,fn){if(a<=0)return;x.save();x.globalAlpha*=a;fn();x.restore();}
function scaleAt(cx,cy,s,fn){x.save();x.translate(cx,cy);x.scale(s,s);x.translate(-cx,-cy);fn();x.restore();}

// ---------- fondo con manchas suaves (como el hero de la web) ----------
function bg(t=0,v=0){x.fillStyle=C.bg;x.fillRect(0,0,W,H);
  const blobs=[[W*.82+Math.sin(t*.4+v)*40,H*.18+Math.cos(t*.3)*30,W*.62,C.logo,.20],
               [W*.12+Math.cos(t*.35+v)*40,H*.55+Math.sin(t*.25)*40,W*.6,C.vio,.12],
               [W*.7,H*.95,W*.55,C.logo,.12]];
  for(const [bx,by,r,c,a] of blobs){const g=x.createRadialGradient(bx,by,0,bx,by,r);g.addColorStop(0,rgba(c,a));g.addColorStop(1,rgba(c,0));x.fillStyle=g;x.fillRect(0,0,W,H);}
}
// ---------- texto ----------
function font(w,s,f='SG'){x.font=`${w} ${s}px ${f}`;}
function mono(txt,X,Y,size,color=C.acc,align='left',ls=3){x.save();font(500,size,'JB');x.letterSpacing=ls+'px';x.fillStyle=color;x.textAlign=align;x.textBaseline='middle';x.fillText(txt,X,Y);x.restore();}
function eyebrow(txt,X,Y,size=26,align='left',color=C.acc){x.save();font(500,size,'JB');x.letterSpacing='4px';const w=x.measureText(txt).width;
  let sx=align==='center'?X-(w+size)/2:X;x.fillStyle=color;x.beginPath();x.arc(sx+size*.25,Y,size*.22,0,6.28);x.fill();
  x.textBaseline='middle';x.textAlign='left';x.fillText(txt,sx+size*.8,Y);x.restore();}
// parse "texto *clave* más" -> [{w,k}]
function words(s){const out=[];let k=false;for(const tok of s.split(/(\*[^*]+\*)/)){if(!tok)continue;const key=tok.startsWith('*');
  for(const w of tok.replace(/\*/g,'').split(' ')){if(w)out.push({w,k:key});}}return out;}
function wrap(ws,maxW,size,weight=600){font(weight,size);const sp=x.measureText(' ').width;const lines=[[]];let lw=0;
  for(const o of ws){if(/^[,.;:!?…»”]+$/.test(o.w)&&lines.at(-1).length){const pv=lines.at(-1).at(-1);const tw=x.measureText(o.w).width;pv.tail=(pv.tail||'')+o.w;pv.tw=(pv.tw||0)+tw;pv.ww+=tw;lw+=tw;continue;}
    const w=x.measureText(o.w).width+(o.k&&o.pad?36:0);if(lw+w>maxW&&lines.at(-1).length){lines.push([]);lw=0;}lines.at(-1).push({...o,ww:w});lw+=w+sp;}
  return {lines,sp};}
// titular de bloque, palabras clave en acento. align center/left
function title(s,X,Y,size,maxW,{align='center',u=99,color=C.ink,kc=C.acc,lh=1.08,weight=600,stagger=.05}={}){
  const ws=words(s);let {lines,sp}=wrap(ws,maxW,size,weight);
  while(lines.length>4&&size>30){size*=.92;({lines,sp}=wrap(ws,maxW,size,weight));}
  font(weight,size);x.textBaseline='alphabetic';let i=0;
  lines.forEach((ln,li)=>{const lw=ln.reduce((s,o)=>s+o.ww,0)+sp*(ln.length-1);let cx=align==='center'?X-lw/2:X;const y=Y+li*size*lh;
    for(const o of ln){const p=P(u,i*stagger,i*stagger+.35);i++;if(p>0){x.save();x.globalAlpha*=clamp(p*2);x.fillStyle=o.k?kc:color;x.fillText(o.w,cx,y+(1-oC(p))*24);if(o.tail){x.fillStyle=color;x.fillText(o.tail,cx+o.ww-o.tw,y+(1-oC(p))*24);}x.restore();}cx+=o.ww+sp;}});
  return Y+lines.length*size*lh;}
// subtítulo estilo tapcard: palabra a palabra, la clave en caja
function caption(s,u,d,Y=300,size=70){const ws=words(s).map(o=>({...o,pad:1}));font(600,size);const {lines,sp}=wrap(ws,880,size,600);
  const rate=Math.min(.2,(d*.6)/ws.length);font(600,size);x.textBaseline='middle';let i=0;
  const outA=1-P(u,d-.18,d);
  lines.forEach((ln,li)=>{const lw=ln.reduce((s,o)=>s+o.ww,0)+sp*(ln.length-1);let cx=540-lw/2;const y=Y+li*size*1.22;
    for(const o of ln){const t0=i*rate;const p=P(u,t0,t0+.22);i++;
      if(p>0){x.save();x.globalAlpha=clamp(p*2)*outA;const s=.85+.15*oB(p);x.translate(cx+o.ww/2,y);x.scale(s,s);
        const tw=o.tw||0,kw=o.ww-tw;x.textAlign='center';
        if(o.k){x.fillStyle=rgba(C.acc,.12);rr(-o.ww/2+4,-size*.62,kw-8,size*1.24,16);x.fill();x.strokeStyle=C.acc;x.lineWidth=3;x.stroke();x.fillStyle=C.acc;}
        else x.fillStyle=C.ink;
        x.fillText(o.w,-o.ww/2+kw/2,2);if(o.tail){x.fillStyle=C.ink;x.textAlign='left';x.fillText(o.tail,-o.ww/2+kw-(o.k?6:0),2);}x.restore();}
      cx+=o.ww+sp;}});}
// ---------- piezas de la web ----------
function card(X,Y,w,h,r=36,fill=C.card){x.save();x.shadowColor='rgba(13,27,42,.16)';x.shadowBlur=60;x.shadowOffsetY=30;x.fillStyle=fill;rr(X,Y,w,h,r);x.fill();x.restore();
  x.save();x.strokeStyle=C.line;x.lineWidth=2;rr(X,Y,w,h,r);x.stroke();x.restore();}
function pill(txt,X,Y,size=18,color=C.mute,align='left'){x.save();font(500,size,'JB');x.letterSpacing='2px';const w=x.measureText(txt).width+size*1.6,h=size*1.9;
  const sx=align==='right'?X-w:align==='center'?X-w/2:X;x.strokeStyle=C.line;x.lineWidth=2;rr(sx,Y-h/2,w,h,h/2);x.stroke();
  x.fillStyle=color;x.textBaseline='middle';x.fillText(txt,sx+size*.8,Y+1);x.restore();return w;}
function btn(txt,cx,cy,size=34,fill=C.acc){x.save();font(600,size,'IN');const w=x.measureText(txt).width+size*2.2,h=size*2.3;
  x.shadowColor=rgba(fill,.35);x.shadowBlur=40;x.shadowOffsetY=20;x.fillStyle=fill;rr(cx-w/2,cy-h/2,w,h,h/2);x.fill();x.shadowColor='transparent';
  x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,cx,cy+1);x.restore();}
function logoIcon(X,Y,s){x.save();x.fillStyle=C.ink;rr(X,Y,s,s,s*.22);x.fill();const g=x.createLinearGradient(X,Y,X+s,Y+s);g.addColorStop(0,'#38c6e6');g.addColorStop(1,'#f08a4b');
  x.fillStyle=g;x.fillRect(X+s*.22,Y+s*.24,s*.56,s*.13);x.fillRect(X+s*.43,Y+s*.24,s*.14,s*.54);x.restore();}
function logo(cx,cy,size,a=1,align='center'){withA(a,()=>{font(600,size);x.textBaseline='middle';const w1=x.measureText('Trovik ').width,w2=x.measureText('AI').width;
  const ic=size*1.15,gap=size*.4,tot=ic+gap+w1+w2;const X=align==='center'?cx-tot/2:cx;logoIcon(X,cy-ic/2,ic);
  x.fillStyle=C.ink;x.textAlign='left';x.fillText('Trovik',X+ic+gap,cy);x.fillStyle=C.logo;x.fillText('AI',X+ic+gap+w1,cy);});}
function icon(name,cx,cy,s,color=C.acc,lw=0){x.save();x.translate(cx,cy);x.scale(s/48,s/48);x.strokeStyle=color;x.fillStyle=color;x.lineWidth=lw||3.2;x.lineCap='round';x.lineJoin='round';x.beginPath();
  if(name==='chat'){x.roundRect(-18,-16,36,26,6);x.moveTo(-8,10);x.lineTo(-12,18);x.lineTo(0,10);x.stroke();for(const d of[-8,0,8]){x.beginPath();x.arc(d,-3,2,0,6.28);x.fill();}}
  else if(name==='users'){x.arc(-6,-8,7,0,6.28);x.moveTo(-20,16);x.quadraticCurveTo(-6,-2,8,16);x.moveTo(14,-14);x.arc(10,-8,6,-1.5,1.6);x.moveTo(14,2);x.quadraticCurveTo(20,6,22,14);x.stroke();}
  else if(name==='shield'){x.moveTo(0,-20);x.lineTo(16,-13);x.lineTo(16,0);x.quadraticCurveTo(14,14,0,20);x.quadraticCurveTo(-14,14,-16,0);x.lineTo(-16,-13);x.closePath();x.moveTo(-7,0);x.lineTo(-2,5);x.lineTo(8,-6);x.stroke();}
  else if(name==='bolt'){x.moveTo(3,-20);x.lineTo(-12,3);x.lineTo(0,3);x.lineTo(-3,20);x.lineTo(12,-3);x.lineTo(0,-3);x.closePath();x.stroke();}
  else if(name==='check'){x.moveTo(-12,0);x.lineTo(-4,8);x.lineTo(13,-9);x.stroke();}
  else if(name==='x'){x.moveTo(-10,-10);x.lineTo(10,10);x.moveTo(10,-10);x.lineTo(-10,10);x.stroke();}
  else if(name==='clock'){x.arc(0,0,18,0,6.28);x.moveTo(0,-10);x.lineTo(0,0);x.lineTo(8,5);x.stroke();}
  else if(name==='cal'){x.roundRect(-17,-14,34,32,5);x.moveTo(-17,-4);x.lineTo(17,-4);x.moveTo(-8,-20);x.lineTo(-8,-10);x.moveTo(8,-20);x.lineTo(8,-10);x.stroke();}
  else if(name==='doc'){x.moveTo(-13,-19);x.lineTo(5,-19);x.lineTo(14,-10);x.lineTo(14,19);x.lineTo(-13,19);x.closePath();x.moveTo(-6,-2);x.lineTo(7,-2);x.moveTo(-6,6);x.lineTo(7,6);x.stroke();}
  else if(name==='arrow'){x.moveTo(-16,0);x.lineTo(16,0);x.moveTo(6,-10);x.lineTo(16,0);x.lineTo(6,10);x.stroke();}
  else if(name==='spark'){x.moveTo(-2,-20);x.quadraticCurveTo(0,-2,18,0);x.quadraticCurveTo(0,2,-2,20);x.quadraticCurveTo(-4,2,-20,0);x.quadraticCurveTo(-4,-2,-2,-20);x.closePath();x.stroke();x.beginPath();x.moveTo(15,-18);x.lineTo(15,-10);x.moveTo(11,-14);x.lineTo(19,-14);x.stroke();}
  else if(name==='euro'){x.arc(4,0,15,.9,-.9+6.28);x.moveTo(-16,-4);x.lineTo(4,-4);x.moveTo(-16,5);x.lineTo(2,5);x.stroke();}
  else if(name==='q'){x.arc(0,-6,10,Math.PI,.4);x.quadraticCurveTo(0,4,0,8);x.stroke();x.beginPath();x.arc(0,17,2.4,0,6.28);x.fill();}
  x.restore();}
function iconBox(name,X,Y,s=84,color=C.acc){x.save();x.fillStyle=rgba(color,.1);rr(X,Y,s,s,s*.28);x.fill();x.restore();icon(name,X+s/2,Y+s/2,s*.62,color);}
// ---------- personaje plano (medio cuerpo) ----------
const SK={a:'#f2c7a5',b:'#d9a07a',c:'#a8714f'};
function person(cx,cy,s,o={},t=0){const sk=o.skin||SK.a;x.save();x.translate(cx,cy);x.scale(s,s);
  const br=1+Math.sin(t*2.2)*.008;x.scale(1,br);
  // torso
  x.fillStyle=o.shirt||'#3a6ea5';x.beginPath();x.moveTo(-170,260);x.bezierCurveTo(-170,40,-120,0,-60,-6);x.lineTo(60,-6);x.bezierCurveTo(120,0,170,40,170,260);x.closePath();x.fill();
  if(o.apron){x.fillStyle='#ffffff';x.beginPath();x.moveTo(-80,260);x.lineTo(-80,40);x.quadraticCurveTo(0,20,80,40);x.lineTo(80,260);x.fill();x.strokeStyle='#ffffff';x.lineWidth=10;x.beginPath();x.moveTo(-60,40);x.lineTo(-30,-4);x.moveTo(60,40);x.lineTo(30,-4);x.stroke();}
  if(o.suit){x.fillStyle='#f4f7fb';x.beginPath();x.moveTo(-34,-6);x.lineTo(0,90);x.lineTo(34,-6);x.fill();x.fillStyle=o.tie||C.or;x.beginPath();x.moveTo(-9,10);x.lineTo(9,10);x.lineTo(12,80);x.lineTo(0,96);x.lineTo(-12,80);x.fill();
    x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.moveTo(-60,-6);x.lineTo(0,110);x.lineTo(-20,140);x.lineTo(-90,10);x.fill();x.beginPath();x.moveTo(60,-6);x.lineTo(0,110);x.lineTo(20,140);x.lineTo(90,10);x.fill();}
  if(o.scrubs){x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.moveTo(-40,-6);x.lineTo(0,60);x.lineTo(40,-6);x.fill();x.fillStyle=o.shirt||C.acc;x.beginPath();x.moveTo(-28,-6);x.lineTo(0,44);x.lineTo(28,-6);x.fill();}
  // cuello
  x.fillStyle=sk;rr(-28,-60,56,70,20);x.fill();x.fillStyle='rgba(0,0,0,.08)';rr(-28,-20,56,20,8);x.fill();
  // cabeza
  const hy=-150;x.save();x.translate(0,hy);x.rotate((o.tilt||0));
  x.fillStyle=sk;x.beginPath();x.ellipse(-86,10,18,26,0,0,6.28);x.ellipse(86,10,18,26,0,0,6.28);x.fill();
  x.beginPath();x.ellipse(0,0,86,100,0,0,6.28);x.fill();
  const hc=o.hairC||'#2b2118';x.fillStyle=hc;
  if(o.hair==='short'){x.beginPath();x.moveTo(-88,-4);x.bezierCurveTo(-96,-120,96,-130,88,-4);x.bezierCurveTo(80,-50,40,-62,0,-60);x.bezierCurveTo(-40,-62,-80,-50,-88,-4);x.fill();}
  if(o.hair==='bun'){x.beginPath();x.moveTo(-90,10);x.bezierCurveTo(-100,-120,100,-120,90,10);x.bezierCurveTo(86,-50,30,-58,-10,-50);x.bezierCurveTo(-60,-46,-84,-30,-90,10);x.fill();x.beginPath();x.arc(0,-108,38,0,6.28);x.fill();}
  if(o.hair==='long'){x.beginPath();x.moveTo(-92,120);x.bezierCurveTo(-120,-140,120,-140,92,120);x.lineTo(70,120);x.bezierCurveTo(80,0,60,-50,0,-56);x.bezierCurveTo(-60,-50,-80,0,-70,120);x.fill();}
  if(o.hair==='curly'){for(let i=0;i<9;i++){const a=Math.PI+.15+i*(Math.PI-.3)/8;x.beginPath();x.arc(Math.cos(a)*78,Math.sin(a)*90-8,34,0,6.28);x.fill();}}
  if(o.chef){x.fillStyle='#fff';x.strokeStyle=C.line;x.lineWidth=3;rr(-80,-150,160,80,14);x.fill();x.stroke();x.beginPath();x.arc(-46,-150,40,0,6.28);x.arc(0,-168,46,0,6.28);x.arc(46,-150,40,0,6.28);x.fill();x.beginPath();x.arc(0,-168,46,Math.PI*1.05,Math.PI*1.95);x.stroke();}
  if(o.beard){x.fillStyle=hc;x.beginPath();x.moveTo(-84,10);x.bezierCurveTo(-80,110,80,110,84,10);x.bezierCurveTo(60,50,30,46,0,48);x.bezierCurveTo(-30,46,-60,50,-84,10);x.fill();}
  // cara
  const e=o.exp||'neutral';const blink=((t*1.3+(o.seed||0))%3.4)>3.28;const lx=o.look||0;
  x.fillStyle=C.ink;x.strokeStyle=C.ink;x.lineCap='round';x.lineWidth=6;
  if(blink){x.beginPath();x.moveTo(-42+lx,0);x.lineTo(-22+lx,0);x.moveTo(22+lx,0);x.lineTo(42+lx,0);x.stroke();}
  else if(e==='happy'){x.lineWidth=7;x.beginPath();x.arc(-32+lx,6,12,Math.PI+.3,-.3);x.moveTo(44+lx,6);x.arc(32+lx,6,12,Math.PI+.3,-.3);x.stroke();}
  else{const r=e==='wow'?11:9;x.beginPath();x.arc(-32+lx,0,r,0,6.28);x.arc(32+lx,0,r,0,6.28);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-29+lx,-3,3,0,6.28);x.arc(35+lx,-3,3,0,6.28);x.fill();x.fillStyle=C.ink;}
  x.lineWidth=6;x.beginPath();
  if(e==='stress'){x.moveTo(-50,-30);x.lineTo(-18,-22);x.moveTo(50,-30);x.lineTo(18,-22);}else{x.moveTo(-48,-30);x.quadraticCurveTo(-32,-38,-18,-30);x.moveTo(48,-30);x.quadraticCurveTo(32,-38,18,-30);}x.stroke();
  if(o.glasses){x.lineWidth=5;x.beginPath();x.roundRect(-58+lx,-20,48,38,12);x.roundRect(10+lx,-20,48,38,12);x.moveTo(-10+lx,-4);x.lineTo(10+lx,-4);x.stroke();}
  x.lineWidth=6;x.beginPath();
  if(e==='happy'){x.fillStyle='#fff';x.moveTo(-26,40);x.quadraticCurveTo(0,72,26,40);x.closePath();x.fill();x.stroke();}
  else if(e==='stress'){x.moveTo(-22,52);x.quadraticCurveTo(-11,42,0,52);x.quadraticCurveTo(11,62,22,52);x.stroke();}
  else if(e==='wow'){x.ellipse(0,52,12,16,0,0,6.28);x.fill();}
  else{x.moveTo(-18,48);x.quadraticCurveTo(0,58,18,48);x.stroke();}
  x.fillStyle='rgba(229,72,77,.18)';x.beginPath();x.ellipse(-54,30,16,10,0,0,6.28);x.ellipse(54,30,16,10,0,0,6.28);x.fill();
  if(e==='stress'){const d=(t*.8)%1;x.save();x.translate(92,-50+d*60);x.globalAlpha=1-d*.7;x.fillStyle='#7cc7e8';x.beginPath();x.moveTo(0,-18);x.quadraticCurveTo(14,4,0,12);x.quadraticCurveTo(-14,4,0,-18);x.fill();x.restore();}
  x.restore();
  // brazo levantado (saludo / ok)
  if(o.wave){const a=Math.sin(t*6)*.25;x.save();x.translate(150,70);x.rotate(.45+a);x.fillStyle=o.shirt||'#3a6ea5';rr(-30,-210,60,220,30);x.fill();x.fillStyle=sk;x.beginPath();x.arc(0,-218,34,0,6.28);x.fill();x.restore();}
  x.restore();}
// mesa / mostrador delante del personaje
function desk(Y,color='#ffffff',h=600){x.save();x.shadowColor='rgba(13,27,42,.10)';x.shadowBlur=40;x.shadowOffsetY=-6;x.fillStyle=color;x.fillRect(-600,Y,W+1200,h+800);x.restore();x.fillStyle=C.line;x.fillRect(-600,Y,W+1200,3);}
// ---------- móvil ----------
function phone(cx,cy,s,draw,hand=true,sk=SK.a){x.save();x.translate(cx,cy);x.scale(s,s);
  if(hand){x.fillStyle=sk;rr(-210,90,130,330,60);x.fill();}
  x.save();x.shadowColor='rgba(13,27,42,.35)';x.shadowBlur=60;x.shadowOffsetY=30;x.fillStyle='#10161f';rr(-190,-390,380,780,64);x.fill();x.restore();
  x.save();rr(-176,-376,352,752,52);x.clip();draw();x.restore();
  x.fillStyle='#10161f';rr(-50,-366,100,28,14);x.fill();
  if(hand){x.fillStyle=sk;for(let i=0;i<4;i++){rr(150,-40+i*78,70,62,30);x.fill();}rr(-230,170,90,60,30);x.fill();}
  x.restore();}
function lockScreen(day,time,notifs=[],u=99){const g=x.createLinearGradient(0,-376,0,376);g.addColorStop(0,'#0f3d52');g.addColorStop(1,'#0d1b2a');x.fillStyle=g;x.fillRect(-176,-376,352,752);
  x.fillStyle='rgba(255,255,255,.75)';font(500,20,'IN');x.textAlign='center';x.fillText(day,0,-270);x.fillStyle='#fff';font(600,96,'SG');x.fillText(time,0,-180);
  notifs.forEach((n,i)=>{const p=pop(u,n.t||0,.45);if(p<=0)return;x.save();x.translate(0,-80+i*128);x.scale(p,p);x.globalAlpha=clamp(p);
    x.fillStyle='rgba(255,255,255,.94)';rr(-166,-58,332,120,24);x.fill();x.fillStyle=n.c||C.wa;rr(-150,-40,44,44,10);x.fill();icon(n.i||'chat',-128,-18,28,'#fff');
    x.textAlign='left';x.fillStyle=C.mute;font(500,16,'IN');x.fillText(n.app||'WhatsApp',-94,-28);x.textAlign='right';x.fillText('ahora',150,-28);x.textAlign='left';
    const fit=(t,w,s,b)=>{let z=s;font(b,z,'IN');while(x.measureText(t).width>w&&z>13){z--;font(b,z,'IN');}return z;};x.fillStyle=C.ink;fit(n.title,236,22,700);x.fillText(n.title,-94,2);fit(n.body,236,20,500);x.fillStyle=C.soft;x.fillText(n.body,-94,34);x.restore();});
  x.textAlign='left';}
// ---------- chat ----------
function chat(X,Y,w,h,name,msgs,u,{sub='en línea',avatar=C.acc,botName}={}){card(X,Y,w,h,40);x.save();rr(X,Y,w,h,40);x.clip();
  x.fillStyle=rgba(C.acc,.06);x.fillRect(X,Y,w,110);x.fillStyle=C.line;x.fillRect(X,Y+110,w,2);
  x.fillStyle=avatar;x.beginPath();x.arc(X+64,Y+55,30,0,6.28);x.fill();x.fillStyle='#fff';font(700,26,'SG');x.textAlign='center';x.textBaseline='middle';x.fillText(name[0],X+64,Y+57);
  x.textAlign='left';x.fillStyle=C.ink;font(600,30,'IN');x.fillText(name,X+112,Y+42);x.fillStyle=C.acc;font(500,22,'IN');x.fillText(sub,X+112,Y+76);
  let yy=Y+150;
  for(const m of msgs){const p=P(u,m.t,m.t+.3);if(p<=0)break;font(500,34,'IN');const maxW=w*.7;const ls=[];let cur='';
    for(const wd of m.text.split(' ')){const tt=cur?cur+' '+wd:wd;if(x.measureText(tt).width>maxW&&cur){ls.push(cur);cur=wd;}else cur=tt;}ls.push(cur);
    const bw=Math.max(...ls.map(l=>x.measureText(l).width))+48,bh=ls.length*46+38;const me=m.me;const bx=me?X+w-36-bw:X+36;
    const typing=m.typing&&u<m.t+.9;
    x.save();x.globalAlpha=clamp(p*2);x.translate(0,(1-oC(p))*20);
    if(typing){x.fillStyle='#fff';x.strokeStyle=C.line;x.lineWidth=2;rr(bx,yy,110,64,26);x.fill();x.stroke();for(let k=0;k<3;k++){x.fillStyle=rgba(C.mute,.5+.5*Math.max(0,Math.sin(u*8-k)));x.beginPath();x.arc(bx+32+k*23,yy+32,7,0,6.28);x.fill();}x.restore();yy+=84;break;}
    x.fillStyle=me?'#d6f0f6':'#ffffff';x.strokeStyle=me?'rgba(0,144,176,.25)':C.line;x.lineWidth=2;rr(bx,yy,bw,bh,26);x.fill();x.stroke();
    x.fillStyle=C.ink;x.textBaseline='top';ls.forEach((l,i)=>x.fillText(l,bx+24,yy+20+i*46));
    if(m.chips){let cxp=bx;const cy=yy+bh+14;font(600,26,'IN');for(const c of m.chips){const cw=x.measureText(c).width+40;x.fillStyle=c===m.pick&&u>m.pickT?C.acc:'#fff';x.strokeStyle=C.acc;x.lineWidth=2;rr(cxp,cy,cw,54,27);x.fill();x.stroke();x.fillStyle=c===m.pick&&u>m.pickT?'#fff':C.acc;x.textBaseline='middle';x.fillText(c,cxp+20,cy+28);cxp+=cw+12;}yy+=68;}
    x.restore();yy+=bh+22;}
  x.restore();x.textBaseline='alphabetic';}
// ---------- número de paso ----------
function stepNum(n,X,Y,u,size=170){const p=pop(u,0,.45);if(p<=0)return;x.save();x.translate(X,Y);x.scale(p,p);font(700,size,'SG');x.textAlign='center';x.textBaseline='middle';
  const g=x.createLinearGradient(0,-size/2,0,size/2);g.addColorStop(0,C.logo);g.addColorStop(1,C.vio);x.fillStyle=rgba(C.ink,.08);x.fillText(String(n),6,10);x.fillStyle=g;x.fillText(String(n),0,0);x.restore();}
function badge(n,X,Y,s=1){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=C.red;x.beginPath();x.arc(0,0,34,0,6.28);x.fill();x.fillStyle='#fff';font(700,32,'IN');x.textAlign='center';x.textBaseline='middle';x.fillText(String(n),0,2);x.restore();}
// ---------- cierre: comentario + DM ----------
function ctaDM(word,reply,u,bt='Ver cómo quedaría'){const p1=pop(u,.1,.5);withA(clamp(p1),()=>{scaleAt(540,820,.9+.1*p1,()=>{card(110,700,860,230,36);
  x.fillStyle=C.bg3;x.beginPath();x.arc(190,790,40,0,6.28);x.fill();x.fillStyle=C.ink;font(600,28,'IN');x.fillText('tu_negocio',250,780);
  const typed=word.slice(0,Math.floor(clamp((u-.5)/.6)*word.length));x.fillStyle=C.ink;font(700,46,'SG');x.fillText(typed+(u<1.3&&Math.sin(u*14)>0?'|':''),250,840);
  mono('COMENTARIO',930,750,18,C.mute,'right');});});
  const p2=pop(u,1.5,.5);withA(clamp(p2),()=>{scaleAt(540,1180,.9+.1*p2,()=>{card(110,1000,860,400,36);x.fillStyle=C.ink;x.beginPath();x.arc(190,1080,40,0,6.28);x.fill();logoIcon(166,1056,48);
    x.fillStyle=C.ink;font(600,28,'IN');x.fillText('trovik.ai',250,1072);x.fillStyle=C.acc;font(500,22,'IN');x.fillText('Mensaje directo',250,1104);
    font(500,36,'IN');x.fillStyle=C.ink;const ls=reply.split('\n');ls.forEach((l,i)=>x.fillText(l,160,1170+i*50));
    btn(bt,540,1340,28);});});}
