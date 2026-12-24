/* Ecosistema: calendario del año, verdor, orillas, flora y trama de los habitantes. El mapa se maneja desde app.js */
(()=>{
const {$,$$,el,h,nf,tx,tabla,MES,ETP,tip}=window.GEO;
const LARGO=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
/* temperatura media de Junín, 2001 a 2025; lluvia del pluviómetro municipal menos lo que se evapora */
const TEM=[23.6,22.4,20.3,17.1,13.1,10.1,9.6,11.2,13.7,16.8,19.9,22.3],LLU=[112,122,122,109,73,40,48,51,63,120,107,102],SOB=LLU.map((v,i)=>v-ETP[i]);
/* verdor (NDVI) de Sentinel-2, 2017 a 2021: media de cada mes, y el año más bajo y el más alto */
const VER={cultivo:{n:'Cultivo',c:'--v3',m:[.716,.811,.691,.387,.317,.313,.373,.393,.372,.317,.328,.349],a:[.65,.68,.62,.325,.255,.29,.34,.305,.28,.26,.275,.335],b:[.805,.85,.785,.42,.39,.34,.415,.48,.475,.375,.415,.37]},
viejo:{n:'Pasto viejo',c:'--v1',m:[.618,.653,.644,.673,.632,.514,.461,.465,.551,.665,.676,.573],a:[.455,.52,.57,.62,.6,.47,.38,.37,.44,.555,.55,.41],b:[.722,.755,.732,.745,.695,.55,.5,.55,.67,.74,.76,.7]},
monte:{n:'Monte',c:'--v2',m:[.814,.825,.805,.798,.75,.728,.712,.673,.702,.806,.845,.81],a:[.798,.79,.76,.778,.72,.71,.69,.635,.665,.75,.8,.742],b:[.83,.857,.84,.82,.77,.752,.73,.71,.748,.85,.88,.87]}};
/* de cada cien salidas de observación, en cuántas apareció (eBird por GBIF, 1.103 listas) */
const AVE=[['Tijereta',[35.1,14.9,3.2,1.8,0,0,0,0,2.3,45.9,36.2,54.7]],['Golondrina parda',[47.6,40.2,28.6,24.6,0,0,0,0,6.8,26.2,28.8,43]],['Golondrina tijerita',[17.3,12.6,0,0,0,0,0,0,9.1,18.9,16.2,19.8]],['Suirirí real',[38.1,35.6,17.5,0,1,0,0,0,0,18,26.2,38.4]],['Picaflor común',[55.4,32.2,17.5,5.3,10.4,1.5,0,4,9.1,29.5,35,33.7]],['Corbatita común',[26.8,34.5,20.6,8.8,3.1,0,1.1,2,2.3,0,15,36]]];
const FRI=[['Monjita coronada',[0,0,0,12.3,12.5,14.9,3.4,5,1.1,.8,0,0]],['Calandria real',[0,1.1,0,5.3,9.4,7.5,5.6,6,2.3,.8,0,1.2]],['Cortarramas',[0,0,0,0,7.3,9,3.4,3,1.1,0,0,0]]];
const TOD=[['Hornero',[83.9,74.7,81,77.2,82.3,79.1,83.1,87,78.4,85.2,81.2,77.9]],['Tero',[54.2,64.4,68.3,71.9,77.1,65.7,78.7,83,86.4,85.2,68.8,74.4]],['Lechucita vizcachera',[16.7,20.7,23.8,12.3,34.4,29.9,24.7,20,15.9,22.1,16.2,24.4]]];
const css=v=>`var(${v})`;
const muestra=(v,t)=>{tip.textContent=t;tip.style.display='block';tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-8,v.clientX+14))+'px';tip.style.top=Math.max(6,v.clientY-tip.offsetHeight-14)+'px'};
const pista=(e,t)=>{e.addEventListener('pointermove',v=>muestra(v,t));e.addEventListener('pointerleave',()=>tip.style.display='none')};
const ancho=()=>Math.max(300,$('#gCal').clientWidth||620);
const cuadro=(q,H)=>{const s=$(q),W=ancho();s.replaceChildren();s.setAttribute('viewBox',`0 0 ${W} ${H}`);return[s,W]};

/* el año entero en un cuadro: cada fila va de su mínimo a su máximo */
const aves=(v)=>v<1?'no apareció, o casi':`en ${nf(v)} de cada 100 salidas`;
const FILAS=[['El cielo','--c1',[['Temperatura media',TEM,v=>nf(v,1)+' °C',v=>nf(v)+'°'],['Lluvia menos evaporación',SOB,v=>v<0?`faltan ${-v} mm`:`sobran ${v} mm`,v=>(v>0?'+':'−')+Math.abs(v)]]],
['El verde','--c2',[['Verdor del cultivo',VER.cultivo.m,v=>nf(v,2),v=>nf(v,2)],['Verdor del pasto viejo',VER.viejo.m,v=>nf(v,2),v=>nf(v,2)]]],
['Los que vienen con el calor','--carmin',AVE.map(([n,d])=>[n,d,aves,v=>nf(v)])],['Los que vienen con el frío','--c1',FRI.map(([n,d])=>[n,d,aves,v=>nf(v)])],['Los que se quedan','--c3',TOD.map(([n,d])=>[n,d,aves,v=>nf(v)])]];
const cal=()=>{const W=ancho(),L=W<460?124:182,g=27,cb=26,H=FILAS.reduce((a,f)=>a+cb+f[2].length*g,0)+30,[s]=cuadro('#gCal',H),cw=(W-L)/12;let y=0;
 FILAS.forEach(([n,c,fs])=>{tx(s,0,y+18,n,{class:'v'});y+=cb;fs.forEach(([m,d,lar,cor])=>{const mx=Math.max(...d),mn=Math.min(...d),iM=d.indexOf(mx),im=d.indexOf(mn),cero=n.startsWith('Los que vienen');
  tx(s,L-8,y+18,W<460&&m.length>17?m.replace('Lluvia menos evaporación','Lluvia y evap.').replace('Golondrina ','Gol. ').replace('Verdor del ','Verde, ').replace('Lechucita vizcachera','Lechucita').replace('Temperatura media','Temperatura'):m,{'text-anchor':'end'});
  d.forEach((v,i)=>{const p=cero?v/mx:(v-mn)/(mx-mn),r=el('rect',{x:L+i*cw+1,y:y+1,width:cw-2,height:g-2,rx:2,style:`fill:color-mix(in srgb,${css(c)} ${Math.round(6+p*78)}%,var(--sheet))`},s);pista(r,`${m}, ${LARGO[i]}: ${lar(v)}`);r.addEventListener('click',()=>{$('#rCal').textContent=`En ${LARGO[i]}: ${nf(TEM[i],1)} grados de media y ${SOB[i]<0?`${-SOB[i]} milímetros que faltan`:`${SOB[i]} milímetros que sobran`}; el verdor del cultivo está en ${nf(VER.cultivo.m[i],2)} y el del pasto viejo en ${nf(VER.viejo.m[i],2)}. ${dos(i)}`});
   if((i===iM||i===im&&!cero)&&cw>21)tx(s,L+(i+.5)*cw,y+18,cor(v),{'text-anchor':'middle',class:p>.5?'inv':'v',style:'pointer-events:none;font-size:12px'})});y+=g})});
 MES.forEach((m,i)=>tx(s,L+(i+.5)*cw,H-8,cw<30?m[0].toUpperCase():m,{'text-anchor':'middle'}))};
const dos=i=>{const v=[...AVE,...FRI].filter(a=>a[1][i]>=2).map(a=>a[0].toLowerCase());return v.length?`De las que van y vienen, están ${v.length>1?v.slice(0,-1).join(', ')+' y '+v.at(-1):v[0]}.`:'De las nueve que van y vienen no hay casi ninguna.'};

/* verdor: tres líneas con su franja de año bajo a año alto */
const ver=()=>{const H=280,[s,W]=cuadro('#gVdr',H),x0=34,x1=W-(W<460?8:78),X=i=>x0+(i+.5)*(x1-x0)/12,y=v=>H-26-(v-.2)/.72*(H-40);
 for(const v of[.2,.4,.6,.8]){el('line',{x1:x0,x2:x1,y1:y(v),y2:y(v),class:'eje'},s);tx(s,x0-6,y(v)+4,nf(v,1),{'text-anchor':'end'})}
 const P=(d)=>d.map((v,i)=>X(i).toFixed(1)+' '+y(v).toFixed(1));
 for(const k of['monte','viejo','cultivo']){const q=VER[k];el('path',{d:'M'+P(q.b).join('L')+'L'+P(q.a).reverse().join('L')+'z',style:`fill:${css(q.c)};fill-opacity:.16`},s)}
 for(const k of['monte','viejo','cultivo']){const q=VER[k];el('path',{d:'M'+P(q.m).join('L'),style:`fill:none;stroke:${css(q.c)};stroke-width:2.4;stroke-linejoin:round`},s);if(W>=460)tx(s,x1+4,y(q.m[11])+(k==='viejo'?-2:4),q.n,{class:'v'})}
 MES.forEach((m,i)=>tx(s,X(i),H-6,W<460?m[0].toUpperCase():m,{'text-anchor':'middle'}));
 const G=el('line',{y1:0,y2:H-22,class:'guia'},s),r=el('rect',{x:x0,y:0,width:x1-x0,height:H,fill:'transparent'},s);
 const va=v=>{const b=s.getBoundingClientRect(),i=Math.max(0,Math.min(11,Math.floor(((v.clientX-b.left)/b.width*W-x0)/(x1-x0)*12)));G.setAttribute('x1',X(i));G.setAttribute('x2',X(i));G.style.display='block';muestra(v,`${LARGO[i][0].toUpperCase()+LARGO[i].slice(1)}. `+['cultivo','viejo','monte'].map(k=>`${VER[k].n}: ${nf(VER[k].m[i],2)}, entre ${nf(VER[k].a[i],2)} y ${nf(VER[k].b[i],2)}`).join('. '))};
 r.addEventListener('pointermove',va);r.addEventListener('pointerdown',va);r.addEventListener('pointerleave',()=>{G.style.display='none';tip.style.display='none'})};

/* barras partidas */
const partida=(q,F,cl,uni,L)=>{const g=40,[s,W]=cuadro(q,F.length*g+4);const l=W<460?Math.min(L,112):L;F.forEach(([n,d,e],i)=>{const t=d.reduce((a,b)=>a+b,0),y=i*g+4;tx(s,l-10,y+15,n,{'text-anchor':'end',class:'v'});if(e)tx(s,l-10,y+30,e,{'text-anchor':'end'});let x=l;const an=W-l;d.forEach((v,j)=>{if(!v)return;const w=v/t*an,r=el('rect',{x,y,width:Math.max(1,w-2),height:28,rx:2,style:`fill:${css(cl[j][1])}`},s);pista(r,`${n}, ${cl[j][0].toLowerCase()}: ${nf(v)} ${uni}`);if(w>26)tx(s,x+w/2-1,y+19,nf(v),{'text-anchor':'middle',class:'inv'});x+=w})})};
const OR=[['Arbolada','--o0'],['Con pasto o junco','--o1'],['A medias','--o2'],['Casi sin orilla','--o3']],FL=[['Nativas','--c2'],['Exóticas','--carmin'],['Sin determinar','--mudo']];
const ley=(q,c)=>$(q).replaceChildren(...c.map(([n,v])=>{const s=h('span');s.append(h('i',{style:`background:${css(v)}`}),document.createTextNode(n));return s}));
const orillas=()=>partida('#gOri',[['Permanente',[6,22,27,24],'79 km'],['No permanente',[0,30,37,50],'117 km'],['Sin clasificar',[2,19,38,155],'214 km']],OR,'km',118);
const flora=()=>partida('#gFlo',[['27 de junio',[33,33,12],'78 plantas'],['26 de septiembre',[39,54,14],'107 plantas'],['16 de noviembre',[43,38,1],'82 plantas']],FL,'plantas',134);
ley('#lVdr',['cultivo','viejo','monte'].map(k=>[VER[k].n,VER[k].c]));ley('#lOri',OR);ley('#lFlo',FL);

/* los habitantes. e: 0 registrado en el partido, 1 en la región, 2 se fue o casi. a: ambientes que se destacan en el mapa */
const LK={tierra:['La tierra','suelos'],agua:['El agua','agua'],anio:['El año','clima'],trabajo:['El trabajo','rural'],historia:['La historia','huellas'],salud:['Nosotros','gente']};
const HAB={
pasto:{n:'Penacho blanco',s:'Bothriochloa laguroides',e:0,a:[1,2],c:['agu'],con:['lombriz','verdon','venado'],
 tierra:'Con las flechillas, es de los pastos que arman la loma en toda la Pampa Ondulada (Oyarzabal y otros, 2018). O sea que quiere el mismo suelo que la soja, y por eso es el que más perdió.',
 anio:'Crece con el calor, cuando las flechillas, que son de invierno, ya semillaron. De ese turno viene que el pasto viejo no quede nunca pelado.',
 trabajo:'Con la vaca convive. Con el arado, no.',
 historia:'Está anotado en la Reserva y en alguna banquina. El borde que nadie quiso lo fue guardando.'},
lombriz:{n:'Lombriz de la tierra',s:'Microscolex dubius',e:1,a:[1,2],c:[],con:['pasto','tero'],
 tierra:'En campos de Navarro y de Chivilcoy, con suelos como los nuestros, era la que dominaba abajo del pastizal: 44 de cada cien lombrices. En la agricultura intensiva, 95 de cada cien ya eran de especies venidas de afuera (Falco y otros, 2015).',
 agua:'Por donde ella pasa entra la lluvia. Un suelo sin lombrices se queda con el agua arriba.',
 trabajo:'Lo que cambia abajo no se ve desde el camino, se ve cuando no chupa.',
 historia:'En Giles nadie las contó, que sepamos. Hacerlo pide una pala, un balde y una escuela.'},
tala:{n:'Tala',s:'Celtis tala',e:0,a:[4],c:['agu','cur'],con:['acacia','hornero'],
 tierra:'Es árbol de barranca. En la llanura no baja, porque pide un suelo que drene, y acá eso pasa solo donde el terreno se corta.',
 agua:'El Areco y sus afluentes le hicieron el lugar.',
 trabajo:'Compite con lo que plantamos, y sobre todo con la acacia negra, que ocupa la misma orilla.',
 historia:'Antes del eucalipto era una de las pocas maderas que había a mano. El resto se traía de lejos.'},
acacia:{n:'Acacia negra',s:'Gleditsia triacanthos',e:0,a:[4],c:['ori'],con:['coipo','tala','ardilla'],
 tierra:'Prefiere la barranca alta y casi vertical, de más de un metro y medio (Leggieri, 2010).',
 agua:'En el arroyo Balta, de la cuenca del Luján, su sombra saca el 85 % de la luz en primavera y el 95 % en verano, y debajo casi no quedan plantas de agua (Giorgi y otros, 2014).',
 trabajo:'En los ríos y arroyos de la Pampa Ondulada apareció en 43 de cada cien sitios, y más donde hay ganado al lado.',
 historia:'Vino de América del Norte y se la plantó para cerco. El cerco se fue por el arroyo.'},
ranita:{n:'Ranita del zarzal',s:'Boana pulchella',e:0,a:[1,7],c:['agu','lag'],con:['escuerzo','coipo'],
 agua:'Le alcanza un charco, una zanja, un bebedero. Vive de esa agua que en el mapa figura como no permanente.',
 anio:'Se la oye hasta en invierno, cuando las otras callan.',
 trabajo:'Tiene la piel abierta, así que todo lo que se aplica en el lote y baja con la lluvia le pasa por el cuerpo.',
 historia:'Es una de las siete ranas y sapos con registro en el partido. Un relevamiento propio, de noche y con lluvia, seguramente encuentre más.'},
coipo:{n:'Coipo',s:'Myocastor coypus',e:1,a:[1,7],c:['ori','lag'],con:['acacia','ranita'],
 agua:'En un arroyo de Luján, el 92 % de las veces que se lo siguió estaba a menos de cuatro metros del agua (D’Adamo y otros, 2000). Su país mide eso, cuatro metros.',
 trabajo:'Ahí mismo tenía un cultivo al lado y no lo usó. Le hace falta la orilla con pasto, justo la que se siembra.',
 tierra:'Donde la acacia negra tapa la barranca hay menos rastros suyos (Leggieri, 2010).',
 historia:'Lo hay registrado alrededor del partido y no todavía adentro. Que no figure no quiere decir que no esté, quiere decir que nadie lo anotó.'},
tero:{n:'Tero',s:'Vanellus chilensis',e:0,a:[1,3],c:['agu','lag'],con:['lechucita','lombriz'],
 tierra:'Quiere el pasto corto y el barro cerca, un potrero comido.',
 anio:'Está todo el año, y en septiembre y octubre aparece en más de 85 de cada cien salidas, cuando cría.',
 trabajo:'Es de los que se acomodaron a la vaca. Al lote no lo rechaza, pero anida en el suelo y por ahí pasa la sembradora.',
 historia:'Avisa. Al que llega a caballo y al que llega en camioneta les grita lo mismo.'},
verdon:{n:'Verdón y pecho amarillo',s:'Embernagra platensis y Pseudoleistes virescens',e:0,a:[1,2],c:['via','agu'],con:['pasto','tijereta'],
 tierra:'Son del pasto alto. Donde el pasto se corta, se van.',
 trabajo:'En las recorridas por caminos rurales de la Pampa Ondulada no apareció ninguno de los dos (Codesido y otros, 2011). Lo que los sostiene es el ancho de la banquina y la altura del pasto que se deja ahí.',
 anio:'El verdón está todo el año, siempre poco: de tres a diez de cada cien salidas.',
 historia:'Que en Giles sigan anotados quiere decir que algo queda. Es quizás el dato más esperanzado de esta pestaña, y conviene cuidarlo antes que festejarlo.'},
lechucita:{n:'Lechucita vizcachera',s:'Athene cunicularia',e:0,a:[1,3],c:['agu','via'],con:['vizcacha','tero','laucha'],
 tierra:'Cava su cueva o usa la que otro dejó. Precisa ver lejos: anida apartada de los árboles y de los caminos, cerca de un alambrado.',
 anio:'En la primavera de 2012 se siguieron 36 nidos en Giles y Exaltación de la Cruz. Antes de que brotara la soja, 63 de cada cien estaban en campo con pasto; después, 55 de cada cien estaban en el borde del lote (Pairo, Leveau y Bellocq, 2017).',
 trabajo:'El mismo calendario de la siembra la va corriendo hacia el borde.',
 historia:'Lleva el nombre de la vizcacha que le hacía la casa y que acá ya no está. Quedó la palabra.'},
hornero:{n:'Hornero',s:'Furnarius rufus',e:0,a:[4,8],c:['edi','act','lug'],con:['tala','tijereta'],
 tierra:'Hace con el suelo de Giles lo mismo que nosotros, barro con paja, y lo pone a secar. En Cucullú le decimos ladrillo.',
 agua:'Espera la lluvia para empezar.',
 anio:'Es el más visto de todos, y casi no cambia: entre 75 y 87 de cada cien salidas, en cualquier mes.',
 trabajo:'Usa el poste, la tranquera, el palo de luz. Donde el Partido se llenó de cosas nuestras, él encontró esquinas.',
 historia:'Salió ganando con el poblamiento, porque el árbol y la casa le quedaban lejos en el pastizal.'},
tijereta:{n:'Tijereta',s:'Tyrannus savana',e:0,a:[4,3],c:['via','lug'],con:['verdon','hornero'],
 anio:'Las primeras asoman en los últimos días de septiembre; en octubre ya aparece en 46 de cada cien salidas y en diciembre en 55. En marzo casi no queda ninguna, y en julio no hay.',
 tierra:'Anida en un árbol suelto y caza sobre el pasto. Le sirve justamente la mezcla.',
 trabajo:'Come insectos en el aire, los mismos que salen del lote y del potrero.',
 historia:'Unas que fueron marcadas en la provincia salieron entre enero y febrero y volaron de 2.900 a 4.100 kilómetros, hasta el oeste del Amazonas y después el norte (Jahn y otros, 2013). Así que lo que le pase al monte allá también nos toca a nosotros en octubre.'},
laucha:{n:'Laucha maicera',s:'Calomys musculinus',e:1,a:[5,6],c:['via','rie'],con:['lechucita'],
 tierra:'Vive en el rastrojo, en la banquina, a lo largo del alambrado y de la vía, los mismos lugares donde se refugia el pasto.',
 anio:'Llega a su máximo en otoño.',
 trabajo:'En otoño se cosecha. Ahí se encuentran las dos cosas, y por eso los casos de fiebre hemorrágica argentina se juntan en esos meses (Mastrangelo y otros, 2014).',
 salud:'El partido es zona endémica y se vacuna. Que una enfermedad tenga la forma de un calendario agrícola dice bastante sobre qué cosa es un ecosistema.'},
ardilla:{n:'Ardilla de vientre rojo',s:'Callosciurus erythraeus',e:0,a:[4],c:['lug','cmi'],con:['acacia','hornero'],
 tierra:'No toca el suelo si puede evitarlo. Va de monte en monte, o sea por la pampa que plantamos.',
 trabajo:'Descorteza árboles, come fruta, roe mangueras y cables.',
 historia:'Menos de diez, traídas en 1970 como adorno a Luján, alcanzaron para empezar (Borgnia y otros, 2013). Ya hay registros en Giles. Gusta a mucha gente, y ahí está el problema.'},
escuerzo:{n:'Escuerzo',s:'Ceratophrys ornata',e:2,a:[1],c:['lag','agu'],con:['ranita','vizcacha'],
 agua:'Pasa enterrado casi todo el año y sale con las lluvias fuertes a poner los huevos en un charco que se va a secar.',
 trabajo:'Lo pisan el arado y el camino, en ese único momento en que sale.',
 historia:'De la Pampa Ondulada hay ejemplares en los museos, anteriores a 1975, y ninguno reciente en los monitoreos (Deutsch y otros, 2024). En Giles no encontramos registro. Si alguien vio uno, ese recuerdo es un dato.'},
vizcacha:{n:'Vizcacha',s:'Lagostomus maximus',e:2,a:[2,6],c:['cur','pts'],con:['lechucita','escuerzo'],
 tierra:'Cavaba en lo alto, donde la cueva no se inunda, o sea en la loma. Lo mismo que buscaban las casas.',
 historia:'En 1806, para la primera misa, las pulperías se armaron «entre los montuosos cardales, llenos de Viscacherales». En 1860 todavía se contaron 65 cuevas en la plaza principal (Lapeyrette, 1941).',
 trabajo:'Una ley nacional de 1905 la declaró plaga. Primero fue la vecina, después el estorbo, después nada. Hoy no hay registro suyo en Giles.',
 agua:'Pelaba el campo alrededor de la cueva y juntaba arriba lo que encontraba. Era de los que hacían lomada.'},
venado:{n:'Venado de las pampas',s:'Ozotoceros bezoarticus',e:2,a:[1,2],c:['agu'],con:['pasto','vizcacha'],
 tierra:'Era el que comía el pastizal antes de la vaca.',
 agua:'En la cañada de Rocha, en Luján, aparecieron sus huesos con los del guanaco y el ñandú, en un sitio de los que habitaban estos arroyos antes que nosotros (Politis y otros, 2019).',
 trabajo:'Le tocaron juntos el caballo, el perro, la oveja y el alambre.',
 historia:'No hay registro reciente en Giles. Hay uno solo de ñandú, que no alcanza para decir que volvió.'}};
const EST=['Con registro en Giles','Registrado en la región, no en Giles','Se fue, o no lo encontramos'];
let quien='lechucita';
const pon=()=>{const q=HAB[quien];window.GEO.pon?.('amb',q.a,[...q.c,'lug'],[q.n+'. ',`En color, los ambientes donde se lo puede esperar${q.e===2?' o donde estuvo':''}. No es un mapa de dónde está.`])};
const elige=(k,m=true)=>{quien=k;const q=HAB[k];$$('#habs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===k));
 const c=$('#habF');c.replaceChildren();const t=c.appendChild(h('h4',{},q.n));t.append(h('i',{},q.s));c.append(h('p',{class:'est e'+q.e},EST[q.e]));const d=c.appendChild(h('dl'));
 for(const f in LK)if(q[f]){const a=h('a',{href:'#'+LK[f][1]},LK[f][0]),dt=h('dt');dt.append(a);d.append(dt,h('dd',{},q[f]))}
 const v=c.appendChild(h('p',{class:'con'},'Se cruza con '));q.con.forEach(o=>{const b=h('button',{type:'button'},HAB[o].n);b.onclick=()=>elige(o);v.append(b)});if(m)pon()};
EST.forEach((n,i)=>{const d=$('#habs').appendChild(h('div'));d.append(h('span',{},n));const g=d.appendChild(h('div',{class:'ap'}));for(const k in HAB)if(HAB[k].e===i){const b=h('button',{type:'button','data-h':k,'aria-pressed':'false'},HAB[k].n);b.onclick=()=>elige(k);g.append(b)}});
elige(quien,false);
document.addEventListener('geo-vista',()=>{if(!window.GEO.propio()&&$('#mapa').dataset.v==='habitantes')pon()});
/* ir al cruce con dos temas ya puestos */
$$('[data-lle]').forEach(a=>a.addEventListener('click',()=>setTimeout(()=>$(`[data-cru="${a.dataset.lle}"]`)?.click(),60)));

tabla('#tCal',['Mes','Temp., °C','Lluvia menos evap., mm','Cultivo','Pasto viejo','Monte',...[...AVE,...FRI,...TOD].map(a=>a[0])],LARGO.map((m,i)=>[m,nf(TEM[i],1),String(SOB[i]),nf(VER.cultivo.m[i],2),nf(VER.viejo.m[i],2),nf(VER.monte.m[i],2),...[...AVE,...FRI,...TOD].map(a=>nf(a[1][i]))]));
let an=0;new ResizeObserver(()=>{const w=$('#gCal').clientWidth;if(w&&w!==an){an=w;cal();ver();orillas();flora()}}).observe($('main'));
})();
