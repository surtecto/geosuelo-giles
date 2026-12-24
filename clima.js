/* Clima: gráficos por día, mes y año, y vientos animados sobre el mapa. Datos en clima.json */
(()=>{
const {$,$$,el,h,nf,tx,tabla,MES,ETP,tip}=window.GEO;
const LARGO=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DM=[31,28,31,30,31,30,31,31,30,31,30,31],INI=DM.map((_,i)=>DM.slice(0,i).reduce((a,b)=>a+b,0));
const R8=['N','NE','E','SE','S','SO','O','NO'],N8=['norte','noreste','este','sudeste','sur','sudoeste','oeste','noroeste'];
const EST=[['Verano',[11,0,1]],['Otoño',[2,3,4]],['Invierno',[5,6,7]],['Primavera',[8,9,10]]];
const CAL='#D2452A',FRI='#3B7BD0',quieto=matchMedia('(prefers-reduced-motion:reduce)');
const S={est:'j',anD:2022,anL:1988,hor:0,ven:12,per:0,viento:-1}; /* per: 0 el año, 1 a 12 los meses, 13 a 16 las estaciones */
let D=null;
const meses=p=>p===0?LARGO.map((_,i)=>i):p<13?[p-1]:EST[p-13][1];
const nomP=p=>p===0?'Todo el año':p<13?LARGO[p-1][0].toUpperCase()+LARGO[p-1].slice(1):EST[p-13][0];
const fecha=i=>{let m=11;while(INI[m]>i)m--;return`${i-INI[m]+1} de ${LARGO[m]}`};
const pct=v=>nf(v,v<10?1:0)+'\u00a0%';
const mezcla=(d,mx)=>{const t=Math.max(-1,Math.min(1,d/mx)),c=t>0?[210,69,42]:[59,123,208],g=[168,170,178],k=Math.abs(t);return`rgb(${g.map((v,i)=>Math.round(v+(c[i]-v)*k))})`};
const ancho=()=>{const s=$('#gDia');return Math.max(300,s.clientWidth||620)};
const cuadro=(q,H)=>{const s=$(q),W=ancho();s.replaceChildren();s.setAttribute('viewBox',`0 0 ${W} ${H}`);return[s,W]};
const muestra=(v,t)=>{tip.textContent=t;tip.style.display='block';tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-8,v.clientX+14))+'px';tip.style.top=Math.max(6,v.clientY-tip.offsetHeight-14)+'px'};
/* un solo receptor por gráfico: la guía sigue al dedo o al mouse */
const lector=(s,W,H,x0,x1,n,x,txt,elige)=>{const g=el('line',{y1:0,y2:H-22,class:'guia'},s),r=el('rect',{x:x0,y:0,width:x1-x0,height:H,fill:'transparent'},s);const cual=v=>{const b=s.getBoundingClientRect();return Math.max(0,Math.min(n-1,Math.floor(((v.clientX-b.left)/b.width*W-x0)/(x1-x0)*n)))};const va=v=>{const i=cual(v);g.setAttribute('x1',x(i));g.setAttribute('x2',x(i));g.style.display='block';const t=txt(i);if(t)muestra(v,t)};r.addEventListener('pointermove',va);r.addEventListener('pointerdown',va);r.addEventListener('pointerleave',()=>{g.style.display='none';tip.style.display='none'});if(elige)r.addEventListener('click',v=>elige(cual(v)))};
const ejeMes=(s,W,H,x)=>MES.forEach((m,i)=>tx(s,x(i),H-6,W<460?m[0].toUpperCase():m,{'text-anchor':'middle'}));
const banda=(s,x0,st,H)=>{if(S.per)meses(S.per).forEach(m=>el('rect',{x:x0+st*m,y:0,width:st,height:H-22,class:'mes'},s))};

/* temperatura de cada día */
const lee=(e,k,a,i)=>{const c=D[e][k].charCodeAt((a-2001)*365+i);return c===126?null:(c-35)/1.5-12};
const dias=()=>{const H=290,[s,W]=cuadro('#gDia',H),e=D[S.est],x0=36,w=W-x0-4,X=i=>x0+(i+.5)*w/365,y=v=>H-24-(v+10)/54*(H-34);
 banda(s,x0,w/12,H);
 for(const v of[-10,0,10,20,30,40]){el('line',{x1:x0,x2:W-4,y1:y(v),y2:y(v),class:'eje',style:v===0?'stroke:var(--ink-2)':''},s);tx(s,x0-6,y(v)+4,v+'°',{'text-anchor':'end'})}
 const area=(a,b,o)=>el('path',{d:'M'+a.map((v,i)=>X(i).toFixed(1)+' '+y(v).toFixed(1)).join('L')+'L'+b.map((v,i)=>X(i).toFixed(1)+' '+y(v).toFixed(1)).reverse().join('L')+'z',fill:'var(--c1)','fill-opacity':o},s);
 area(e.rx,e.rn,.14);area(e.nx,e.nn,.3);
 let c='',f='',cal=0,hel=0,mx=[-99],mn=[99],n=0;
 for(let i=0;i<365;i++){const a=lee(S.est,'dx',S.anD,i),b=lee(S.est,'dn',S.anD,i);if(a==null||b==null)continue;n++;const q=`M${X(i).toFixed(1)} ${y(a).toFixed(1)}V${y(Math.min(b,a-.4)).toFixed(1)}`;(a+b)/2>(e.nx[i]+e.nn[i])/2?c+=q:f+=q;if(a>=35)cal++;if(b<=0)hel++;if(a>mx[0])mx=[a,i];if(b<mn[0])mn=[b,i]}
 const g=Math.max(1,w/365*.8);el('path',{d:c,style:`stroke:${CAL};stroke-width:${g}`},s);el('path',{d:f,style:`stroke:${FRI};stroke-width:${g}`},s);
 for(const[p,k]of[[mx,-8],[mn,16]])if(n)tx(s,Math.max(x0+18,Math.min(W-22,X(p[1]))),y(p[0])+k,nf(p[0],0)+'°',{class:'v','text-anchor':'middle'});
 ejeMes(s,W,H,i=>x0+(i+.5)*w/12);
 lector(s,W,H,x0,W-4,365,X,i=>{const a=lee(S.est,'dx',S.anD,i),b=lee(S.est,'dn',S.anD,i);return`${fecha(i)}. ${a==null||b==null?`${S.anD}: sin dato`:`${S.anD}: de ${nf(b,0)}° a ${nf(a,0)}°`}. Lo normal: de ${nf(e.nn[i],0)}° a ${nf(e.nx[i],0)}°. Récords: ${nf(e.rn[i],1)}° en ${e.rna[i]} y ${nf(e.rx[i],1)}° en ${e.rxa[i]}. Heló en el ${e.he[i]} % de los años.`},i=>{let m=11;while(INI[m]>i)m--;elige(S.per===m+1?0:m+1)});
 $('#rDia').textContent=`${S.anD}${n<350?` (${n} días con dato)`:''}: ${cal} ${cal===1?'día':'días'} de 35 grados o más, ${hel} ${hel===1?'helada':'heladas'}. Lo más, ${nf(mx[0],0)}° el ${fecha(mx[1])}; lo menos, ${nf(mn[0],0)}° el ${fecha(mn[1])}.`;$('#anDT').textContent=S.anD};

/* sol: declinación y ecuación del tiempo */
const sol=n=>{const B=2*Math.PI*(n-81)/365,dec=.4093*Math.sin(B),la=-34.45*Math.PI/180,H=Math.acos(-Math.tan(la)*Math.tan(dec)-.0145/(Math.cos(la)*Math.cos(dec)))*12/Math.PI,et=(9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B))/60,m=12-et+(59.45-45)/15;return{sale:m-H,pone:m+H,luz:2*H,az:Math.acos(Math.sin(dec)/Math.cos(la))*180/Math.PI}};
const hora=t=>{let m=Math.round(t*60);return`${Math.floor(m/60)}.${String(m%60).padStart(2,'0')}`};
const RAMPA=[[['#F3EBD0','#F0B65C','#C9402A'],v=>nf(v,0)+' °C',6,30],[['#EEF1E6','#7FB9A8','#1F5F66'],v=>nf(v,0)+' km/h',7,21],[['#F1EEF5','#A99ACB','#4A3580'],v=>nf(v,0)+' % del tiempo',2,20]];
const tono=(c,t)=>{const a=t<.5?0:1,q=[c[a],c[a+1]].map(z=>[1,3,5].map(i=>parseInt(z.slice(i,i+2),16))),k=t*2-a;return`rgb(${q[0].map((v,i)=>Math.round(v+(q[1][i]-v)*k))})`};
const horas=()=>{const H=250,[s,W]=cuadro('#gHor',H),x0=46,w=(W-x0-4)/12,hh=(H-26)/8,[c,u,a,b]=RAMPA[S.hor],T=D.hora[S.hor],y=t=>(((t+1.5)%24)/24)*(H-26);
 T.forEach((r,m)=>r.forEach((v,k)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a))),q=el('rect',{x:x0+m*w+1,y:k*hh+1,width:w-2,height:hh-2,rx:2,fill:tono(c,t)},s);if(w>34)tx(s,x0+(m+.5)*w,(k+.5)*hh+5,nf(v,0),{'text-anchor':'middle',style:`fill:${t>.62?'#fff':'#23264F'}`});q.addEventListener('pointermove',e=>muestra(e,`${LARGO[m]}, a las ${k*3}: ${u(v)}`));q.addEventListener('pointerleave',()=>tip.style.display='none')}));
 for(let k=0;k<8;k++)tx(s,x0-8,(k+.5)*hh+5,k*3+' h',{'text-anchor':'end'});
 for(const k of['sale','pone']){const p=INI.map((d,m)=>[x0+(m+.5)*w,y(sol(d+15)[k])]),d='M'+p.map(q=>q.map(v=>v.toFixed(1))).join('L');el('path',{d,style:'fill:none;stroke:#FBFBF8;stroke-width:5;pointer-events:none'},s);el('path',{d,style:'fill:none;stroke:#23264F;stroke-width:2;pointer-events:none'},s)}
 if(S.per)meses(S.per).forEach(m=>el('rect',{x:x0+m*w,y:0,width:w,height:H-26,style:'fill:none;stroke:var(--ink);stroke-width:2;pointer-events:none'},s));
 ejeMes(s,W,H,i=>x0+(i+.5)*w);let M=[-1],m0=[1e9];T.forEach((r,m)=>r.forEach((v,k)=>{if(v>M[0])M=[v,m,k];if(v<m0[0])m0=[v,m,k]}));
 $('#rHor').textContent=`Lo más, ${u(M[0])}, en ${LARGO[M[1]]} a las ${M[2]*3}; lo menos, ${u(m0[0])}, en ${LARGO[m0[1]]} a las ${m0[2]*3}.`};

/* lluvia por mes */
const esM=a=>D.mun.includes(a);
const lluvia=()=>{const H=300,[s,W]=cuadro('#gLlu',H),x0=40,w=(W-x0-4)/12,X=i=>x0+(i+.5)*w,y=v=>H-24-v/470*(H-40),F=D.ll[S.anL-1976];
 banda(s,x0,w,H);
 for(const v of[0,100,200,300,400]){el('line',{x1:x0,x2:W-4,y1:y(v),y2:y(v),class:'eje'},s);tx(s,x0-6,y(v)+4,v,{'text-anchor':'end'})}
 const V=MES.map((_,m)=>D.mun.map(a=>[D.ll[a-1976][m],a]).sort((p,q)=>p[0]-q[0]));
 V.forEach((l,m)=>{const me=l.reduce((a,b)=>a+b[0],0)/l.length,bw=Math.min(30,w*.7);el('rect',{x:X(m)-bw/2,y:y(me),width:bw,height:y(0)-y(me),fill:'var(--c1)','fill-opacity':.26},s);l.forEach(([v],k)=>el('circle',{cx:X(m)+((k*7)%5-2)*Math.min(3.2,w*.09),cy:y(v),r:2.4,fill:'var(--c1)','fill-opacity':.6},s))});
 el('path',{d:'M'+ETP.map((v,i)=>X(i).toFixed(1)+' '+y(v).toFixed(1)).join('L'),style:'fill:none;stroke:var(--c3);stroke-width:2.5'},s);
 const p=F.map((v,i)=>v==null?null:[X(i),y(v)]).filter(Boolean);el('path',{d:'M'+p.map(q=>q.map(v=>v.toFixed(1))).join('L'),style:'fill:none;stroke:var(--carmin);stroke-width:2'},s);p.forEach(q=>el('circle',{cx:q[0],cy:q[1],r:5,fill:'var(--carmin)',stroke:'var(--sheet)','stroke-width':2},s));
 ejeMes(s,W,H,X);
 lector(s,W,H,x0,W-4,12,X,m=>{const l=V[m],a=l[0],b=l[l.length-1];return`${LARGO[m]}. ${S.anL}: ${F[m]==null?'sin dato':nf(F[m])+' mm'}. Promedio: ${nf(l.reduce((q,r)=>q+r[0],0)/l.length)}. Lo más, ${b[0]} en ${b[1]}; lo menos, ${a[0]} en ${a[1]}.`},m=>elige(S.per===m+1?0:m+1));
 const ok=F.filter(v=>v!=null),t=ok.reduce((a,b)=>a+b,0),M=Math.max(...ok),N=Math.min(...ok);$('#anLT').textContent=S.anL;
 $('#rLlu').textContent=`${S.anL}: ${nf(t)} milímetros${ok.length<12?' hasta '+LARGO[ok.length-1]:''}, ${esM(S.anL)?'medidos en el corralón municipal':'según el modelo de la NASA'}. El mes que más llovió fue ${LARGO[F.indexOf(M)]}, ${M}; el que menos, ${LARGO[F.indexOf(N)]}, ${N}.`};
const extremos=()=>{const e=D[S.est];$('#tExt').replaceChildren();tabla('#tExt',['Mes','Máxima','Mínima','Lo que más llovió','Lo que menos'],LARGO.map((m,i)=>{const q=e.mx[i],l=D.mun.map(a=>[D.ll[a-1976][i],a]).sort((a,b)=>a[0]-b[0]),b=l[l.length-1],z=l.filter(v=>v[0]===l[0][0]);return[m,`${nf(q[0],1)} (${q[1]})`,`${nf(q[2],1)} (${q[3]})`,`${b[0]} (${b[1]})`,`${z[0][0]} (${z.length>1?z.length+' años':z[0][1]})`]}))};

/* ciclos largos */
const ciclos=()=>{const H=330,[s,W]=cuadro('#gCic',H),f=D.ll.flat(),n=S.ven,x0=46,N=51*12,w=W-x0-4,X=i=>x0+(i+.5)*w/N,HB=250,r=[];let a=0;
 for(let i=0;i<f.length;i++){a+=f[i]??0;if(i>=n)a-=f[i-n];r.push(i>=n-1&&f[i]!=null?a*12/n:null)}
 const v=r.filter(q=>q!=null),me=f.filter(q=>q!=null).reduce((p,q)=>p+q,0)/f.filter(q=>q!=null).length*12,lim=n===12?[350,1800]:n===36?[600,1500]:[850,1300],y=q=>HB-8-(q-lim[0])/(lim[1]-lim[0])*(HB-24);
 for(let q=Math.ceil(lim[0]/(n===120?100:300))*(n===120?100:300);q<=lim[1];q+=n===120?100:300){el('line',{x1:x0,x2:W-4,y1:y(q),y2:y(q),class:'eje'},s);tx(s,x0-6,y(q)+4,nf(q),{'text-anchor':'end'})}
 const bw=Math.max(1,w/N+.4);let mas='',men='';r.forEach((q,i)=>{if(q==null)return;const p=`M${X(i).toFixed(1)} ${y(me).toFixed(1)}V${y(q).toFixed(1)}`;q>me?mas+=p:men+=p});
 el('path',{d:mas,style:`stroke:var(--c1);stroke-width:${bw}`},s);el('path',{d:men,style:`stroke:var(--c3);stroke-width:${bw}`},s);el('line',{x1:x0,x2:W-4,y1:y(me),y2:y(me),style:'stroke:var(--ink);stroke-width:1.5'},s);
 const M=r.indexOf(Math.max(...v)),Z=r.indexOf(Math.min(...v)),nm=i=>`${LARGO[i%12]} de ${1976+Math.floor(i/12)}`,an=i=>X(i)>W-60?'end':X(i)<x0+60?'start':'middle';
 tx(s,X(M),y(r[M])-6,nf(r[M]),{class:'v','text-anchor':an(M)});tx(s,X(Z),y(r[Z])+15,nf(r[Z]),{class:'v','text-anchor':an(Z)});
 const Y=280;let ni='',na='',ne='';D.nino.forEach((q,i)=>{if(q==null)return;const p=`M${X(i+60).toFixed(1)} ${Y}V${(Y-q*9).toFixed(1)}`;q>=.5?ni+=p:q<=-.5?na+=p:ne+=p});for(const[d,c]of[[ni,CAL],[na,FRI],[ne,'var(--neutro)']])el('path',{d,style:`stroke:${c};stroke-width:${bw}`},s);el('line',{x1:x0,x2:W-4,y1:Y,y2:Y,class:'eje'},s);tx(s,x0-6,Y+4,'0°',{'text-anchor':'end'});
 for(let q=1980;q<2026;q+=W<460?20:10)tx(s,X((q-1976)*12),H-6,q,{'text-anchor':'middle'});
 lector(s,W,H,x0,W-4,N,X,i=>{if(r[i]==null&&f[i]==null)return'';const q=D.nino[i-60];return`${nm(i)}. ${r[i]==null?'Todavía no se completa el período':`${n===12?'Doce meses':n===36?'Tres años':'Diez años'}: ${nf(r[i])} mm${n>12?' por año':''}, ${nf(Math.abs(r[i]-me))} ${r[i]>me?'más':'menos'} que el promedio`}.${q==null?'':` Pacífico: ${q>0?'+':''}${nf(q,1)}°${q>=.5?', El Niño':q<=-.5?', La Niña':''}.`}`},i=>{const q=1976+Math.floor(i/12);S.anL=q;$('#anL').value=q;lluvia()});
 $('#rCic').textContent=`${n===12?'Los doce meses':n===36?'Los tres años':'Los diez años'} con más agua terminaron en ${nm(M)}, ${nf(r[M])} milímetros${n>12?' por año':''}; los de menos, en ${nm(Z)}, ${nf(r[Z])}.`};

/* vientos */
const rosa=p=>{const q=meses(p),r=D.rosa,f=R8.map((_,k)=>q.reduce((a,m)=>a+r.f[m][k],0)/q.length),pr=c=>R8.map((_,k)=>q.reduce((a,m)=>a+r[c][m][k]*r.f[m][k],0)/q.length/f[k]),v=pr('v'),t=pr('t'),F=f.reduce((a,b)=>a+b,0),ma=q.reduce((a,m)=>a+r.f[m].reduce((b,z,k)=>b+z*r.t[m][k],0)/r.f[m].reduce((b,z)=>b+z,0),0)/q.length;
 /* la diferencia de temperatura se saca mes por mes, para no mezclar el calor de enero con el viento de julio */
 const d=R8.map((_,k)=>q.reduce((a,m)=>{const g=r.f[m].reduce((b,z,j)=>b+z*r.t[m][j],0)/r.f[m].reduce((b,z)=>b+z,0);return a+(r.t[m][k]-g)*r.f[m][k]},0)/q.length/f[k]);
 return{f,v,t,d,ma,c:q.reduce((a,m)=>a+r.c[m],0)/q.length,vm:f.reduce((a,z,k)=>a+z*v[k],0)/F}};
const petalo=(k,R,a=.33)=>{const c=k*Math.PI/4,p=(z,r)=>`${(Math.sin(z)*r).toFixed(1)} ${(-Math.cos(z)*r).toFixed(1)}`;return`M${p(c-a,9)}L${p(c-a,R)}A${R} ${R} 0 0 1 ${p(c+a,R)}L${p(c+a,9)}A9 9 0 0 0 ${p(c-a,9)}z`};
const chicas=()=>{const c=$('#gRos');c.replaceChildren();EST.forEach(([n],i)=>{const r=rosa(13+i),b=h('button',{type:'button','aria-pressed':S.per===13+i}),s=el('svg',{viewBox:'-74 -74 148 148','aria-hidden':'true'},b);for(const q of[10,20])el('circle',{r:q*2.7,class:'aro'},s);r.f.forEach((f,k)=>el('path',{d:petalo(k,Math.max(10,f*2.7)),style:`fill:${mezcla(r.d[k],3)}`},s));for(const[t,x,y]of[['N',0,-62],['E',66,5],['S',0,72],['O',-66,5]])tx(s,x,y,t,{'text-anchor':'middle'});const m=r.f.indexOf(Math.max(...r.f));b.append(h('b',{},n),h('span',{},`${N8[m]}, ${pct(r.f[m])}`));b.onclick=()=>elige(S.per===13+i?0:13+i);c.append(b)});
 $('#lRos').replaceChildren(...clave())};
const clave=()=>[['más frío que la media',FRI],['parecido','#A8AAB2'],['más cálido',CAL]].map(([t,c])=>{const s=h('span');s.append(h('i',{style:`background:${c}`}),document.createTextNode(t));return s});

let M=null,cv=null,cx=null,anda=false,sopla=0,cred=Array(8).fill(0),parts=[],t0=0,tv=0,auto=0;
const mapaRosa=()=>{if(!M||!D)return;const g=M.G.vie;g.replaceChildren();const r=rosa(S.per),l=$('#lienzo'),R=Math.min(l.clientWidth,l.clientHeight)*.36,e=R/26,c=el('g',{},g),chico=l.clientWidth<520;c.style.transform=`translate(${M.cen[0]}px,${M.cen[1]}px) scale(var(--u))`;
 el('circle',{r:R+4,style:'fill:var(--halo);fill-opacity:.45;stroke:none'},c);for(const q of[10,20])el('circle',{r:q*e,class:'aro'},c);
 r.f.forEach((f,k)=>{const p=el('path',{d:petalo(k,Math.max(12,f*e)),class:'pet',style:`fill:${mezcla(r.d[k],3)}`,'data-k':k},c);p.addEventListener('click',v=>{v.stopPropagation();S.viento=S.viento===k?-1:k;sopla=k;marca();lee2()});p.addEventListener('pointermove',v=>muestra(v,fraseV(k)));p.addEventListener('pointerleave',()=>tip.style.display='none');const a=k*Math.PI/4,d=Math.max(12,f*e)+(k%4===0?13:17),t=el('text',{x:Math.sin(a)*d,y:-Math.cos(a)*d+4,'text-anchor':k===0||k===4?'middle':k<4?'start':'end',class:'rv'},c);t.textContent=`${R8[k]} ${nf(f,0)} %`});
 if(!chico){const q=meses(S.per);if(S.per){const o=sol(INI[q[q.length===1?0:1]]+15);for(const[az,t]of[[o.az,'sale '+hora(o.sale)],[360-o.az,'se pone '+hora(o.pone)]]){const a=az*Math.PI/180,x=Math.sin(a)*(R+34),y=-Math.cos(a)*(R+34);el('circle',{cx:x,cy:y,r:8,class:'sol'},c);const z=el('text',{x:x,y:y+22,'text-anchor':'middle',class:'rv s'},c);z.textContent=t}}}
 marca()};
const marca=()=>{if(M)M.G.vie.querySelectorAll('.pet').forEach(p=>p.classList.toggle('on',+p.dataset.k===sopla&&(anda||S.viento>=0)))};
const fraseV=k=>{const r=rosa(S.per),d=r.d[k];return`Del ${N8[k]}, ${nomP(S.per).toLowerCase()}: ${pct(r.f[k])} del tiempo, a ${nf(r.v[k],0)} km/h, ${Math.abs(d)<.3?'tan tibio como la media':`${nf(Math.abs(d),1)} grados más ${d>0?'cálido':'frío'} que la media`}.`};
const lee2=()=>{if(!enVista())return;const r=rosa(S.per),o=[...r.f.keys()].sort((a,b)=>r.f[b]-r.f[a]);$('#lec').replaceChildren(h('b',{},nomP(S.per)+'. '),document.createTextNode(S.viento>=0?fraseV(S.viento):`Primero el ${N8[o[0]]}, ${pct(r.f[o[0]])}; después el ${N8[o[1]]}, ${pct(r.f[o[1]])}. Calma, ${pct(r.c)}. ${S.per?(q=>`Entre la salida y la puesta del sol, ${nf(q,1)} horas.`)(meses(S.per).reduce((a,m)=>a+sol(INI[m]+15).luz,0)/meses(S.per).length):'Tocar un pétalo para oír ese viento solo.'}`));$('#ley').replaceChildren(...clave());$('#ley').classList.remove('larga')};
const enVista=()=>$('#mapa').dataset.v==='vientos'&&!window.GEO.propio();
const nace=(r,w,hh)=>{const k=sopla,a=k*Math.PI/4;return{x:Math.random()*w,y:Math.random()*hh,dx:-Math.sin(a),dy:Math.cos(a),v:r.v[k]*(6+Math.random()*3),c:mezcla(r.d[k],3),e:0,l:1.1+Math.random()*1.3}};
const cuadroV=t=>{if(!anda)return;const dt=Math.min(.05,(t-t0)/1000||0);t0=t;const w=cv.clientWidth,hh=cv.clientHeight,z=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*z)||cv.height!==Math.round(hh*z)){cv.width=Math.round(w*z);cv.height=Math.round(hh*z)}cx.setTransform(z,0,0,z,0,0);cx.clearRect(0,0,w,hh);const r=S.r;
 if(S.viento<0&&t-tv>1500){tv=t;let b=0;cred=cred.map((q,k)=>q+r.f[k]);cred.forEach((q,k)=>{if(q>cred[b])b=k});cred[b]-=r.f.reduce((a,q)=>a+q,0);sopla=b;marca()}
 const n=Math.round(w*hh/(w<520?1500:1900));while(parts.length<n){const p=nace(r,w,hh);p.e=Math.random()*p.l;parts.push(p)}parts.length=Math.min(parts.length,n);
 cx.lineCap='round';parts.forEach((p,i)=>{p.e+=dt;if(p.e>p.l){parts[i]=nace(r,w,hh);return}p.x+=p.dx*p.v*dt;p.y+=p.dy*p.v*dt;const o=Math.sin(Math.PI*p.e/p.l),q=Math.min(34,p.v*.28);cx.globalAlpha=o*.85;cx.strokeStyle=p.c;cx.lineWidth=2;cx.beginPath();cx.moveTo(p.x-p.dx*q,p.y-p.dy*q);cx.lineTo(p.x,p.y);cx.stroke()});requestAnimationFrame(cuadroV)};
const viento=()=>{const on=!!(M&&D&&enVista()&&$('#lienzo').clientWidth);$('#tiempo').hidden=!on;cv.style.display=on?'block':'none';if(on){S.r=rosa(S.per);mapaRosa();lee2()}else para();const q=on&&!quieto.matches&&!document.hidden;if(q&&!anda){anda=true;t0=performance.now();requestAnimationFrame(cuadroV)}else if(!q)anda=false};
const para=()=>{clearInterval(auto);auto=0;$('#tPlay').textContent='▶ Pasar el año';$('#tPlay').setAttribute('aria-pressed','false')};

/* un mes o una estación, para todos los gráficos a la vez */
const elige=p=>{S.per=p;S.viento=-1;cred.fill(0);$('#tMes').value=p<13?p:0;$('#tTxt').textContent=nomP(p);$$('#tEst button').forEach((b,i)=>b.setAttribute('aria-pressed',p===(i?12+i:0)));dias();horas();lluvia();chicas();viento()};
const todo=()=>{if(!D||!$('#gDia').clientWidth)return;dias();horas();lluvia();extremos();ciclos();chicas()};
const seg=(a,k,f)=>{$$(`[data-${a}]`).forEach(b=>{const v=k==='est'?b.dataset[a]:+b.dataset[a];b.setAttribute('aria-pressed',v===S[k]);b.onclick=()=>{S[k]=v;$$(`[data-${a}]`).forEach(o=>o.setAttribute('aria-pressed',o===b));f()}})};
const arma=()=>{seg('est','est',()=>{dias();extremos()});seg('hor','hor',horas);seg('ven','ven',ciclos);
 for(const[id,f]of[['anD',dias],['anL',lluvia]]){const i=$('#'+id);i.value=S[id];i.oninput=()=>{S[id]=+i.value;f()};let t=0;const b=$(`[data-play=${id}]`);b.onclick=()=>{if(t){clearInterval(t);t=0;b.textContent='Pasar los años';return}b.textContent='Parar';const paso=()=>{if(!$('#gDia').clientWidth){b.onclick();return}S[id]=S[id]>=+i.max?+i.min:S[id]+1;i.value=S[id];f()};paso();t=setInterval(paso,900)}}
 tabla('#tAnu',['Año','Milímetros','Origen'],D.ll.slice(0,50).map((r,i)=>[String(1976+i),nf(r.reduce((a,b)=>a+b,0)),esM(1976+i)?'municipal':'NASA']));
 const e=$('#tEst');[['El año',0],...EST.map(([n],i)=>[n,13+i])].forEach(([n,p])=>{const b=h('button',{type:'button','aria-pressed':p===0},n);b.onclick=()=>{para();elige(p)};e.append(b)});
 $('#tMes').oninput=()=>{para();elige(+$('#tMes').value)};
 $('#tPlay').onclick=()=>{if(auto){para();return}$('#tPlay').textContent='❚❚ Parar';$('#tPlay').setAttribute('aria-pressed','true');const paso=()=>elige(S.per>=1&&S.per<12?S.per+1:1);paso();auto=setInterval(paso,3200)};
 cv=h('canvas',{id:'soplo','aria-hidden':'true'});$('#mapa').after(cv);cx=cv.getContext('2d');
 new ResizeObserver(()=>{todo();viento()}).observe($('#clima'));new ResizeObserver(viento).observe($('#lienzo'));quieto.addEventListener('change',viento);document.addEventListener('visibilitychange',viento);document.addEventListener('geo-vista',viento);todo();viento()};
document.addEventListener('geo-mapa',()=>{M=window.GEO.mapa;if(D)viento()});
fetch('clima.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{D=d;M=window.GEO.mapa||null;arma()}).catch(e=>{console.error(e);$('#rDia').textContent='Los datos del clima no se pudieron cargar.'});
})();
