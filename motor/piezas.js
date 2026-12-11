function setKitchen(){x.save();x.globalAlpha=.55;x.strokeStyle=rgba(C.acc,.14);x.lineWidth=3;for(let yy=620;yy<1420;yy+=90){x.beginPath();x.moveTo(60,yy);x.lineTo(1020,yy);x.stroke();}
  for(let xx=60;xx<=1020;xx+=120){x.beginPath();x.moveTo(xx,620);x.lineTo(xx,1420);x.stroke();}x.restore();
  x.fillStyle=C.bg3;rr(120,640,300,16,8);x.fill();for(const [px,r] of [[180,46],[290,36]]){x.strokeStyle=C.soft;x.lineWidth=5;x.beginPath();x.moveTo(px,656);x.lineTo(px,700);x.stroke();x.fillStyle='#9fb3c8';x.beginPath();x.arc(px,700+r,r,0,6.28);x.fill();}}
function setOffice(){x.fillStyle='#ffffff';rr(700,620,280,380,20);x.fill();x.fillStyle='#d4ebf5';rr(720,640,240,340,12);x.fill();x.strokeStyle='#fff';x.lineWidth=8;x.beginPath();x.moveTo(840,640);x.lineTo(840,980);x.moveTo(720,810);x.lineTo(960,810);x.stroke();
  x.fillStyle=C.bg3;rr(90,860,300,14,7);x.fill();const bc=['#0090b0','#6b55e0','#d1551b','#4a5c70','#9fb3c8','#0d1b2a'];bc.forEach((c,i)=>{x.fillStyle=c;rr(110+i*44,860-(110+((i*37)%40)),34,110+((i*37)%40),6);x.fill();});}
function setClinic(){x.fillStyle='#fff';rr(110,640,200,200,30);x.fill();x.strokeStyle=C.line;x.lineWidth=2;x.stroke();x.fillStyle=C.acc;rr(190,680,40,120,8);x.fill();rr(150,720,120,40,8);x.fill();
  x.fillStyle='#e7c9a9';rr(830,1180,120,120,16);x.fill();x.fillStyle='#4f9d7a';for(const [a,l] of [[-.5,150],[0,180],[.5,150],[-.9,110],[.9,110]]){x.save();x.translate(890,1180);x.rotate(a);x.beginPath();x.ellipse(0,-l/2,28,l/2,0,0,6.28);x.fill();x.restore();}}
function floatNote(txt,X,Y,u,t0,rot=0){const p=pop(u,t0,.4);if(p<=0)return;x.save();x.translate(X,Y);x.rotate(rot);x.scale(p,p);x.globalAlpha=clamp(p);font(600,28,'IN');const w=x.measureText(txt).width+90;
  card(-w/2,-38,w,76,38);x.fillStyle=C.wa;x.beginPath();x.arc(-w/2+38,0,18,0,6.28);x.fill();icon('chat',-w/2+38,0,22,'#fff',4);x.fillStyle=C.ink;x.textBaseline='middle';x.fillText(txt,-w/2+66,2);x.restore();}
function calDay(X,Y,w,title,rows,u){card(X,Y,w,120+rows.length*104,36);eyebrow(title,X+44,Y+60,22);pill('DATOS DE EJEMPLO',X+w-40,Y+60,15,C.mute,'right');
  rows.forEach((r,i)=>{const p=r.t!=null?P(u,r.t,r.t+.4):1;if(p<=0)return;const yy=Y+120+i*104;x.save();x.globalAlpha=clamp(p*2);x.translate((1-oC(p))*60,0);
    x.fillStyle=r.hl?rgba(C.acc,.1):'rgba(13,27,42,.03)';rr(X+30,yy,w-60,86,20);x.fill();if(r.hl){x.strokeStyle=C.acc;x.lineWidth=3;x.stroke();}
    font(600,34,'JB');x.fillStyle=r.hl?C.acc:C.soft;x.textBaseline='middle';x.fillText(r.h,X+60,yy+44);font(600,36,'IN');x.fillStyle=C.ink;x.fillText(r.txt,X+220,yy+44);
    if(r.tag)pill(r.tag,X+w-60,yy+44,16,C.acc,'right');x.restore();});}
function docCard(X,Y,w,h,u,{name='Contestación a la demanda',fill=1,stamp=false}={}){card(X,Y,w,h,36);iconBox('doc',X+40,Y+40,80);font(600,32,'IN');x.fillStyle=C.ink;x.textBaseline='middle';x.fillText(name,X+144,Y+66);
  mono('JUZGADO DE LO SOCIAL Nº 4',X+144,Y+104,16,C.mute,'left',2);const n=9;for(let i=0;i<n;i++){const p=clamp(fill*n-i);if(p<=0)break;const lw=(w-120)*(i%4===3?.55:.95)*p;x.fillStyle=i===0?rgba(C.ink,.7):rgba(C.ink,.12);rr(X+60,Y+180+i*46,lw,18,9);x.fill();}
  if(stamp){const p=pop(u,stamp,.45);if(p>0){x.save();x.translate(X+w-150,Y+h-120);x.rotate(-.12);x.scale(p,p);x.strokeStyle=C.acc;x.lineWidth=6;x.beginPath();x.arc(0,0,74,0,6.28);x.stroke();icon('check',0,0,90,C.acc,5);x.restore();}}}

function heroCard(X,Y,w,h,label,u,t0,inner){const p=P(u,t0,t0+.5);if(p<=0)return;x.save();x.globalAlpha=clamp(p*2);x.translate((1-oC(p))*120,0);card(X,Y,w,h,32);mono(label,X+36,Y+48,17,C.mute,'left',3);pill('DATOS DE EJEMPLO',X+w-30,Y+48,13,C.mute,'right');inner(X,Y,w,h);x.restore();}
