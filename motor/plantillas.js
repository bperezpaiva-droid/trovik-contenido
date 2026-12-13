// Plantillas de escena de Trovik AI: cada escena del guion es {tipo, voz, cap, paso, ...parámetros}.
// Requiere base.js y piezas.js. Todo en el estilo de trovikai.com.

const PERSONAS = {
  chef:{chef:1,shirt:'#2f3e52',apron:1,skin:SK.b,beard:1,hair:'short',hairC:'#1c1712'},
  cocinera:{chef:1,shirt:'#2f3e52',apron:1,skin:SK.a,hair:'bun',hairC:'#5a3a22'},
  abogado:{suit:1,shirt:'#24344a',hair:'short',hairC:'#6b6b6b',glasses:1},
  abogada:{suit:1,shirt:'#3a2f4a',hair:'long',hairC:'#3b2a1e',tie:C.acc},
  fisio:{scrubs:1,shirt:'#2a9bb5',hair:'bun',hairC:'#5a3a22'},
  dentista:{scrubs:1,shirt:'#6b55e0',hair:'short',hairC:'#2b2118',glasses:1},
  barbero:{shirt:'#1f2a36',apron:1,hair:'short',hairC:'#111111',beard:1,skin:SK.c},
  peluquera:{shirt:'#d1551b',hair:'long',hairC:'#6a3b20'},
  mecanico:{shirt:'#3a6ea5',hair:'short',hairC:'#2b2118',skin:SK.b},
  entrenador:{shirt:'#0090b0',hair:'short',hairC:'#1c1712',skin:SK.c},
  agente:{suit:1,shirt:'#2f3e52',hair:'long',hairC:'#2b2118',tie:'#6b55e0'},
  camarero:{shirt:'#4a5c70',apron:1,hair:'curly',hairC:'#2b2118',skin:SK.b},
  tendera:{shirt:'#6b55e0',hair:'curly',hairC:'#2b2118',skin:SK.b},
  gestor:{suit:1,shirt:'#4a5c70',hair:'short',hairC:'#9a9a9a',glasses:1},
  profe:{shirt:'#3fb39a',hair:'bun',hairC:'#2b2118',glasses:1},
  cliente:{shirt:'#d1551b',hair:'short',hairC:'#3b2a1e',skin:SK.b},
};
function setBarberia(){x.fillStyle='#fff';rr(640,620,320,420,160);x.fill();x.fillStyle='#d4ebf5';rr(660,640,280,380,140);x.fill();
  x.save();rr(150,640,50,300,25);x.clip();for(let i=-2;i<14;i++){x.fillStyle=i%2?'#e5484d':'#fff';x.save();x.translate(175,640+i*30);x.rotate(-.5);x.fillRect(-60,0,120,15);x.restore();}x.restore();x.strokeStyle=C.line;x.lineWidth=3;rr(150,640,50,300,25);x.stroke();}
function setTaller(){x.fillStyle=C.bg3;rr(90,640,900,16,8);x.fill();x.strokeStyle=C.soft;x.lineWidth=10;x.lineCap='round';
  [[160,'llave'],[260,'llave'],[360,'mart']].forEach(([px])=>{x.beginPath();x.moveTo(px,660);x.lineTo(px,780);x.stroke();x.beginPath();x.arc(px,800,20,0,6.28);x.stroke();});
  x.fillStyle='#2b3440';x.beginPath();x.arc(840,1250,140,0,6.28);x.fill();x.fillStyle='#9fb3c8';x.beginPath();x.arc(840,1250,60,0,6.28);x.fill();}
function setGimnasio(){x.fillStyle=C.bg3;rr(90,980,900,14,7);x.fill();[[180,0],[330,1],[700,2],[850,0]].forEach(([px,k])=>{x.fillStyle='#4a5c70';rr(px-50,940,100,12,6);x.fill();x.fillStyle=[C.acc,C.vio,C.or][k];rr(px-62,920,22,52,6);x.fill();rr(px+40,920,22,52,6);x.fill();});
  x.fillStyle='#fff';rr(640,640,320,240,20);x.fill();icon('bolt',800,760,120,C.acc,4);}
function setTienda(){for(let r=0;r<3;r++){x.fillStyle=C.bg3;rr(90,760+r*170,900,14,7);x.fill();for(let i=0;i<7;i++){if((i+r)%3===1)continue;x.fillStyle=[C.acc,C.vio,C.or,'#3fb39a','#9fb3c8'][(i+r*2)%5];x.globalAlpha=.75;rr(120+i*125,760+r*170-90,90,90,12);x.fill();x.globalAlpha=1;}}}
function setBar(){x.fillStyle=C.bg3;rr(90,860,900,14,7);x.fill();for(let i=0;i<9;i++){const bx=130+i*95,h=110+((i*37)%50);x.fillStyle=['#3fb39a','#d1551b','#6b55e0','#0090b0'][i%4];x.globalAlpha=.7;rr(bx,860-h,40,h,10);x.fill();rr(bx+12,860-h-30,16,34,6);x.fill();x.globalAlpha=1;}}
function setInmo(){[[150,660],[420,660],[690,660]].forEach(([px,py],i)=>{x.fillStyle='#fff';rr(px,py,230,200,16);x.fill();x.fillStyle=[C.acc,C.vio,C.or][i];x.beginPath();x.moveTo(px+40,py+120);x.lineTo(px+115,py+50);x.lineTo(px+190,py+120);x.fill();x.fillRect(px+60,py+120,110,60);});}
function setAula(){x.fillStyle='#fff';rr(140,640,800,360,24);x.fill();x.strokeStyle=C.line;x.lineWidth=3;x.stroke();x.strokeStyle=C.acc;x.lineWidth=6;x.beginPath();x.moveTo(200,720);x.lineTo(520,720);x.moveTo(200,790);x.lineTo(660,790);x.moveTo(200,860);x.lineTo(420,860);x.stroke();}
const SETS={cocina:setKitchen,oficina:setOffice,clinica:setClinic,barberia:setBarberia,taller:setTaller,gimnasio:setGimnasio,tienda:setTienda,bar:setBar,inmobiliaria:setInmo,aula:setAula,vacio:()=>{}};
const DESK={cocina:'#ffffff',oficina:'#f4efe8',clinica:'#ffffff',barberia:'#f4efe8',taller:'#dbe7f4',gimnasio:'#ffffff',tienda:'#ffffff',bar:'#f4efe8',inmobiliaria:'#ffffff',aula:'#ffffff',vacio:'#ffffff'};
const ICONOS=['chat','users','shield','bolt','check','x','clock','cal','doc','arrow','spark','euro','q'];
const ic=n=>ICONOS.includes(n)?n:'chat';

const T={
 persona(s,u,d,t){const set=s.set||'vacio';(SETS[set]||SETS.vacio)();const o={...(PERSONAS[s.persona]||PERSONAS.cliente),exp:s.cara||'neutral',wave:!!s.saluda,seed:(s.persona||'').length};
   person(540,1190,1.5,o,t);desk(1420,DESK[set]||'#fff');
   (s.notas||[]).slice(0,4).forEach((n,i)=>floatNote(n,[330,790,310,780][i],[720,820,960,1040][i],u,.4+i*.35,[-.05,.06,.04,-.05][i]));
   if(s.insignia){const n=Math.min(s.insignia,Math.floor(clamp((u-.4)/2.2)*s.insignia));if(n>0)badge(n,860,640);}
   if(s.contador){const c=s.contador,p=pop(u,.6,.4);if(p>0)scaleAt(820,1300,p,()=>{card(680,1230,280,130,30);mono((c.etiqueta||'').toUpperCase(),820,1270,18,C.mute,'center');font(700,52,'SG');x.fillStyle=c.color==='verde'?C.acc:C.or;x.textAlign='center';x.fillText(String(c.valor),820,1336);x.textAlign='left';});}
   if(s.pie){const p=pop(u,.6,.45);if(p>0)scaleAt(540,1520,p,()=>{font(600,32,'IN');const w=x.measureText(s.pie.texto).width+150;card(540-w/2,1460,w,120,60);icon(ic(s.pie.icono||'check'),540-w/2+70,1520,46,C.acc,5);x.fillStyle=C.ink;x.textBaseline='middle';x.fillText(s.pie.texto,540-w/2+115,1522);});}},
 movil(s,u){const av=(s.avisos||[]).map((a,i)=>({t:.5+i*1.1,app:a.app||'WhatsApp',title:a.titulo,body:a.texto,i:ic(a.icono||'chat'),c:a.icono&&a.icono!=='chat'?C.acc:C.wa}));
   phone(560,1110,1.28,()=>lockScreen(s.dia||'',s.hora||'',av,u),true,s.piel==='b'?SK.b:SK.a);},
 chat(s,u,d){const ms=(s.mensajes||[]);const step=Math.min(1.1,(d-1)/Math.max(1,ms.length));let t0=.3;
   const msgs=ms.map((m,i)=>{const me=m.de==='negocio';const o={t:t0,me,text:m.texto};if(me&&i>0)o.typing=1;if(m.opciones){o.chips=m.opciones;o.pick=m.elegida;o.pickT=t0+.9;}t0+=step+(o.typing?.6:0);return o;});
   chat(80,700,920,820,s.nombre||'Tu negocio',msgs,u,{sub:s.sub||'responde al momento'});},
 agenda(s,u){calDay(80,720,920,(s.titulo||'HOY').toUpperCase(),(s.filas||[]).map((f,i)=>({h:f.hora,txt:f.texto,hl:!!f.nueva,t:f.nueva?.8:null,tag:f.nueva?'NUEVA':null})),u);},
 semana(s,u){card(110,640,860,760,40);eyebrow((s.titulo||'AGENDA · SEMANA').toUpperCase(),160,705,22);pill('DATOS DE EJEMPLO',930,705,15,C.mute,'right');
   ['L','M','X','J','V'].forEach((dd,i)=>{mono(dd,215+i*160,780,24,C.soft,'center');for(let k=0;k<6;k++){const idx=i*6+k;const p=P(u,.3+((idx*7)%30)*.06,.6+((idx*7)%30)*.06);
     x.fillStyle=C.bg1;rr(150+i*160,820+k*92,130,76,14);x.fill();if(p>0){x.fillStyle=[C.acc,C.vio,'#3fb39a'][idx%3];x.globalAlpha=.85;rr(150+i*160,820+k*92,130*oC(p),76,14);x.fill();x.globalAlpha=1;}}});},
 lista(s,u){const f=(s.filas||[]).slice(0,5);card(110,640,860,140+f.length*118,40);eyebrow((s.titulo||'CLIENTES').toUpperCase(),160,705,22);pill('DATOS DE EJEMPLO',930,705,15,C.mute,'right');
   f.forEach((r,i)=>{const p=P(u,.3+i*.18,.7+i*.18);if(p<=0)return;const yy=770+i*118;x.save();x.globalAlpha=clamp(p*2);x.translate((1-oC(p))*50,0);x.fillStyle=C.bg3;x.beginPath();x.arc(190,yy+46,34,0,6.28);x.fill();
     font(600,32,'IN');x.fillStyle=C.ink;x.textBaseline='middle';x.fillText(r.nombre,250,yy+32);font(500,24,'IN');x.fillStyle=C.mute;x.fillText(r.sub||'',250,yy+70);if(r.etiqueta)pill(r.etiqueta.toUpperCase(),920,yy+48,16,r.alerta?C.or:C.acc,'right');x.restore();});},
 checklist(s,u){const it=(s.items||[]).slice(0,5);card(140,660,800,160+it.length*140,40);eyebrow((s.titulo||'HOY').toUpperCase(),190,730,22);
   it.forEach((txt,i)=>{const yy=820+i*140;const p=P(u,.5+i*.5,.9+i*.5);x.fillStyle=p>0?C.acc:'#fff';x.strokeStyle=C.acc;x.lineWidth=3;rr(190,yy-30,60,60,16);x.fill();x.stroke();if(p>0)icon('check',220,yy,44,'#fff',5);
     font(600,34,'IN');x.fillStyle=C.ink;x.textBaseline='middle';x.fillText(txt,280,yy+2);if(p>0&&s.tachar!==false){x.fillStyle=rgba(C.ink,.5);x.fillRect(280,yy+2,x.measureText(txt).width*oC(p),3);}});},
 documento(s,u,d){docCard(110,640,860,700,u,{name:s.nombre||'Documento',fill:s.firma?1:oC(P(u,.2,Math.max(1.2,d-1.2))),stamp:s.sello?1.2:false});
   if(s.firma){const p=P(u,.3,1.1);x.strokeStyle=C.ink;x.lineWidth=5;x.lineCap='round';x.beginPath();for(let i=0;i<=40*p;i++){const xx=200+i*7,yy=1250+Math.sin(i*.6)*18-i*.6;i?x.lineTo(xx,yy):x.moveTo(xx,yy);}x.stroke();}
   if(s.listo){const p=pop(u,Math.max(1,d-1.4),.4);if(p>0)scaleAt(540,1420,p,()=>{x.fillStyle='#e3f4f8';x.strokeStyle='rgba(0,144,176,.4)';x.lineWidth=2;rr(170,1370,740,100,24);x.fill();x.stroke();font(600,32,'IN');x.fillStyle=C.acc;x.textAlign='center';x.textBaseline='middle';x.fillText(s.listo,540,1422);x.textAlign='left';});}},
 subir(s,u){card(110,640,860,700,40);pill('DATOS DE EJEMPLO',930,700,15,C.mute,'right');eyebrow((s.titulo||'SUBE TU ARCHIVO').toUpperCase(),160,700,22);
   x.setLineDash([16,12]);x.strokeStyle=rgba(C.acc,.5);x.lineWidth=4;rr(170,770,740,330,30);x.stroke();x.setLineDash([]);
   const f=oC(P(u,.4,1.1));x.save();x.translate(540,700+f*230);x.globalAlpha=clamp(f*3);iconBox('doc',-60,-60,120);x.restore();
   const p=P(u,1.2,2.4);if(p>0){x.fillStyle='rgba(13,27,42,.04)';rr(170,1140,740,150,24);x.fill();font(600,30,'IN');x.fillStyle=C.ink;x.textBaseline='middle';x.fillText(s.archivo||'archivo.pdf',210,1190);font(500,24,'IN');x.fillStyle=C.mute;x.fillText(s.sub||'',210,1232);
     x.fillStyle=C.bg3;rr(560,1222,300,14,7);x.fill();x.fillStyle=C.acc;rr(560,1222,300*oC(p),14,7);x.fill();}},
 sellos(s,u,d){const tot=Math.min(12,s.total||10),ll=Math.min(tot,s.llenos||7);
   phone(540,1110,1.28,()=>{const g=x.createLinearGradient(0,-376,0,376);g.addColorStop(0,'#eef4fb');g.addColorStop(1,'#dbe7f4');x.fillStyle=g;x.fillRect(-176,-376,352,752);
     font(700,24,'IN');x.fillStyle=C.ink;x.textAlign='left';x.fillText('Cartera',-150,-300);
     x.fillStyle=C.acc;rr(-156,-260,312,420,24);x.fill();font(700,24,'SG');x.fillStyle='#fff';x.fillText(s.negocio||'Tu negocio',-130,-215);font(600,20,'JB');x.textAlign='right';x.fillText(`${ll}/${tot}`,130,-215);x.textAlign='left';
     for(let i=0;i<tot;i++){const cx=-104+(i%5)*52,cy=-140+Math.floor(i/5)*62;const on=i<ll-1||(i===ll-1&&u>1);x.fillStyle=on?'#fff':'rgba(255,255,255,.25)';x.beginPath();x.arc(cx,cy,20,0,6.28);x.fill();if(on)icon('check',cx,cy,24,C.acc,4);}
     x.fillStyle='rgba(255,255,255,.95)';rr(-130,40,260,90,14);x.fill();font(600,16,'IN');x.fillStyle=C.mute;x.fillText('PREMIO',-114,70);font(700,20,'IN');x.fillStyle=C.ink;x.fillText(s.premio||'1 gratis',-114,104);
     if(s.aviso){const p=pop(u,Math.min(2,d*.5),.45);if(p>0){x.save();x.translate(0,250);x.scale(p,p);x.fillStyle='#fff';rr(-166,-58,332,116,24);x.fill();x.fillStyle=C.acc;rr(-150,-40,44,44,10);x.fill();icon('check',-128,-18,28,'#fff');font(700,20,'IN');x.fillStyle=C.ink;x.fillText(s.aviso,-94,0);x.restore();}}},true,SK.a);},
 google(s,u){card(80,640,920,820,40);x.fillStyle='#f1f4f8';rr(130,690,820,80,40);x.fill();icon('q',180,730,40,C.mute,4);font(500,30,'IN');x.fillStyle=C.ink;x.textBaseline='middle';x.fillText(s.consulta||'cerca de mí',230,732);
   pill('DATOS DE EJEMPLO',950,810,15,C.mute,'right');(s.resultados||[]).slice(0,4).forEach((r,i)=>{const p=P(u,.4+i*.25,.8+i*.25);if(p<=0)return;const yy=860+i*140;const hl=i===(s.destacado??0);x.save();x.globalAlpha=clamp(p*2);
     if(hl){x.fillStyle=rgba(C.acc,.08);rr(120,yy-10,840,120,24);x.fill();x.strokeStyle=C.acc;x.lineWidth=3;x.stroke();}
     x.fillStyle=hl?C.acc:C.bg3;x.beginPath();x.arc(185,yy+50,30,0,6.28);x.fill();font(700,26,'SG');x.fillStyle='#fff';x.textAlign='center';x.fillText(String(i+1),185,yy+52);x.textAlign='left';
     font(600,32,'IN');x.fillStyle=C.ink;x.fillText(r.nombre,240,yy+32);font(500,24,'IN');x.fillStyle=C.mute;x.fillText((r.nota?('★ '+r.nota+' · '):'')+(r.sub||''),240,yy+74);x.restore();});},
 comparar(s,u){const L=s.izq||{},R=s.der||{};[[L,80,C.or,'x'],[R,560,C.acc,'check']].forEach(([c,X,col,ik],k)=>{const p=P(u,.2+k*.5,.7+k*.5);if(p<=0)return;x.save();x.globalAlpha=clamp(p*2);x.translate(0,(1-oC(p))*50);
   const ni=Math.min(4,(c.items||[]).length);card(X,640,440,150+ni*160,36);mono((c.titulo||'').toUpperCase(),X+220,710,22,col,'center');(c.items||[]).slice(0,4).forEach((it,i)=>{const yy=820+i*160;x.fillStyle=rgba(col,.12);rr(X+30,yy-34,68,68,20);x.fill();icon(ik,X+64,yy,40,col,5);
     font(600,28,'IN');x.fillStyle=C.ink;x.textBaseline='middle';const ws=it.split(' ');let l1='',l2='';for(const w of ws){if(x.measureText((l1+' '+w).trim()).width<300&&!l2)l1=(l1+' '+w).trim();else l2=(l2+' '+w).trim();}x.fillText(l1,X+120,l2?yy-18:yy);if(l2)x.fillText(l2,X+120,yy+20);});x.restore();});},
 titular(s,u){if(s.eyebrow)eyebrow(s.eyebrow.toUpperCase(),100,700,24,'left');title(s.texto||'',100,860,s.tam||90,900,{align:'left',u});},
 sector(s,u,d){const p=pop(u,.05,.5);scaleAt(540,820,.8+.2*p,()=>{withA(clamp(p),()=>{x.fillStyle=C.ink;rr(90,700,900,220,36);x.fill();font(700,96,'SG');x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';let tt=(s.sector||'').toUpperCase();let sz=96;while(x.measureText(tt).width>820&&sz>50){sz-=4;font(700,sz,'SG');}x.fillText(tt,540,815);x.textAlign='left';});});
   if(s.texto)title(s.texto,540,1080,70,880,{align:'center',u:u-.5});},
 tarjetas(s,u){if(s.eyebrow)eyebrow(s.eyebrow.toUpperCase(),100,560,24,'left');const y=title(s.titulo||'',100,700,80,880,{align:'left',u});
   (s.items||[]).slice(0,3).forEach((it,i)=>{const p=P(u,.8+i*.25,1.3+i*.25);if(p<=0)return;const Y=Math.max(980,y+60)+i*230;x.save();x.globalAlpha=clamp(p*2);x.translate(0,(1-oC(p))*60);card(100,Y,880,200,32);iconBox(ic(it.icono),140,Y+40,84);font(600,36,'SG');x.fillStyle=C.ink;x.textBaseline='middle';x.fillText(it.titulo,256,Y+72);font(500,26,'IN');x.fillStyle=C.soft;x.fillText(it.texto||'',256,Y+126);x.restore();});},
 grafica(s,u){card(110,700,860,560,40);eyebrow((s.titulo||'').toUpperCase(),160,770,22);pill('DATOS DE EJEMPLO',930,770,15,C.mute,'right');const v=s.valores||[.4,.6,.5,.8,.7,.9];
   v.forEach((h,i)=>{const p=oC(P(u,.4+i*.1,1+i*.1));const g=x.createLinearGradient(0,1180-360*h,0,1180);g.addColorStop(0,C.logo);g.addColorStop(1,C.vio);x.fillStyle=g;const bw=640/v.length;rr(180+i*bw,1180-360*h*p,bw-24,360*h*p,12);x.fill();});
   if(s.etiquetas)s.etiquetas.forEach((l,i)=>mono(l,180+i*(640/s.etiquetas.length)+(640/s.etiquetas.length-24)/2,1215,18,C.mute,'center',1));},
 cta(s,u){ctaDM(s.palabra||'INFO',s.respuesta||'¡Hola! Te enseño cómo quedaría\nen tu negocio.',u,s.boton||'Ver cómo quedaría');logo(540,1530,44,fade(u,2.2));},
 logo(s,u){const p=pop(u,.1,.5);scaleAt(540,800,.8+.2*p,()=>logo(540,800,96,clamp(p)));mono('TROVIKAI.COM',540,930,30,C.acc,'center',6);
   if(s.texto)withA(fade(u,.7),()=>title(s.texto,540,1110,56,820,{u:u-.7}));const b=pop(u,1.4,.45);if(b>0)scaleAt(540,1330,b,()=>btn(s.boton||'Hablar por WhatsApp',540,1330,40));withA(fade(u,1.9),()=>mono('@TROVIK.AI',540,1480,24,C.mute,'center',5));},
};
const SIN_ZOOM=new Set(['persona','titular','sector','tarjetas','cta','logo','comparar']);
const SIN_CAP=new Set(['titular','tarjetas','logo','sector']);
const SAFE=.86,SAFE_Y=880;
function drawScene(s,u,d,t,i,n){bg(t,i);x.save();x.translate(540,SAFE_Y);x.scale(SAFE,SAFE);x.translate(-540,-SAFE_Y);const e=oC(P(u,0,.35));x.save();x.globalAlpha=e;x.translate(0,(1-e)*70);
  const f=T[s.tipo]||T.titular;const z=!SIN_ZOOM.has(s.tipo);
  const dib=()=>{if(s.paso)stepNum(s.paso,140,580,u);f(s,u,d,t);};
  if(z){x.translate(0,110);scaleAt(540,640,1.1,dib);}else dib();x.restore();
  if(s.cap&&!SIN_CAP.has(s.tipo))caption(s.cap,u,d,s.tipo==='cta'?380:330);x.restore();
  const ex=P(u,d-.15,d);if(ex>0&&i<n-1){x.fillStyle=rgba(C.bg,ex*.9);x.fillRect(0,0,W,H);}}
