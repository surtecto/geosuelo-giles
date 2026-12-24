{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const NS='http://www.w3.org/2000/svg';
const el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append(e);return e};
const h=(t,a={},tx)=>{const e=document.createElement(t);for(const k in a)k==='class'?e.className=a[k]:e.setAttribute(k,a[k]);if(tx!=null)e.textContent=tx;return e};
const nf=(n,d=0)=>n.toLocaleString('es-AR',{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:n>=1000?'always':false});
const cssM=v=>getComputedStyle(document.querySelector('#lienzo')).getPropertyValue(v).trim();
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();

/* ---------- datos de texto ---------- */
const PAGOS={
tuyuti:{n:'Preservación Tuyutí',ha:34177,t:'El más grande y el que más pasto conserva. Lomas tendidas, tosca cerca, bajos con sodio, el agua yéndose despacio al Luján. Lo que se junta acá se junta en la escuela rural. ¿Quién paga por no sembrar?'},
'canada-de-la-cruz':{n:'Habitar Cañada de la Cruz',ha:16051,t:'Va de Azcuénaga a Villa Ruiz, bordeando el arroyo que lo nombra y que cada tanto se le mete adentro. Los fines de semana llega la gente a comer, el lunes queda el campo solo. ¿Cuánta visita aguanta un pueblo sin volverse escenario?'},
heavy:{n:'Preservación Heavy',ha:14819,t:'Suelos parecidos a los de Tuyutí, pero mucho más sembrados. El tren dejó de pasar en los noventa y la vía quedó ahí, una franja de tierra pública que cruza todo el pago sin que nadie la camine.'},
'de-a-caballo':{n:'de a Caballo',ha:14659,t:'Sobre la Ruta 8, con Solís adentro. Studs, haras, canchas de polo. Al oeste la tosca aparece pronto, al este el suelo es hondo. Es el que siente más cerca la presión de Exaltación de la Cruz. ¿Para quién se va a cuidar ese campo?'},
recuperacion:{n:'Recuperación',ha:10265,t:'Cucullú, Villa Espil, los hornos, los galpones. En la carta tiene de los mejores suelos; en el lugar, a muchos les falta la capa de arriba. Recuperar acá no es una metáfora, es volver a hacer tierra.'},
'produccion-norte':{n:'Producción Norte',ha:6249,t:'Hacia Areco, por la 41. El más sembrado de todos y el elegido para concentrar lo intensivo, por la ruta. O sea que el mejor suelo queda debajo del uso que menos suelo necesita. Habría que volver a pensarlo.'},
'produccion-sur':{n:'Producción Sur',ha:5226,t:'Hacia Mercedes, también por la 41. Granjas y ponedoras de hace tiempo, casas de los que trabajan ahí, dos cursos de agua que reciben lo que sobra.'},
'canada-de-giles':{n:'Habitar Cañada de Giles',ha:5170,t:'El del origen, el de los vecinos de las nacientes de la cañada para los que se levantó la capilla. Una cuarta parte es valle, y sin embargo casi dos tercios se siembran con lo mismo. ¿Se puede volver a habitar un agua que dejamos de mirar?'},
'campo-y-ciudad':{n:'Campo y Ciudad',ha:2814,t:'El más chico, el del medio, la franja entre Giles y Azcuénaga. Ahí la ciudad se derrama o se detiene, y todavía no lo decidimos.'}};
const ORD=Object.keys(PAGOS);
const POB=[[1869,3820],[1881,5539],[1895,9211],[1914,11712],[1947,14270],[1960,14837],[1970,15433],[1980,16353],[1991,18302],[2001,20829],[2010,23027],[2022,26510]];
const GENTE=[['San Andrés de Giles',19362],['Campo abierto',3310],['Solís',1645],['Cucullú',692],['Villa Ruiz',453],['Villa Espil',411],['Azcuénaga',389],['Otros pueblos',137]];
const CU={1:{n:'Areco',c:'--c1',d:'el río Areco, y por el Baradero al Paraná de las Palmas'},2:{n:'arroyo de la Cruz',c:'--c2',d:'el arroyo de la Cruz, y por él al Paraná de las Palmas'},3:{n:'Luján',c:'--c3',d:'el río Luján, y por él al Río de la Plata'}};
/* ---------- temas: cada uno con las clases y los colores de su materia ---------- */
const FAM=q=>{const s=q.s,p=s.slice(0,2);return s==='M'||s==='L'?11:s==='TJ'||s==='Li'?9:p==='Co'?10:{Ss:1,Po:2,Mc:3,Sm:4,Go:5,Su:6,RT:7,Az:8}[p]};
const SER=[0,
{n:'Solís',c:'#D9B24C',ip:'73 a 43',d:'Argiudol vértico. Lomas muy suaves del centro y del este, con mucha arcilla abajo; drena con lentitud.'},
{n:'Portela',c:'#EBD596',ip:'70 a 40',d:'Argiudol vértico. Lomas y laderas del noreste, asociada a la Solís y a la Río Tala.'},
{n:'Mercedes',c:'#8DB55A',ip:'90 a 51',d:'Argiudol típico. Lomas suavemente onduladas del sur, suelo profundo.'},
{n:'Capitán Sarmiento',c:'#4F9A80',ip:'86 a 75',d:'Argiudol abrúptico. Lomas del noroeste, suelo profundo y parejo.'},
{n:'Gouin',c:'#B58B66',ip:'53 a 33',d:'Argiudol ácuico. Lomas planas del oeste con bajos entre medio, algo pobre de drenaje.'},
{n:'Suipacha',c:'#E3A08A',ip:'sin ficha',d:'Argialbol típico. Planos altos con charcas del oeste, asociada a la Gowland.'},
{n:'Río Tala',c:'#B9553A',ip:'67 a 31',d:'Paleudol petrocálcico. Laderas del arroyo de Giles y del Areco, con la tosca cerca.'},
{n:'Azcuénaga',c:'#9A78B4',ip:'34',d:'Natracualf mólico. Pendientes largas con microdepresiones, al sudeste; suelo con sodio.'},
{n:'Lima y Tomás Jofré',c:'#24457F',ip:'41',d:'Argiacuoles. Las cubetas, hoyas cerradas con agua parte del año.'},
{n:'Complejos de valles y bajos',c:'#5B93CE',ip:'25 a 10',d:'Suelos hidromórficos y alcalinos sin separar, junto a los arroyos y en las cañadas del oeste.'},
{n:'Sin clasificar',c:'#9A9AA2',ip:'',d:'Ciudad, pueblos, lagunas y tierra removida.'}];
const TAX=[['Argiudol típico','#8DB55A'],['Argiudol vértico','#D9B24C'],['Argiudol ácuico','#B58B66'],['Argiudol abrúptico','#4F9A80'],['Argialbol típico','#E3A08A'],['Paleudol petrocálcico','#B9553A'],['Argiacuol','#24457F'],['Natracualf','#9A78B4'],['Complejo sin separar','#5B93CE'],['Sin clasificar','#9A9AA2']];
const taxDe=q=>{const t=q.t;return /Miscel|Lagun/.test(t)||q.s==='L'||q.s==='M'?10:/dol t/.test(t)&&/Argiudol/.test(t)?1:/Argiudol v/.test(t)?2:/Argiudol a[ck]/.test(t)&&!/abr/.test(t)?3:/abr/.test(t)?4:/Argialbol/.test(t)?5:/Paleudol/.test(t)?6:/Argiacuol/.test(t)?7:/Natracu/.test(t)?8:/ompl/.test(t)?9:10};
const CLA=['I','II','III','IV','V','VI','VII','VIII'],LIM={w:1,ws:2,s:3,es:4,ew:4,e:5};
const C2=a=>a.map(([n,c,d])=>({n,c,d}));
const TEMAS={
alt:{g:'Relieve',n:'Altimetría',u:'metros sobre el nivel del mar',f:'Terrain Tiles',k:C2([['menos de 20','#3E8F6A'],['20 a 25','#63A86F'],['25 a 30','#8FBF78'],['30 a 35','#B9D285'],['35 a 40','#E2DF95'],['40 a 45','#EBCB7C'],['45 a 50','#DDAE62'],['50 a 55','#C58F4F'],['más de 55','#A9713F']])},
pend:{g:'Relieve',n:'Pendiente',u:'metros de desnivel por kilómetro',f:'Terrain Tiles',k:C2([['menos de 3','#F4F0D8'],['3 a 5','#F5D98A'],['5 a 10','#EFA94E'],['10 a 20','#D9682F'],['más de 20','#9C2F23']])},
can:{g:'Relieve',n:'Altura sobre la cañada',u:'metros sobre el curso que le toca',f:'Terrain Tiles',k:C2([['menos de 1,2','#2C6DB0'],['1,2 a 3','#7FB2DC'],['3 a 6','#CFE3EE'],['6 a 10','#EAD9A8'],['más de 10','#C9A060']])},
subc:{g:'Agua',n:'Cuencas y subcuencas',u:'azul al Areco, verde al de la Cruz, ocre al Luján',f:'cálculo sobre el relieve',k:C2([['de Giles','#1F5C99'],['Suero','#4E8CC4'],['de la Noria','#86B6DD'],['Areco directo','#BBD6EC'],['El Sauce','#2C7A4B'],['de la Cruz directo','#8CC49A'],['Lennon','#56A06F'],['Moyano','#B0672A'],['Grande','#D08A45'],['Chico','#E6AE6E'],['Leguizamón','#F0CC9A'],['Luján directo','#F7E6C8']])},
aneg:{g:'Agua',n:'Bajos y anegamiento',u:'suelos hidromórficos y altura sobre la cañada',f:'INTA y relieve',k:C2([['valles y cañadas','#2C6DB0'],['cubetas','#173C78'],['otro suelo, a menos de 1,2 m del cauce','#8FC1E3'],['el resto','#EFE6CC']])},
serie:{g:'Suelos',n:'Series de suelos',u:'serie que domina en cada unidad',f:'INTA 1:50.000',k:SER.slice(1)},
taxo:{g:'Suelos',n:'Taxonomía',u:'subgrupo del suelo que domina',f:'INTA 1:50.000',k:C2(TAX)},
cap:{g:'Suelos',n:'Capacidad de uso',u:'clases del I al VIII, el I casi no tiene límites',f:'INTA 1:50.000',k:C2([['I','#8CCB6B','casi sin limitaciones'],['II','#F6E04B','limitaciones leves'],['III','#E8756A','limitaciones severas'],['IV','#6CA6DD','limitaciones muy severas'],['V','#1F6B3C','agua que no se puede sacar'],['VI','#F0922B','sólo campo natural y pasturas'],['VII','#8E5B34','campo natural, con cuidados'],['VIII','#9A9AA2','ciudad, pueblos, lagunas']])},
lim:{g:'Suelos',n:'Limitación principal',u:'por qué ese suelo no es de clase I',f:'INTA 1:50.000',k:C2([['agua','#3F7FC4'],['agua y suelo','#93C0E2'],['suelo','#B08A68'],['erosión, con suelo o agua','#E2A15F'],['erosión','#C2542F'],['ninguna de peso, o ciudad','#C9D8B0']])},
ip:{g:'Suelos',n:'Índice de productividad',u:'de 0 a 100',f:'INTA, hoja 3560-11',k:C2([['menos de 30','#F3EBD0'],['30 a 45','#D8DD9B'],['45 a 60','#A8C974'],['60 a 75','#66A64F'],['más de 75','#2C7336'],['sin ficha','#C3C3C9']])},
cob:{g:'Cobertura y uso',n:'Cobertura del suelo',u:'2021',f:'ESA WorldCover',k:C2([['cultivo','#EBCB62'],['pasto','#A9D27C'],['árboles','#2F6B3C'],['construido','#CC3B2E'],['agua','#3A7FC2']])},
rot:{g:'Cobertura y uso',n:'Cultivos 2020/21',u:'verano 2021, con el invierno anterior',f:'INTA, Mapa Nacional de Cultivos',k:C2([['soja sola','#E9C545'],['soja después de un cultivo de invierno','#B77A1E'],['maíz','#E5823A'],['sin cultivo extensivo','#A9D27C'],['enmascarado, ciudad','#9A9AA2']])},
parc:{g:'Cobertura y uso',n:'Tamaño de las parcelas',u:'hectáreas de cada parcela rural',f:'parcelario municipal completo, zonas del COU 2024',k:C2([['menos de 5','#7A1F4F'],['5 a 25','#B23A6B'],['25 a 50','#DB6F8A'],['50 a 100','#EFA5A6'],['100 a 200','#F7CFC0'],['200 a 400','#D8DCC0'],['más de 400','#8FB08C'],['parcelas urbanas','#6F7482'],['calles, caminos, vías y agua','#CBCBD0']])},
amb:{g:'Ecosistema',n:'Ambientes',u:'pasto que no se vio sembrado desde 2000, pasto que se turna, monte, cultivo y agua',f:'GLAD, Impact Observatory, ESA, INTA y relieve; elaboración propia',k:C2([['pasto viejo, en el bajo','#1F8F80','estimado por satélite, a comprobar en el campo'],['pasto viejo, en la loma','#86B52B','estimado por satélite, a comprobar en el campo'],['pasto que se turna','#D3E3A6'],['monte y árboles','#2B5A3A'],['cultivo sobre el bajo','#D98B45'],['cultivo en la loma','#F3E2AE'],['agua','#3A7FC2'],['ciudad y pueblos','#7D6E7A']])},
dens:{g:'Población',n:'Densidad de población',u:'habitantes por km², por radio censal',f:'INDEC, censo 2010',k:C2([['menos de 2','#FBF0DC'],['2 a 5','#F8D3A6'],['5 a 20','#F1A56B'],['20 a 200','#DB6B43'],['200 a 2.000','#AE3529'],['más de 2.000','#6B1420']])},
pago:{g:'Planificación',n:'Pagos (propuesta del Plan)',u:'los nueve Pagos que propone el Plan de Ordenamiento Territorial',f:'municipio',k:C2([['Tuyutí','#8FBF9F'],['Heavy','#C9B27C'],['Producción Norte','#E8B65A'],['Producción Sur','#D98A4E'],['Cañada de Giles','#6FA6CF'],['Campo y Ciudad','#D98CA0'],['de a Caballo','#B79AC8'],['Cañada de la Cruz','#7FC4C0'],['Recuperación','#C96A5A'],['Ciudad','#8A8A94']])}};
for(const k in TEMAS)TEMAS[k].k.unshift(null);
const VEC=[['Agua',[['agu','Arroyos'],['lag','Lagunas y tajamares']]],['Ecosistema',[['ori','Orillas de los arroyos'],['esf','Dónde se anotaron especies']]],['Relieve',[['cur','Curvas de nivel, cada 2,5 m']]],['Circulación',[['via','Rutas pavimentadas'],['cmi','Caminos de tierra'],['rie','Ferrocarriles']]],['Lo que hay hoy',[['lug','Pueblos y parajes'],['act','Galpones, hornos y corrales'],['edi','Edificación rural, 2022'],['pag','Pagos que propone el Plan']]],['Mensuras, 1826 a 1923',[['men','Campos mensurados'],['cam','Caminos y telégrafo'],['pts','Casas y puestos']]]];
/* tema de fondo, capas prendidas, clases destacadas y rótulos de cada capítulo */
const PRE={situacion:{t:'',c:['agu','via','lug'],r:['vecT']},relieve:{t:'alt',c:['cur','agu','lug'],r:['agT']},pendiente:{t:'pend',c:['agu','lug']},vientos:{t:'',c:[],r:['vie']},cuencas:{t:'subc',c:['agu','lug'],r:['cuT','agT']},red:{t:'',c:['agu','lag'],r:['redT']},bajos:{t:'aneg',c:['agu','lag','lug']},suelos:{t:'serie',c:['agu'],r:['sueT']},capacidad:{t:'cap',c:['agu','lug']},verde:{t:'cob',s:[2,3],c:['agu','lug']},huellas:{t:'',c:['agu','men','cam','pts'],r:['cab']},gente:{t:'dens',c:[],r:['pob']},rieles:{t:'',c:['cmi','via','rie','lug'],r:['rutT']},uso:{t:'cob',c:['agu','via','lug']},cultivos:{t:'rot',c:['agu','lug']},parcelas:{t:'parc',c:['via','lug','act']},ambientes:{t:'amb',c:['agu','lug']},habitantes:{t:'amb',c:['agu','lug']},orillas:{t:'',c:['ori','lug'],r:['agT']},registros:{t:'',c:['esf','agu','lug']},cruce:{t:'serie',b:'cob',c:['agu','lug']},horizonte:{t:'',c:['agu','lug'],r:['rum']},pagos:{t:'pago',c:['agu','pag'],r:['pagT']},limite:{t:'',c:['lug'],r:['men0','vecT']}};
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const ETP=[133,105,91,57,37,22,20,30,42,66,93,123];
const HIP=[['menos de 20',.4],['20 a 25',2.1],['25 a 30',5.2],['30 a 35',10.5],['35 a 40',13.6],['40 a 45',11.7],['45 a 50',17.7],['50 a 55',25.2],['más de 55',13.4]];
const SUB=[['El Sauce',174,2],['Moyano',164,3],['de Giles',148,1],['Areco, directo y otros',158,1],['Grande',143,3],['de la Cruz, directo',87,2],['Suero',61,1],['Lennon',51,2],['de la Noria',49,1],['Chico',39,3],['Leguizamón',20,3],['Vagues',15,1],['del Oro y otros',12,3]].sort((a,b)=>b[1]-a[1]);
const VT={relieve:['situacion','relieve','pendiente'],clima:['vientos'],agua:['cuencas','red','bajos'],suelos:['suelos','capacidad'],vida:['verde'],huellas:['huellas'],gente:['gente'],rieles:['rieles'],rural:['uso','cultivos','parcelas'],riesgos:['bajos'],ecosistema:['ambientes','habitantes','orillas','registros'],horizonte:['horizonte'],pagos:['pagos','limite'],fuentes:['situacion']};
const VISTAS={situacion:'Situación',relieve:'Altimetría',pendiente:'Pendiente',vientos:'Vientos',cuencas:'Cuencas',red:'Arroyos',bajos:'Bajos',suelos:'Suelos',capacidad:'Capacidad de uso',verde:'Vegetación',huellas:'Huellas',gente:'Población',rieles:'Circulación',uso:'Cobertura',cultivos:'Cultivos',parcelas:'Parcelas',ambientes:'Ambientes',habitantes:'Habitantes',orillas:'Orillas',registros:'Registros',cruce:'Cruce',horizonte:'Horizonte',pagos:'Pagos del Plan',limite:'Límite'};
const RED={'Río Areco':[-59.5,-34.232],'Arroyo de Giles':[-59.375,-34.32],'Arroyo Suero':[-59.505,-34.37],'Arroyo de la Noria':[-59.44,-34.392],'Arroyo El Sauce':[-59.29,-34.415],'Arroyo de la Cruz':[-59.225,-34.365],'Arroyo Lennon':[-59.25,-34.31],'Arroyo Grande':[-59.525,-34.55],'Arroyo Chico':[-59.44,-34.56],'Arroyo Moyano':[-59.66,-34.56],'Arroyo Leguizamón':[-59.575,-34.59],'Arroyo Vagues':[-59.5,-34.325],'Arroyo del Oro':[-59.375,-34.54],'Río Luján':[-59.33,-34.625]};
const RUMBOS=['norte','nornoreste','noreste','estenoreste','este','estesudeste','sudeste','sudsudeste','sur','sudsudoeste','sudoeste','oestesudoeste','oeste','oestenoroeste','noroeste','nornoroeste'];

/* ---------- gráficos ---------- */
const tip=$('#tip');
const conTip=(e,t)=>{e.addEventListener('pointermove',v=>{tip.textContent=t;tip.style.display='block';tip.style.left=Math.min(innerWidth-tip.offsetWidth-8,v.clientX+14)+'px';tip.style.top=Math.max(6,v.clientY-40)+'px'});e.addEventListener('pointerleave',()=>tip.style.display='none')};
const tx=(p,x,y,t,a={})=>{const e=el('text',{x,y,...a},p);e.textContent=t;return e};
const barraR=(x,y,w,hh)=>{const r=Math.min(4,w/2);return`M${x} ${y}h${w-r}q${r} 0 ${r} ${r}v${hh-2*r}q0 ${r} ${-r} ${r}h${-(w-r)}z`};
const tabla=(q,cab,fil)=>{const t=h('table'),r=t.appendChild(h('thead')).appendChild(h('tr'));cab.forEach((c,i)=>r.append(h('th',i?{class:'n'}:{},c)));const b=t.appendChild(h('tbody'));fil.forEach(f=>{const r=b.appendChild(h('tr'));f.forEach((c,i)=>r.append(h('td',i?{class:'n'}:{},c)))});$(q).append(t)};
const red=v=>v>=1000?Math.round(v/10)*10:Math.round(v);let AR={};
const visible=()=>$$('.texto .chart').find(s=>s.clientWidth&&s.id!=='perfil')?.clientWidth||0;
const graficos=()=>{
 const W=Math.max(300,visible()||620);
 const hbar=(q,F,o={})=>{const s=$(q);if(!s)return;s.replaceChildren();const g=32,L=o.L||150,H=F.length*g+2,mx=Math.max(...F.map(f=>f.v));s.setAttribute('viewBox',`0 0 ${W} ${H}`);F.forEach((f,i)=>{const w=Math.max(3,f.v/mx*(W-L-(o.R||62))),y=i*g+4;tx(s,L-10,y+15,f.n,{'text-anchor':'end'});const b=el('path',{d:barraR(L,y,w,20),style:`fill:${f.c||'var(--c1)'}`},s);conTip(b,f.t);tx(s,L+w+8,y+15,f.e,{class:'v'})})};
 const ar=(q,t,o={})=>{const A=AR[t];if(!A)return;const F=TEMAS[t].k.map((c,i)=>c&&!(o.n&&i>o.n)&&{n:c.n+(o.u||''),v:A[i],e:nf(o.km?A[i]/100:red(A[i])),c:c.c,t:`${c.n}: ${nf(red(A[i]))} hectáreas, ${nf(A[i]/1135,1)} % del partido`}).filter(Boolean);if(o.ord)F.sort((a,b)=>b.v-a.v);if(o.inv)F.reverse();hbar(q,F,o)};
 ar('#gHip','alt',{L:122,inv:1,u:' m'});ar('#gSub','subc',{L:158,ord:1,km:1});ar('#gSue','serie',{L:200,ord:1});ar('#gCap','cap',{L:90});ar('#gCob','cob',{L:96});ar('#gVer','rot',{L:W<460?170:270});ar('#gPar','parc',{L:150,n:7});ar('#gPen','pend',{L:110});ar('#gAmb','amb',{L:W<460?150:176});
 {const s=$('#gGeo');s.replaceChildren();const H=400;s.setAttribute('viewBox',`0 0 ${W} ${H}`);const y=m=>16+m/470*(H-26),x0=54,cw=Math.min(150,W*.26);
  [[0,30,'Pampeano','limo pardo traído por el viento, con tosca','#C9A36B','la napa'],[30,55,'Arenas Puelches','el lecho de un río antiguo','#E8D28A','agua dulce, la que se bombea'],[55,175,'Formación Paraná','arcillas verdes, un mar','#7FA38C','agua salada'],[175,453,'Arcillas y areniscas rojas','tierra firme, clima seco','#B9694F','agua salada, casi desconocida'],[453,470,'Basamento cristalino','la roca más vieja','#70707C','']].forEach(([a,b,n,t,c,g],i)=>{const r=el('rect',{x:x0,y:y(a)+(a?1:0),width:cw,height:y(b)-y(a)-1,style:`fill:${c}`},s);conTip(r,`${n}: ${t}`);const X=x0+cw+14,Y=[14,68,122,y(290),y(458)][i];el('line',{x1:x0+cw,x2:X-4,y1:y((a+b)/2),y2:Y,class:'eje'},s);tx(s,X,Y+(i===4?4:0),n,{class:'v'});if(i<4){tx(s,X,Y+16,t.length*6.6>W-X?t.split(',')[0]:t);tx(s,X,Y+31,g)}});
  for(const m of[0,100,200,300,400])tx(s,x0-8,y(m)+5,m+' m',{'text-anchor':'end'})}
 {const s=$('#gPob');s.replaceChildren();const H=250;s.setAttribute('viewBox',`0 0 ${W} ${H}`);const x=y=>44+(y-1869)/(2022-1869)*(W-44-58),y=v=>H-28-v/30000*(H-48);
  for(const v of[0,10000,20000,30000]){el('line',{x1:44,x2:W-8,y1:y(v),y2:y(v),class:'eje'},s);tx(s,38,y(v)+4,v?nf(v):'0',{'text-anchor':'end'})}
  for(const a of[1869,1914,1960,2022])tx(s,x(a),H-8,a,{'text-anchor':a===1869?'start':'middle'});
  const d=POB.map((p,i)=>(i?'L':'M')+x(p[0]).toFixed(1)+' '+y(p[1]).toFixed(1)).join('');
  el('path',{d:d+`L${x(2022)} ${y(0)}L${x(1869)} ${y(0)}z`,fill:'var(--c1)','fill-opacity':.1},s);el('path',{d,fill:'none',stroke:'var(--c1)','stroke-width':2,'stroke-linejoin':'round'},s);
  POB.forEach(p=>{el('circle',{cx:x(p[0]),cy:y(p[1]),r:4.5,fill:'var(--c1)',stroke:'var(--sheet)','stroke-width':2},s);const c=el('circle',{cx:x(p[0]),cy:y(p[1]),r:15,fill:'transparent'},s);conTip(c,`${p[0]}: ${nf(p[1])} habitantes`)});
  tx(s,x(2022),y(26510)-12,nf(26510),{class:'v','text-anchor':'middle'});tx(s,x(1869)+8,y(3820)-10,nf(3820),{class:'v'})}
 {const s=$('#gLug');s.replaceChildren();const g=34,H=GENTE.length*g+4,L=150;s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  GENTE.forEach(([n,v],i)=>{const w=Math.max(3,v/19362*(W-L-60)),y=i*g+6;tx(s,L-10,y+15,n,{'text-anchor':'end'});const b=el('path',{d:barraR(L,y,w,20),fill:'var(--c1)'},s);conTip(b,`${n}: ${nf(v)} personas, ${nf(v/26399*100,1)} %`);tx(s,L+w+8,y+15,nf(v),{class:'v'})})}
};
tabla('#tPob',['Censo','Habitantes'],POB.map(p=>[String(p[0]),nf(p[1])]));
{const t=h('table');t.innerHTML='<thead><tr><th>Serie</th><th>Qué es y dónde</th><th class="n">Índice de productividad</th></tr></thead>';const b=t.appendChild(h('tbody'));SER.slice(1,11).forEach(q=>{const r=b.appendChild(h('tr'));r.append(h('td',{},q.n),h('td',{},q.d),h('td',{class:'n'},q.ip))});$('#tSue').append(t,h('p',{class:'nota'},'El índice va de 0 a 100 y se muestra de la mejor fase a la más limitada de cada serie.'))}
let anchoG=0;const mide=()=>{const w=visible();if(w&&w!==anchoG){anchoG=w;graficos()}};new ResizeObserver(mide).observe($('main'));
window.GEO={$,$$,el,h,nf,tx,tabla,MES,ETP,tip,propio:()=>false};
ORD.forEach(k=>{const p=PAGOS[k],d=h('details',{name:'pago','data-p':k}),s=h('summary');s.append(h('b',{},p.n),h('span',{},nf(p.ha)+' ha'));d.append(s,h('p',{},p.t));$('#listaPagos').append(d)});

/* ---------- pestañas ---------- */
const PEST=$$('#tabs a').map(a=>[a.dataset.ir,a.textContent]);
const deQue=id=>{if(id==='mapa-tab'||id==='mapa')return'mapa';if(PEST.some(p=>p[0]===id))return id;const e=id?document.getElementById(id):null;return e?.closest('[data-tab]')?.dataset.tab||'tierra'};
const abreT=(id,mueve=true)=>{const t=deQue(id),b=document.body,nueva=b.dataset.tab!==t;tip.style.display='none';
 if(nueva){b.dataset.tab=t;b.classList.remove('dos');$('#bCru').setAttribute('aria-pressed',false);$('#bCru').textContent='Cruzar dos temas';
  $$('main>[data-tab]').forEach(s=>s.hidden=s.dataset.tab!==t);
  $$('#tabs a').forEach(a=>{const o=a.dataset.ir===t;o?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(o){const n=$('#tabs');n.scrollLeft=a.offsetLeft-n.clientWidth/2+a.offsetWidth/2}});
  const i=PEST.findIndex(p=>p[0]===t),q=[PEST[i-1],PEST[i+1]];$('#sigue').replaceChildren(...q.map((p,k)=>p?h('a',{href:'#'+(p[0]==='mapa'?'mapa-tab':p[0]),class:k?'sig':'ant'},(k?'':'← ')+p[1]+(k?' →':'')):h('span')));
  mide();window.GEO.acomoda?.(t)}
 if(id==='cruce'){window.GEO.cruza?window.GEO.cruza(true):b.dataset.abre=1}
 if(mueve){const e=document.getElementById(id),r=document.documentElement;r.style.scrollBehavior='auto';if(e&&e.closest('main')&&id!==t&&e.offsetParent)e.scrollIntoView();else scrollTo(0,0);r.style.scrollBehavior=''}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const id=a.getAttribute('href').slice(1);try{history.pushState(null,'','#'+id)}catch{}abreT(id)});
addEventListener('popstate',()=>abreT(location.hash.slice(1)));addEventListener('hashchange',()=>abreT(location.hash.slice(1)));
/* la llanura en cortes: cada línea recorre el terreno de oeste a este */
abreT(location.hash.slice(1),!!location.hash);

/* ---------- mapa ---------- */
const svg=$('#mapa'),lienzo=$('#lienzo');
const inicia=async D=>{
 const {w,h:hh,res}=D,img=new Image();img.src=D.png;await img.decode();
 const cv=document.createElement('canvas');cv.width=w;cv.height=hh;const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(img,0,0);const px=cx.getImageData(0,0,w,hh).data;
 const N=w*hh,E=new Float32Array(N),cue=new Uint8Array(N),dir=new Uint8Array(N),alt=new Float32Array(N);
 for(let i=0;i<N;i++){E[i]=D.e0+px[4*i]*D.ek;cue[i]=px[4*i+1]>>4;dir[i]=px[4*i+1]&15;alt[i]=px[4*i+2]/10}
 {const k=[.06,.24,.4,.24,.06],T=new Float32Array(N);for(let y=0;y<hh;y++)for(let x=0;x<w;x++){let s=0;for(let j=-2;j<3;j++)s+=k[j+2]*E[y*w+Math.min(w-1,Math.max(0,x+j))];T[y*w+x]=s}for(let y=0;y<hh;y++)for(let x=0;x<w;x++){let s=0;for(let j=-2;j<3;j++)s+=k[j+2]*T[Math.min(hh-1,Math.max(0,y+j))*w+x];E[y*w+x]=s}}
 const mk=document.createElement('canvas');mk.width=w;mk.height=hh;const mx=mk.getContext('2d');const pth=rs=>rs.map(r=>'M'+r.map(p=>p.join(' ')).join('L')+'z').join('');const pln=ls=>ls.map(l=>'M'+l.map(p=>p.join(' ')).join('L')).join('');
 mx.fill(new Path2D(pth(D.partido)));const md=mx.getImageData(0,0,w,hh).data,den=new Uint8Array(N);for(let i=0;i<N;i++)den[i]=md[4*i+3]>127?1:0;

 const G={};const gr=(n,p=svg)=>G[n]=el('g',{class:'g','data-g':n},p);
 const imS=gr('sat');imS.style.display='inline';
 const imR=el('image',{width:w,height:hh,preserveAspectRatio:'none'},gr('rel')),imO=el('image',{width:w,height:hh,preserveAspectRatio:'none',style:'mix-blend-mode:multiply'},gr('ovl')),imH=el('image',{width:w,height:hh,preserveAspectRatio:'none'},gr('hor'));
 const urls=new Map,pone=(im,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=hh;const x=c.getContext('2d'),d=x.createImageData(w,hh);fn(d.data);x.putImageData(d,0,0);const v0=vista;c.toBlob(b=>{if(!b||(im===imO&&vista!==v0))return;const u=URL.createObjectURL(b),v=urls.get(im);urls.set(im,u);im.setAttribute('href',u);if(v)setTimeout(()=>URL.revokeObjectURL(v),1500)})};
 const rgb=v=>v.split(',').map(Number),hex=v=>{const n=parseInt(v.slice(1),16);return[n>>16,n>>8&255,n&255]};
 const esOsc=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
 /* fondo, orden y opacidad: lo que cada uno acomoda se guarda en su navegador */
 const ORD0=['lug','act','edi','rie','via','cmi','pts','cam','men','ori','agu','lag','cur','pag','esf','tema'],K0=()=>({o:[...ORD0],op:{},t:.92,sat:false,so:1,rel:true,ro:1,an:null});let K=K0();try{const q=JSON.parse(localStorage.getItem('giles-capas'));if(q&&Array.isArray(q.o)&&q.o.length===ORD0.length&&ORD0.every(k=>q.o.includes(k)))K={...K,...q}}catch{}
 const guarda=()=>{try{localStorage.setItem('giles-capas',JSON.stringify(K))}catch{}};
 const oscM=()=>esOsc()||K.sat;
 const relieve=()=>{const osc=oscM(),a=osc?[13,42,71]:[232,233,235],b=osc?[44,88,132]:[250,250,247];pone(imR,d=>{for(let y=0;y<hh;y++)for(let x=0;x<w;x++){const i=y*w+x,x1=Math.min(w-1,x+1),x0=Math.max(0,x-1),y1=Math.min(hh-1,y+1),y0=Math.max(0,y-1);const gx=(E[y*w+x1]-E[y*w+x0])/(2*res),gy=(E[y1*w+x]-E[y0*w+x])/(2*res);let t=Math.min(1,Math.max(0,(E[i]-18)/39));const s=(gx+gy)*(osc?16:14);const f=den[i]?1:.62;const k=4*i;for(let c=0;c<3;c++){let v=a[c]+(b[c]-a[c])*t;v+=Math.max(-46,Math.min(46,s*(osc?120:230)));if(f<1){const m=osc?[12,39,66][c]:[238,238,234][c];v=v*.42+m*.58}d[k+c]=v}d[k+3]=255}})};
 /* temas: una clase por celda, a 31,5 metros */
 const W2=2*w,H2=2*hh,N4=4*N,CL={},RAS={};
 const st={t:'',b:'',op:K.t,solo:new Set,cel:null,c:new Set,r:[]};let propio=false;
 const lee=async u=>{const m=new Image();m.src=u;await m.decode();const c=document.createElement('canvas');c.width=W2;c.height=H2;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(m,0,0);const p=x.getImageData(0,0,W2,H2).data,A=new Uint8Array(N4);for(let i=0;i<N4;i++)A[i]=p[4*i];return A};
 const corte=(v,c)=>{let n=1;for(const q of c)if(v>=q)n++;return n};
 const UNI=D.uni;const deUni=f=>{const L=new Uint8Array(256);UNI.forEach((q,i)=>L[i+1]=f(q));const A=new Uint8Array(N4),U=RAS.uni;for(let i=0;i<N4;i++)A[i]=L[U[i]];return A};
 const rem=(k,m)=>{const A=new Uint8Array(N4),R=RAS[k],U=RAS.uni;for(let i=0;i<N4;i++)if(U[i])A[i]=m[R[i]]??R[i];return A};
 const de1=f=>{const A=new Uint8Array(N4),U=RAS.uni;for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const i=y*W2+x;if(U[i])A[i]=f((y>>1)*w+(x>>1),x,y)}return A};
 const HACE={alt:()=>de1((i,x,y)=>corte(cota(Math.min(w-2,Math.max(0,x/2-.25)),Math.min(hh-2,Math.max(0,y/2-.25))),[20,25,30,35,40,45,50,55])),
  pend:()=>{let Z=Float32Array.from(E);for(let n=0;n<3;n++){const T=new Float32Array(N);for(let y=0;y<hh;y++)for(let x=0;x<w;x++){let s=0;for(let j=-2;j<3;j++)s+=Z[y*w+Math.min(w-1,Math.max(0,x+j))];T[y*w+x]=s/5}for(let y=0;y<hh;y++)for(let x=0;x<w;x++){let s=0;for(let j=-2;j<3;j++)s+=T[Math.min(hh-1,Math.max(0,y+j))*w+x];Z[y*w+x]=s/5}}return de1(i=>corte(Math.hypot(Z[i+1]-Z[i-1],Z[i+w]-Z[i-w])/(2*res)*1000,[3,5,10,20]))},
  can:()=>de1(i=>corte(alt[i],[1.2,3,6,10])),subc:()=>RAS.subc,
  aneg:()=>{const F=clase('serie'),A=de1(i=>alt[i]<1.2?3:4);for(let i=0;i<N4;i++)if(F[i]===10)A[i]=1;else if(F[i]===9)A[i]=2;return A},
  serie:()=>deUni(FAM),taxo:()=>deUni(taxDe),cap:()=>deUni(q=>CLA.indexOf(q.cap.replace(/[wes]/g,''))+1||8),lim:()=>deUni(q=>LIM[q.cap.replace(/[IVX]/g,'')]||6),ip:()=>deUni(q=>q.ip&&!q.e?corte(q.ip,[30,45,60,75]):6),
  cob:()=>rem('cob',{4:1,3:2,1:3,5:4,7:5}),rot:()=>rem('rot',{5:4,6:5}),parc:()=>rem('parc',{0:9}),dens:()=>RAS.dens,pago:()=>RAS.pago,amb:()=>RAS.amb};
 const clase=t=>CL[t]||(CL[t]=HACE[t]());
 let TOT=1;const areas=t=>{const A=clase(t),n=new Float64Array(TEMAS[t].k.length);for(let i=0;i<N4;i++)n[A[i]]++;return Array.from(n,v=>v*113500/TOT)};
 const LISO=['alt','cob','rot','pend','can','amb'];
 const aIm=(im,W0,H0,fn,ok)=>{const c=document.createElement('canvas');c.width=W0;c.height=H0;const x=c.getContext('2d'),d=x.createImageData(W0,H0);fn(d.data);x.putImageData(d,0,0);c.toBlob(b=>{if(!b||!ok())return;const u=URL.createObjectURL(b),v=urls.get(im);urls.set(im,u);im.setAttribute('href',u);if(v)setTimeout(()=>URL.revokeObjectURL(v),1500)})};
 let turno=0;
 let SH=null;const sombra=()=>{if(SH)return SH;SH=new Float32Array(N).fill(1);for(let y=1;y<hh-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;SH[i]=1+Math.max(-.22,Math.min(.22,((E[i+1]-E[i-1])+(E[i+w]-E[i-w]))/(2*res)*17))}return SH};
 const pintaT=()=>{const n=++turno,os=oscM(),so2=os?sombra():null;imO.style.opacity=st.op;imO.style.mixBlendMode=os?'normal':'multiply';if(!st.t||!RAS.uni){imO.removeAttribute('href');return}
  const A=clase(st.t),B=st.b?clase(st.b):null,ca=TEMAS[st.t].k.map(c=>c&&hex(c.c)),cb=st.b?TEMAS[st.b].k.map(c=>c&&hex(c.c)):null,ln=!LISO.includes(st.t),so=st.solo,cel=st.cel,RJ=os?[255,155,176].map(v=>v/.74):[179,32,62];
  aIm(imO,W2,H2,d=>{for(let y=0,i=0;y<H2;y++)for(let x=0;x<W2;x++,i++){const q=A[i];if(!q)continue;const k=4*i;let c=ca[q],a=255;
    if(cel){if(q===cel[0]&&B[i]===cel[1])c=RJ;else a=60}
    else{if(so.size&&!so.has(q))a=26;if(B&&(x+y)%12<5)c=cb[B[i]]||c}
    const e=(ln&&!cel&&(A[i+1]!==q||A[i+W2]!==q)?.72:1)*(os?.74*so2[(y>>1)*w+(x>>1)]:1);d[k]=c[0]*e;d[k+1]=c[1]*e;d[k+2]=c[2]*e;d[k+3]=a}},()=>n===turno)};

 /* vectores */
 const camino=(p,d,c,s)=>el('path',{d,class:c,...(s?{style:s}:{})},p);
 gr('vec').style.display='inline';D.vecinos.forEach(v=>v.l.length&&camino(G.vec,pln(v.l),'vec'));
 gr('pag');
 const nomP=k=>PAGOS[k].n;const clicP=(e,k)=>e.addEventListener('click',()=>eligeP(k,true));
 D.pagos.forEach(p=>{const q=PAGOS[p.s];const d=pth(p.r);if(!q){camino(G.pag,d,'pag','fill:transparent');return}
  const a=camino(G.pag,d,'pag','fill:var(--carmin);fill-opacity:0');a.dataset.p=p.s;clicP(a,p.s);conTip(a,q.n)});
 {const cp=el('clipPath',{id:'dentro'},svg);el('path',{d:pth(D.partido)},cp)}
 gr('cur');D.curvas.forEach(c=>{const d=pln(c.l);camino(G.cur,d,'cur2',c.z%10?'':'stroke-width:1.7;stroke-opacity:1');const f=camino(G.cur,d,'cur2','stroke:transparent;stroke-width:9');conTip(f,`Curva de ${nf(c.z,c.z%5?1:0)} m`)});
 gr('lag');D.lagunas.forEach(l=>camino(G.lag,'M'+l.map(p=>p.join(' ')).join('L')+'z','lgn'));
 gr('agu');{const cp=el('clipPath',{id:'fuera'},svg);el('path',{d:`M0 0H${w}V${hh}H0z`+pth(D.partido),'clip-rule':'evenodd'},cp);const af=el('g',{opacity:.5,'clip-path':'url(#fuera)'},G.agu),de=el('g',{},G.agu),cl=el('g',{'clip-path':'url(#dentro)'},G.agu);D.agua.forEach(a=>{const d=pln(a.l);if(!a.z)camino(af,d,'agu',`stroke-width:${!a.n?.9:a.n.startsWith('Río')?2.6:1.5}`);else camino(cl,d,'zan');if(a.n){const f=camino(cl,d,'agu','stroke:transparent;stroke-width:14');conTip(f,`${a.n}${a.km>=.5?`: ${nf(a.km,1)} km en el partido`:''}`)}});[...D.ign].reverse().forEach(a=>camino(de,pln(a.l),'agu ag'+a.r))}
 gr('esf');{const z=D.eco.st;D.eco.esf.forEach(([x,y,n])=>conTip(el('rect',{x:x+1,y:y+1,width:z-2,height:z-2,class:'esf e'+(n<5?1:n<20?2:n<50?3:4)},G.esf),`${n} ${n===1?'especie anotada':'especies anotadas'} en este cuadrado de dos kilómetros`))}
 gr('ori');{const q=['arbolada','con pasto o junco','a medias','casi sin orilla'];[...D.eco.ori].reverse().forEach(o=>{const d=pln(o.l);camino(G.ori,d,'ori o'+o.c);conTip(camino(G.ori,d,'ori','stroke:transparent;stroke-width:12'),'Orilla '+q[o.c])})}
 gr('men');gr('men0');D.mensuras.forEach(m=>{const e=camino(G.men,pth(m.r),'men');e.dataset.y=m.y;camino(G.men0,pth(m.r),'men','stroke-opacity:.28')});
 gr('cam');D.caminos.forEach(c=>{const s=c.t!=='CAMINO'?'stroke:var(--ink);stroke-dasharray:5 4;stroke-width:1.5':'';const e=camino(G.cam,pln(c.l),'cam',s);e.dataset.y=c.y;const f=camino(G.cam,pln(c.l),'cam','stroke:transparent;stroke-width:12');f.dataset.y=c.y;conTip(f,`${c.n||(c.t==='CAMINO'?'Camino sin nombre':c.t==='TELÉGRAFO'?'Telégrafo':'Ferrocarril')}${c.y?', '+c.y:', sin fecha'}`)});
 gr('pts');D.puntos.forEach(p=>{if(p[0]==='c'||p[0]==='p')el('circle',{cx:p[1],cy:p[2],class:'pt '+p[0]},G.pts)});
 gr('cmi');gr('via');{const NK={n:'Ruta nacional',p:'Ruta provincial',q:'Camino vecinal pavimentado',t:'Camino provincial de tierra',v:'Camino vecinal de tierra',x:'Camino cerrado o dudoso'};const fu=el('g',{opacity:.4,'clip-path':'url(#fuera)'},G.via);D.vias.forEach(v=>camino(fu,pln(v.l),'rut'));for(const k of 'xvtqpn')D.red.filter(r=>r.k===k).forEach(r=>{const g='npq'.includes(k)?G.via:G.cmi,d=pln(r.l);camino(g,d,'cm-'+k);const f=camino(g,d,'cm-'+k,'stroke:transparent;stroke-width:12;stroke-dasharray:none');conTip(f,NK[k]+(r.n?' '+r.n:''))})}
 gr('rie');D.rieles.forEach(r=>{camino(G.rie,pln(r.l),'rie');const f=camino(G.rie,pln(r.l),'rie','stroke:transparent;stroke-width:14;stroke-dasharray:none');if(r.n)conTip(f,r.n)});
 gr('edi');D.edif.forEach(p=>el('circle',{cx:p[0],cy:p[1],class:'edi'},G.edi));gr('act');{const q={g:'Galpón',h:'Horno de ladrillo',f:'Corral de engorde'};D.act.forEach(p=>conTip(el('circle',{cx:p[1],cy:p[2],class:'act '+(p[0]==='g'?'gp':p[0])},G.act),q[p[0]]))}
 camino(svg,pth(D.partido),'lim');
 const rot=(g,x,y,t,c='',o={})=>{const e=el('text',{x,y,class:c,...o},G[g]);e.textContent=t;return e};
 const ll=(lo,la)=>{const g=D.geo,Np=g.N;const x=(lo+180)/360*Np-g.X0*256,y=(1-Math.log(Math.tan(la*Math.PI/180)+1/Math.cos(la*Math.PI/180))/Math.PI)/2*Np-g.Y0*256;return[x/g.f-g.x0,y/g.f-g.y0]};
 gr('lug');const L=D.lugares,OFF={'San Andrés de Giles':[0,-9,'middle'],Cucullú:[0,18,'middle'],'Villa Ruiz':[2,-9,'middle'],'Villa Espil':[0,-9,'middle'],Solís:[8,-6,'start']};
 for(const n in L){if(['La Valerosa','Km 108','San Alberto','Espora'].includes(n)){el('circle',{cx:L[n][0],cy:L[n][1],class:'lug',style:'r:calc(var(--u)*2.4px)'},G.lug);continue}
  el('circle',{cx:L[n][0],cy:L[n][1],class:'lug'},G.lug);const o=OFF[n]||[0,-9,'middle'];const e=rot('lug',L[n][0],L[n][1],n,'',{'text-anchor':o[2]});e.style.transform=`translate(calc(var(--u)*${o[0]}px),calc(var(--u)*${o[1]}px))`}
 gr('cab');el('circle',{cx:L['San Andrés de Giles'][0],cy:L['San Andrés de Giles'][1],class:'lug'},G.cab);
 gr('agT');[['Río Areco',-59.52,-34.232],['A.º de Giles',-59.383,-34.312],['A.º Suero',-59.505,-34.386],['A.º Grande',-59.548,-34.538],['A.º Chico',-59.447,-34.56],['A.º El Sauce',-59.29,-34.412],['A.º de la Cruz',-59.192,-34.388,'end'],['Río Luján',-59.33,-34.624]].forEach(([n,a,b,c])=>{const p=ll(a,b);rot('agT',p[0],p[1],n,'a',{'text-anchor':c||'middle'})});
 gr('redT');D.agua.filter(a=>a.n&&!a.z&&RED[a.n]!==0).forEach(a=>{const q=RED[a.n];if(!q)return;const p=ll(q[0],q[1]);rot('redT',p[0],p[1],a.n.replace('Arroyo','A.º'),'a'+(/Giles|Suero|Sauce|Grande|Moyano|Areco|Luján/.test(a.n)?'':' men2'),{'text-anchor':'middle'})});
 gr('sueT');[['Gouin',-59.655,-34.5],['Capitán Sarmiento',-59.545,-34.388],['Mercedes',-59.42,-34.525],['Solís',-59.29,-34.375],['Solís',-59.4,-34.4],['Río Tala',-59.455,-34.3],['Azcuénaga',-59.245,-34.485]].forEach(([n,a,b])=>{const p=ll(a,b);rot('sueT',p[0],p[1],n,'',{'text-anchor':'middle',style:'font-weight:700'})});
 gr('vie');
 gr('cuT');[['cuenca del Areco',-59.6,-34.415],['cuenca del Luján',-59.62,-34.545],['cuenca del arroyo de la Cruz',-59.3,-34.375]].forEach(([n,a,b])=>{const p=ll(a,b);rot('cuT',p[0],p[1],n,'',{'text-anchor':'middle',style:'font-weight:700'})});
 gr('rutT');[['RN 7',-59.68,-34.452],['RP 41',-59.468,-34.36],['RN 8',-59.36,-34.274],['RN 193',-59.27,-34.29]].forEach(([n,a,b])=>{const p=ll(a,b);rot('rutT',p[0],p[1],n,'',{'text-anchor':'middle',style:'fill:var(--carmin)'})});
 gr('vecT');[['San Antonio de Areco',-59.55,-34.27],['Carmen de Areco',-59.768,-34.365,'start'],['Exaltación de la Cruz',-59.19,-34.275,'end'],['Luján',-59.19,-34.53,'end'],['Mercedes',-59.45,-34.615],['Suipacha',-59.768,-34.585,'start']].forEach(([n,a,b,c])=>{const p=ll(a,b);rot('vecT',p[0],p[1],n,'m',{'text-anchor':c||'middle'})});
 const CEN={tuyuti:[-59.66,-34.5],'canada-de-la-cruz':[-59.285,-34.395],heavy:[-59.625,-34.425],'de-a-caballo':[-59.31,-34.32],recuperacion:[-59.36,-34.475],'produccion-norte':[-59.485,-34.35],'produccion-sur':[-59.46,-34.52],'canada-de-giles':[-59.415,-34.365],'campo-y-ciudad':[-59.39,-34.415]};
 gr('pagT');const CORTO={'canada-de-la-cruz':'C.ª de la Cruz','canada-de-giles':'C.ª de Giles','produccion-norte':'P. Norte','produccion-sur':'P. Sur',tuyuti:'Tuyutí',heavy:'Heavy'};
 for(const k in CEN){const p=ll(...CEN[k]);rot('pagT',p[0],p[1],CORTO[k]||PAGOS[k].n,'',{'text-anchor':'middle'});}
 gr('pob');const PB={'San Andrés de Giles':19362,Solís:1645,Cucullú:692,'Villa Ruiz':453,'Villa Espil':411,Azcuénaga:389,Franklin:72};
 for(const n in PB){const r=Math.sqrt(PB[n]/19362)*46,c=el('circle',{cx:L[n][0],cy:L[n][1],class:'pob',style:`r:calc(var(--u)*${Math.max(4,r).toFixed(1)}px)`},G.pob);conTip(c,`${n}: ${nf(PB[n])} personas`);const e=rot('pob',L[n][0],L[n][1],n,'',{'text-anchor':'middle'});e.style.transform=`translateY(calc(var(--u)*${n==='San Andrés de Giles'?5:r+17}px))`}
 gr('rum');const rum=camino(G.rum,'','rum');const gota=camino(svg,'','gota');const yo=el('circle',{class:'yo'},svg);

 /* encuadre */
 const C={x:0,y:0,k:1};let bb=[1e9,1e9,-1e9,-1e9];D.partido[0].forEach(p=>{bb=[Math.min(bb[0],p[0]),Math.min(bb[1],p[1]),Math.max(bb[2],p[0]),Math.max(bb[3],p[1])]});
 const cen=[(bb[0]+bb[2])/2,(bb[1]+bb[3])/2];C.x=cen[0];C.y=cen[1];let VB=[0,0,w,hh],U=1;
 let tSat=0,malS=0;const TS=new Map;
 const credito=()=>{const c=$('#cred');c.hidden=!K.sat;c.textContent=malS&&![...TS.values()].some(e=>e.ok)?'La imagen satelital no se pudo cargar':'Imagen: Esri, Vantor, Earthstar Geographics'};
 const satelite=()=>{credito();imS.style.opacity=K.so;if(!K.sat){TS.forEach(e=>e.im.remove());TS.clear();malS=0;return}
  const g=D.geo,z=Math.max(8,Math.min(17,Math.round(12+Math.log2(Math.min(2,devicePixelRatio||1)/(g.f*U)))+0)),q=2**(z-12)/256,t=1/(g.f*q),X=x=>(g.X0*256+(x+g.x0)*g.f)*q,Y=y=>(g.Y0*256+(y+g.y0)*g.f)*q,va=new Set;
  const limpia=()=>{if([...va].every(k=>TS.get(k)?.ok||TS.get(k)?.mal))TS.forEach((e,k)=>{if(!va.has(k)){e.im.remove();TS.delete(k)}});credito()};
  for(let i=Math.floor(X(VB[0]));i<=Math.floor(X(VB[0]+VB[2]));i++)for(let j=Math.floor(Y(VB[1]));j<=Math.floor(Y(VB[1]+VB[3]));j++)va.add(z+'/'+j+'/'+i);
  va.forEach(k=>{if(TS.has(k))return;const[,j,i]=k.split('/').map(Number),im=el('image',{x:i/q/g.f-g.X0*256/g.f-g.x0,y:j/q/g.f-g.Y0*256/g.f-g.y0,width:t*1.002,height:t*1.002,preserveAspectRatio:'none'},imS),e={im};TS.set(k,e);im.addEventListener('load',()=>{e.ok=true;satLimpia()});im.addEventListener('error',()=>{e.mal=true;malS++;satLimpia()});im.setAttribute('href','https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/'+k)});
  satLimpia=limpia;limpia()};let satLimpia=()=>{};
 const enc=()=>{const W=lienzo.clientWidth,H=lienzo.clientHeight;if(!W||!H)return;const m=18,PL=!$('#panel').hidden&&W>680?$('#panel').offsetWidth+10:0;const u0=Math.max((bb[2]-bb[0])/(W-PL-2*m),(bb[3]-bb[1])/(H-2*m));U=u0/C.k;const vw=W*U,vh=H*U;C.x=Math.min(w-vw/4,Math.max(vw/4,C.x));C.y=Math.min(hh-vh/4,Math.max(vh/4,C.y));VB=[C.x-vw/2-PL/2*U,C.y-vh/2,vw,vh];svg.setAttribute('viewBox',VB.map(v=>v.toFixed(2)).join(' '));svg.style.setProperty('--u',U.toFixed(4));clearTimeout(tSat);tSat=setTimeout(satelite,90);lienzo.classList.toggle('zoomed',C.k>1.01);lienzo.classList.toggle('chico',U>1.15);
  const e=C.k>3?2:C.k>1.6?5:10;$('#escT').textContent=e+' km';$('#escB').style.width=(e*1000/res/U)+'px'};
 const acerca=(f,p)=>{const k=Math.min(8,Math.max(1,C.k*f));const r=k/C.k;if(p){C.x=p[0]+(C.x-p[0])/r;C.y=p[1]+(C.y-p[1])/r}C.k=k;if(k===1){C.x=cen[0];C.y=cen[1]}enc()};
 $('#zin').onclick=()=>acerca(1.6,P&&C.k===1?P:null);$('#zout').onclick=()=>acerca(1/1.6);$('#zre').onclick=()=>{C.k=1;C.x=cen[0];C.y=cen[1];enc()};
 new ResizeObserver(enc).observe(lienzo);
 const aM=e=>{const r=svg.getBoundingClientRect();return[VB[0]+(e.clientX-r.left)*U,VB[1]+(e.clientY-r.top)*U]};
 svg.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();acerca(Math.exp(-e.deltaY*.008),aM(e))},{passive:false});
 const dd=new Map;let mov=0,dist=0;
 svg.addEventListener('pointerdown',e=>{dd.set(e.pointerId,[e.clientX,e.clientY]);mov=0;if(dd.size===2){const[a,b]=[...dd.values()];dist=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 addEventListener('pointermove',e=>{const a=dd.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];mov+=Math.abs(dx)+Math.abs(dy);dd.set(e.pointerId,[e.clientX,e.clientY]);if(dd.size===2){const[p,q]=[...dd.values()],n=Math.hypot(p[0]-q[0],p[1]-q[1]);if(dist>0)acerca(n/dist);dist=n}else if(C.k>1.01&&mov>5){C.x-=dx*U;C.y-=dy*U;enc()}});
 const fin=e=>dd.delete(e.pointerId);addEventListener('pointerup',fin);addEventListener('pointercancel',fin);
 svg.addEventListener('click',e=>{if(mov>6)return;const p=aM(e);if(p[0]>2&&p[1]>2&&p[0]<w-3&&p[1]<hh-3){$$('.lugares').forEach(s=>s.value='');para(p)}});

 /* pararse */
 let P=null,ojo=1.6,az=45,vista='';
 const cota=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b,i=b*w+a;return(E[i]*(1-f)+E[i+1]*f)*(1-g)+(E[i+w]*(1-f)+E[i+w+1]*f)*g};
 const DR=[[0,0],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
 const corre=()=>{let x=Math.floor(P[0]),y=Math.floor(P[1]),km=0;const pts=[[x+.5,y+.5]];let n=0;while(n++<6000){const d=dir[y*w+x];if(!d)break;x+=DR[d][0];y+=DR[d][1];if(x<0||y<0||x>=w||y>=hh)break;km+=Math.hypot(...DR[d])*res/1000;if(n%3===0)pts.push([x+.5,y+.5])}const i=Math.floor(P[1])*w+Math.floor(P[0]);return{pts,km,c:cue[i]}};
 const caida=d=>d*d/12742000*.87;
 const rayo=(a,h0,max)=>{const s=Math.sin(a),c=-Math.cos(a),out=[];let mx=-9;for(let n=1;n*res<=max;n++){const x=P[0]+s*n,y=P[1]+c*n;if(x<1||y<1||x>w-3||y>hh-3)break;const d=n*res,z=cota(x,y)-caida(d),t=(z-h0)/d;const v=t>=mx;if(v)mx=t;out.push([d,z,v,x,y])}return out};
 const cuencaVista=()=>{const c=hex(cssM('--carmin'));const h0=cota(...P)+ojo;aIm(imH,w,hh,d=>{for(let k=0;k<1440;k++)for(const[r,,v,x,y]of rayo(k*Math.PI/720,h0,22000)){if(!v)continue;const X=Math.round(x),Y=Math.round(y);const m=r>9000?1:0;for(let a=0;a<=m;a++)for(let b=0;b<=m;b++){const i=4*((Y+b)*w+X+a);d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=130}}},()=>vista==='horizonte')};
 const nomAz=a=>RUMBOS[Math.round(a/22.5)%16];
 const perfil=()=>{const s=$('#perfil'),W=Math.max(300,s.clientWidth||620),H=230;s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.replaceChildren();const suelo=cota(...P),h0=suelo+ojo,R=rayo(az*Math.PI/180,h0,ojo>5?16000:9000);if(R.length<3)return;const dm=R[R.length-1][0];let lo=Math.min(suelo,...R.map(r=>r[1])),hi=Math.max(h0,...R.map(r=>r[1]));lo=Math.floor(lo-1);hi=Math.ceil(hi+1);if(hi-lo<14)hi=lo+14;
  const X=d=>38+d/dm*(W-50),Y=z=>H-30-(z-lo)/(hi-lo)*(H-50);
  for(let z=Math.ceil(lo/10)*10;z<=hi;z+=10){el('line',{x1:38,x2:W-12,y1:Y(z),y2:Y(z),class:'eje'},s);tx(s,32,Y(z)+4,z+' m',{'text-anchor':'end'})}
  const pk=dm>10000?4:2;for(let k=0;k*1000<=dm;k+=pk)tx(s,X(k*1000),H-8,k+' km',{'text-anchor':k?'middle':'start'});
  const all=[[0,suelo,true],...R];el('path',{d:'M'+all.map(r=>X(r[0]).toFixed(1)+' '+Y(r[1]).toFixed(1)).join('L')+`L${X(dm)} ${Y(lo)}L${X(0)} ${Y(lo)}z`,fill:'var(--panel)'},s);
  let ult=0,oc=0;R.forEach(r=>{if(r[2])ult=r[0]});const uz=R.find(r=>r[0]===ult);
  let seg=[all[0]],est=true;const suelta=()=>{if(seg.length>1)el('path',{d:'M'+seg.map(r=>X(r[0]).toFixed(1)+' '+Y(r[1]).toFixed(1)).join('L'),fill:'none',style:`stroke:var(${est?'--carmin':'--neutro'});stroke-width:${est?3:3}`},s)};
  for(let i=1;i<all.length;i++){if(all[i][2]!==est){suelta();seg=[all[i-1]];est=all[i][2]}seg.push(all[i]);if(!all[i][2]&&all[i][0]<ult)oc+=res}suelta();
  if(uz)el('line',{x1:X(0),y1:Y(h0),x2:X(ult),y2:Y(uz[1]),style:'stroke:var(--ink-2);stroke-width:1.5;stroke-dasharray:6 4'},s);
  el('line',{x1:X(0),x2:X(0),y1:Y(suelo),y2:Y(h0),style:'stroke:var(--ink);stroke-width:3'},s);el('circle',{cx:X(0),cy:Y(h0),r:5,fill:'var(--ink)'},s);
  const ex=Math.round((dm/(W-50))/((hi-lo)/(H-50)));tx(s,W-12,14,`alturas exageradas ${ex} veces`,{'text-anchor':'end'});
  const teo=3.57*Math.sqrt(ojo)/Math.sqrt(.87);
  $('#perTxt').textContent=`Hacia el ${nomAz(az)}, lo último a la vista queda a ${nf(ult/1000,1)} km. Sobre una tierra lisa serían ${nf(teo,1)}. En el medio, ${nf(oc/1000,1)} km quedan escondidos.`;
  const e=ult/res,a=az*Math.PI/180;rum.setAttribute('d',`M${P[0]} ${P[1]}L${P[0]+Math.sin(a)*e} ${P[1]-Math.cos(a)*e}`)};
 const pintaP=()=>{if(vista==='horizonte')cuencaVista()};
 const para=p=>{P=p;yo.setAttribute('cx',p[0]);yo.setAttribute('cy',p[1]);const i=Math.floor(p[1])*w+Math.floor(p[0]);const g=corre();gota.setAttribute('d',pln([g.pts]));
  const q=D.pagos.find((_,n)=>G.pag.children[n].isPointInFill(Object.assign(svg.createSVGPoint(),{x:p[0],y:p[1]})));
  const c=CU[g.c];const f=!den[i];const a=alt[i];
  lec(`${f?'Fuera del partido. ':q?(q.s==='ciudad'?'La ciudad. ':'Acá. '):''}`,`Unos ${nf(E[i])} m sobre el mar${a<25?`, ${a<.8?'en el bajo mismo':nf(a)+' m por encima de la cañada que le toca'}`:''}.${c?` El agua se va al ${c.n==='Areco'||c.n==='Luján'?'río '+c.n:c.n}.`:''}`);
  if(!f&&RAS.uni){const j=Math.floor(p[1]*2)*W2+Math.floor(p[0]*2),q=UNI[RAS.uni[j]-1],di=t=>TEMAS[t].k[clase(t)[j]]?.n;
   if(st.t){const su=TEMAS[st.t].g==='Suelos';lec(`${TEMAS[st.t].n}: ${di(st.t)}. `,(su?detU(q)+' ':'')+(st.b?`${TEMAS[st.b].n}: ${di(st.b)}. `:'')+`Unos ${nf(E[i])} m sobre el mar.`)}
   $('#punto').replaceChildren(...Object.keys(TEMAS).flatMap(t=>[h('dt',{},TEMAS[t].n),h('dd',{},di(t)||'sin dato')]));$('#puntoU').textContent=detU(q)}
  $('#gotaTxt').textContent=c?`Baja ${nf(g.km)} km dentro de este mapa y sale hacia ${c.d}.`:'Desde ahí el agua se va del mapa antes de que podamos seguirla.';
  perfil();pintaP();muestraG()};
 const AC={Solis:'Solís','Capitan Sarmiento':'Capitán Sarmiento','Rio Tala':'Río Tala','Canada Honda':'Cañada Honda',Azcuenaga:'Azcuénaga',Tuyuti:'Tuyutí','Tomas Jofre':'Tomás Jofré','Capilla del Senor':'Capilla del Señor','Santa Lucia':'Santa Lucía','Canada de la Cruz':'Cañada de la Cruz','Rio Areco II':'Río Areco II','Rio Lujan':'Río Luján','Rio Lujan II':'Río Luján II','Rio Lujan III':'Río Luján III',Miscelaneas:'tierras misceláneas','Comp.Carmen de Areco':'Carmen de Areco',Lagunas:'lagunas'};
 const detU=q=>`Unidad ${q.s}: ${Object.entries(q.c).map(([n,v])=>`${AC[n]||n}${v<100?` ${nf(v)} %`:''}`).join(', ')}.${q.p?` ${q.p[0].toUpperCase()+q.p.slice(1)}.`:''}${q.cap&&q.cap!=='VIII'?` Clase ${q.cap}${q.e?', estimada':''}${q.ip!=null?`, índice de productividad ${nf(q.ip,q.ip%1?1:0)}`:''}.`:''}`;
 const lec=(a,b)=>{const e=$('#lec');e.replaceChildren(h('b',{},a),document.createTextNode(b))};
 const muestraG=()=>{yo.style.display=P&&vista!=='vientos'?'':'none';gota.style.display=vista==='cuencas'&&P?'':'none'};
 $$('.lugares').forEach(s=>{s.append(h('option',{value:''},'un punto del mapa'));Object.keys(L).sort((a,b)=>a.localeCompare(b,'es')).forEach(n=>s.append(h('option',{value:n},n)));s.onchange=()=>{if(!s.value)return;$$('.lugares').forEach(o=>o.value=s.value);para(L[s.value].map(v=>v+.01))}});
 $$('[data-ojo]').forEach(b=>b.onclick=()=>{ojo=+b.dataset.ojo;$$('[data-ojo]').forEach(o=>o.setAttribute('aria-pressed',o===b));perfil();pintaP()});
 new ResizeObserver(()=>P&&perfil()).observe($('#mirador'));

 /* pagos */
 const eligeP=(k,ab)=>{$$('#mapa [data-p]').forEach(e=>{const o=e.dataset.p===k;e.classList.toggle('on',o);e.style.fillOpacity=o?.3:0;if(o)e.parentNode.append(e)});if(ab)$$('#listaPagos details').forEach(d=>d.open=d.dataset.p===k);if(k)lec(PAGOS[k].n+'. ',`${nf(PAGOS[k].ha)} hectáreas.`)};
 $$('#listaPagos details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open){eligeP(d.dataset.p);if(vista!=='pagos')ver('pagos')}else if(!$('#listaPagos details[open]'))eligeP(null)}));

 /* años */
 const anio=()=>{const a=+$('#anio').value;$('#anioT').textContent=a;let m=0,c=0;$$('#mapa [data-y]').forEach(e=>{const y=+e.dataset.y,v=y?y<=a:a>=1923;e.style.display=v?'':'none';if(v&&e.classList.contains('men'))m++});c=new Set(D.caminos.filter(q=>q.t==='CAMINO'&&(q.y?q.y<=a:a>=1923)).map(q=>q.n+q.y)).size;$('#anioTxt').textContent=`${m} ${m===1?'mensura':'mensuras'} y ${c} ${c===1?'camino':'caminos'} anotados en los planos. Las casas y los puestos se muestran todos juntos, sin fecha.`};$('#anio').oninput=anio;anio();

 /* vistas */
 const TXT={situacion:['El partido y sus vecinos. ','113.500 hectáreas.'],relieve:['Altimetría. ','Franjas de cinco metros y curvas del IGN cada dos y medio.'],pendiente:['Pendiente. ','Metros de desnivel por kilómetro.'],vientos:['Vientos. ',''],cuencas:['Tres cuencas y sus arroyos. ','Tocar el mapa para seguir el agua.'],red:['Arroyos según el IGN. ','Continuo el permanente, cortado el que no lo es.'],bajos:['Donde el agua se queda. ','Se puede tocar el mapa.'],suelos:['Suelos por serie, INTA. ','Tocar el mapa para leer cada unidad.'],capacidad:['Capacidad de uso. ','Los colores son los de la clasificación internacional.'],verde:['Pasto y árboles, 2021. ','Entran el pastizal y también la pastura sembrada.'],uso:['Cobertura del suelo, 2021. ','Tocar el mapa para saber qué hay.'],cultivos:['Lo sembrado en 2020/21. ','INTA, sobre imágenes satelitales.'],parcelas:['Parcelas rurales por tamaño. ','Las urbanas van aparte. Una explotación puede juntar varias. En puntos, lo intensivo.'],cruce:['Dos temas a la vez. ','El primero de fondo, el segundo en bandas. Tocar una celda de la tabla para verla sola.'],ambientes:['Ambientes. ','El pasto viejo es una estimación por satélite, a comprobar en el campo.'],habitantes:['Dónde se los puede esperar. ',''],orillas:['Orillas de los arroyos. ','Qué cubre los cincuenta metros de cada lado, en 2021.'],registros:['Dónde se anotaron especies. ','Cuadrados de dos kilómetros. Los vacíos no tienen registro, que no es lo mismo que no tener vida.'],horizonte:['Lo que se ve. ','Tocar el mapa para pararse en otro lado.'],huellas:['Lo que dibujaron los agrimensores. ','Pasar por encima de un camino para leer su nombre.'],rieles:['Rieles, rutas y caminos. ','Pasar por encima para leer el nombre.'],gente:['Habitantes. ','El fondo es la densidad de 2010, los círculos la gente de cada pueblo en 2022.'],pagos:['Nueve Pagos, propuesta del Plan de Ordenamiento Territorial. ','Tocar uno para leerlo.'],limite:['El polígono y la trama. ','Las mensuras del siglo XIX y principios del XX, una forma adentro de otra.']};
 const LX={agu:[['permanente','agua','l'],['no permanente','agua','l d'],['sin clasificar','agua','l f']],cur:[['curvas de nivel','curva','l']],via:[['ruta nacional','rn','l'],['ruta provincial','rp','l']],cmi:[['camino provincial de tierra','ct','l'],['vecinal de tierra','cv','l f'],['cerrado o dudoso','cv','l d']],rie:[['ferrocarril','ink','l d']],act:[['galpón','ga','r'],['horno','ho','r'],['corral','co','r']],edi:[['vivienda o galpón rural','ink','r']],men:[['mensuras','diazo','l f']],cam:[['caminos','c3','l'],['telégrafo','ink','l d']],pts:[['casas','diazo','r'],['puestos','carmin','r']],lag:[],lug:[],pag:[],ori:[['arbolada','o0','l'],['con pasto o junco','o1','l'],['a medias','o2','l'],['casi sin orilla','o3','l']],esf:[['1 a 4 especies','e1','s'],['5 a 19','e2','s'],['20 a 49','e3','s'],['50 o más','e4','s']]};
 const chip=(t,c,k='')=>{const s=h('span'),i=h('i',{class:k,style:k[0]==='l'?`color:${c}`:`background:${c}`});s.append(i,document.createTextNode(t));return s};
 const VC=c=>`var(--${c})`;
 const leyenda=()=>{const L=$('#ley'),o=[];const tema=(t,b)=>{const T=TEMAS[t];if(b)o.push(h('em',{},b));T.k.forEach((c,i)=>{if(!c||(AR[t]&&AR[t][i]<1))return;const e=h('button',{type:'button',class:'cla','aria-pressed':t===st.t&&st.solo.has(i),title:(c.d?c.d+'. ':'')+(AR[t]?nf(red(AR[t][i]))+' hectáreas':'')});e.append(h('i',{style:`background:${c.c}`}),document.createTextNode(c.n));if(t===st.t)e.onclick=()=>{st.cel=null;st.solo.has(i)?st.solo.delete(i):st.solo.add(i);todo()};else e.disabled=true;o.push(e)})};
  if(st.cel){const[i,j]=st.cel;L.replaceChildren(chip(`${TEMAS[st.t].k[i].n} con ${TEMAS[st.b].k[j].n}`,'var(--carmin)'),chip('el resto, atenuado, según el tema de fondo','var(--neutro)'));L.classList.remove('larga');return}
  if(st.t)tema(st.t,st.b?TEMAS[st.t].n+', de fondo':'');if(st.b)tema(st.b,TEMAS[st.b].n+', en bandas');
  if(vista==='horizonte')o.push(chip('terreno a la vista',VC('carmin')));if(vista==='gente'&&!propio)o.push(chip('habitantes, 2022',VC('c1'),'r'));
  if(!st.t||propio||vista==='parcelas')for(const k of st.c)if(!(k==='agu'&&!st.t&&!propio&&vista!=='red'))(LX[k]||[]).forEach(q=>o.push(chip(q[0],VC(q[1]),q[2])));
  L.replaceChildren(...o);L.classList.toggle('larga',o.length>5)};
 const grupos=()=>$$('#mapa .g').forEach(g=>{const n=g.dataset.g;if(n==='vec'||n==='sat')return;g.style.display=n==='rel'||n==='ovl'||(n==='hor'&&vista==='horizonte')||st.c.has(n)||st.r.includes(n)?'inline':'none'});
 const lsT=[$('#temA'),$('#temB'),$('#cruA'),$('#cruB')];
 lsT.forEach((s,i)=>{if(i<2)s.append(h('option',{value:''},i?'ninguno':'ninguno, sólo el fondo'));const g={};for(const t in TEMAS){const T=TEMAS[t];(g[T.g]||(g[T.g]=s.appendChild(h('optgroup',{label:T.g})))).append(h('option',{value:t},T.n))}});
 const cas={};VEC.forEach(([g,l])=>{const f=$('#capas').appendChild(h('fieldset'));f.append(h('legend',{},g));l.forEach(([k,n])=>{const b=f.appendChild(h('label')),i=h('input',{type:'checkbox'});cas[k]=i;b.append(i,document.createTextNode(n));const m=h('span',{class:'mu'});LX[k].forEach(q=>{const e=h('i',{class:q[2],title:q[0],style:q[2][0]==='l'?`color:${VC(q[1])}`:`background:${VC(q[1])}`});m.append(e)});b.append(m);i.onchange=()=>{i.checked?st.c.add(k):st.c.delete(k);mio()}})});
 /* administrador: orden, opacidad y fondo */
 const NOM={};VEC.forEach(([,l])=>l.forEach(([k,n])=>NOM[k]=n));const lim=$('#mapa .lim');
 const vis=()=>K.o.filter(k=>k==='tema'?st.t:st.c.has(k));
 const nomC=k=>k==='tema'?TEMAS[st.t].n+(st.b?' y '+TEMAS[st.b].n.toLowerCase():''):NOM[k];
 const ordena=()=>{[...K.o].reverse().forEach(k=>{if(k==='tema'){svg.insertBefore(G.ovl,lim);svg.insertBefore(G.hor,lim)}else{if(k==='men')svg.insertBefore(G.men0,lim);svg.insertBefore(G[k],lim);G[k].style.opacity=K.op[k]??1}});imR.style.display=K.rel?'':'none';imR.style.opacity=K.ro;imS.style.opacity=K.so};
 const barra=(n,v,f)=>{const r=h('div',{class:'cr'}),i=h('input',{type:'range',min:0,max:100,step:5,'aria-label':'Opacidad: '+n}),o=h('output',{},Math.round(v*100)+' %');i.value=Math.round(v*100);i.oninput=()=>{o.textContent=i.value+' %';f(i.value/100);guarda()};r.append(i,o);return r};
 const mueve=(k,d)=>{const v=vis(),i=v.indexOf(k),j=i+d;if(i<0||j<0||j>=v.length)return;K.o.splice(K.o.indexOf(k),1);const b=K.o.indexOf(v[j]);K.o.splice(d<0?b:b+1,0,k);guarda();ordena();filas();const e=$$('#orden .co')[j],q=e.querySelectorAll('button');(q[d<0?0:1].disabled?q[d<0?1:0]:q[d<0?0:1]).focus()};
 const filas=()=>{const v=vis(),c=$('#orden');c.replaceChildren(...(v.length?v.map((k,i)=>{const n=nomC(k),e=h('div',{class:'co'});e.append(h('span',{},n));[[-1,'▲','Subir '],[1,'▼','Bajar ']].forEach(([d,t,a])=>{const b=h('button',{type:'button','aria-label':a+n},t);b.disabled=d<0?i===0:i===v.length-1;b.onclick=()=>mueve(k,d);e.append(b)});e.append(barra(n,k==='tema'?st.op:K.op[k]??1,x=>{if(k==='tema'){st.op=K.t=x;imO.style.opacity=x}else{K.op[k]=x;G[k].style.opacity=x}}));return e}):[h('p',{},'Ninguna capa prendida además del fondo.')]));
  $('#fondo').replaceChildren(...[['Imagen satelital',K.sat,K.so,prendeS,x=>{K.so=x;imS.style.opacity=x}],['Relieve sombreado',K.rel,K.ro,o=>{K.rel=o;guarda();ordena();filas()},x=>{K.ro=x;imR.style.opacity=x}]].map(([n,on,op,f,g])=>{const e=h('div',{class:'co'}),l=h('label'),i=h('input',{type:'checkbox'});i.checked=on;i.onchange=()=>{f(i.checked);[...$$('#fondo input[type=checkbox]')][n[0]==='I'?0:1].focus()};l.append(i,document.createTextNode(n));e.append(l);if(on)e.append(barra(n,op,g));return e}))};
 const pinS=()=>{document.body.classList.toggle('sat',K.sat);$('#bSat').setAttribute('aria-pressed',K.sat)};
 function prendeS(o){if(o===K.sat)return;if(o){K.an=[K.rel,st.op];K.rel=false;if(st.op>.6)st.op=K.t=.55}else if(K.an){K.rel=K.an[0];st.op=K.t=K.an[1];K.an=null}else K.rel=true;K.sat=o;guarda();pinS();ordena();relieve();pintaT();pintaP();filas();satelite()}
 $('#bSat').onclick=()=>prendeS(!K.sat);$('#resta').onclick=()=>{const s=K.sat;K=K0();st.op=K.t;if(s){K.sat=true;K.an=[true,.92];K.rel=false;st.op=K.t=.55}guarda();ordena();pintaT();filas();satelite()};pinS();ordena();
 const todo=()=>{pintaT();grupos();leyenda();lsT[0].value=st.t;lsT[1].value=st.b;filas();for(const k in cas)cas[k].checked=st.c.has(k);$('#temF').textContent=st.t?`${TEMAS[st.t].u}. Fuente: ${TEMAS[st.t].f}.`:'';$('#fijo').hidden=!propio;$$('#tCru td.on').forEach(e=>e.classList.remove('on'));if(st.cel)$(`#tCru [data-c="${st.cel}"]`)?.classList.add('on')};
 const mio=()=>{propio=true;todo();document.dispatchEvent(new Event('geo-vista'));lec(st.t?TEMAS[st.t].n+(st.b?', con '+TEMAS[st.b].n.toLowerCase():'')+'. ':'Relieve sin tema de fondo. ',st.t?`${TEMAS[st.t].u[0].toUpperCase()+TEMAS[st.t].u.slice(1)}. Tocar el mapa para leer el punto.`:'')};
 const aplica=v=>{const p=PRE[v];st.t=p.t;st.b=p.b||'';st.solo=new Set(p.s||[]);st.cel=null;st.c=new Set(p.c);st.r=p.r||[]};
 lsT[0].onchange=()=>{st.t=lsT[0].value;if(!st.t||st.t===st.b)st.b='';st.solo.clear();st.cel=null;st.r=[];cru2();mio()};
 lsT[1].onchange=()=>{st.b=lsT[1].value;if(st.b&&!st.t)st.t=st.b==='serie'?'cob':'serie';if(st.b===st.t)st.b='';st.solo.clear();st.cel=null;st.r=[];cru2();mio()};
 const abre=o=>{$('#panel').hidden=!o;$('#bCapas').setAttribute('aria-expanded',o);enc()};$('#bCapas').onclick=()=>abre($('#panel').hidden);$('#pX').onclick=()=>{abre(false);$('#bCapas').focus()};$('#panel').addEventListener('keydown',e=>{if(e.key==='Escape'){abre(false);$('#bCapas').focus()}});
 $('#fijo').onclick=()=>{propio=false;const v=vista;vista='';ver(v)};$('#irCru').onclick=()=>{if(!st.b){if(!st.t)st.t='serie';st.b=st.t==='cob'?'serie':'cob';st.solo.clear();st.cel=null}cru2();propio=true;todo();if(innerWidth<901)abre(false);cruza(true)};
 /* cruce */
 let porc=false;const CR={a:'serie',b:'cob'};
 const cru2=()=>{if(st.t&&st.b){CR.a=st.t;CR.b=st.b;tablaC()}};
 const tablaC=()=>{if(!RAS.uni)return;lsT[2].value=CR.a;lsT[3].value=CR.b;PRE.cruce.t=CR.a;PRE.cruce.b=CR.b;const A=clase(CR.a),B=clase(CR.b),ka=TEMAS[CR.a].k,kb=TEMAS[CR.b].k,m=kb.length,T=new Float64Array(ka.length*m);for(let i=0;i<N4;i++)T[A[i]*m+B[i]]++;const f=113500/TOT;
  const t=h('table',{class:'cru'}),r0=t.appendChild(h('thead')).appendChild(h('tr'));r0.append(h('th',{scope:'col'},''));const js=kb.map((c,j)=>j).filter(j=>j&&ka.some((_,i)=>i&&T[i*m+j]*f>=1));js.forEach(j=>{const e=h('th',{scope:'col',class:'n'});e.append(h('i',{style:`background:${kb[j].c}`}),document.createTextNode(kb[j].n));r0.append(e)});r0.append(h('th',{class:'n',scope:'col'},'Total, ha'));
  const b=t.appendChild(h('tbody'));ka.forEach((c,i)=>{if(!c)return;let s=0;js.forEach(j=>s+=T[i*m+j]);if(s*f<1)return;const r=b.appendChild(h('tr')),e=h('th',{scope:'row'});e.append(h('i',{style:`background:${c.c}`}),document.createTextNode(c.n));r.append(e);js.forEach(j=>{const v=T[i*m+j],p=v/s,ha=v*f,d=h('td',{class:'n','data-c':[i,j],style:`--p:${(p*46).toFixed(0)}%`});if(ha<1){d.textContent='·';r.append(d);return}const u=h('button',{type:'button',title:`${c.n} con ${kb[j].n}: ${nf(red(ha))} ha, ${nf(p*100,1)} % de la fila`,'aria-label':`${c.n} con ${kb[j].n}, ${nf(red(ha))} hectáreas. Mostrar en el mapa`},porc?nf(p*100,p<.1?1:0)+' %':nf(red(ha)));u.onclick=()=>{const q=[i,j],o=st.cel&&st.cel+''===q+'';st.t=CR.a;st.b=CR.b;st.solo.clear();st.r=[];st.cel=o?null:q;todo();if(!o)lec(`${TEMAS[CR.a].n}, ${c.n}, con ${TEMAS[CR.b].n.toLowerCase()}, ${kb[j].n}. `,`${nf(red(ha))} hectáreas, el ${nf(p*100,1)} % de la fila y el ${nf(ha/1135,1)} % del partido.`)};d.append(u);r.append(d)});r.append(h('td',{class:'n'},nf(red(s*f))))});
  const r=t.appendChild(h('tfoot')).appendChild(h('tr'));r.append(h('th',{scope:'row'},'Total, ha'));let g=0;js.forEach(j=>{let s=0;ka.forEach((c,i)=>c&&(s+=T[i*m+j]));g+=s;r.append(h('td',{class:'n'},nf(red(s*f))))});r.append(h('td',{class:'n'},nf(red(g*f))));$('#tCru').replaceChildren(t)};
 const cambiaC=(a,b)=>{if(a===b)b=a==='cob'?'serie':'cob';CR.a=a;CR.b=b;tablaC();propio=false;vista='';ver('cruce')};
 lsT[2].onchange=lsT[3].onchange=()=>cambiaC(lsT[2].value,lsT[3].value);$$('[data-cru]').forEach(b=>b.onclick=()=>cambiaC(...b.dataset.cru.split(',')));$('#cruG').onclick=()=>cambiaC(CR.b,CR.a);
 $$('[data-por]').forEach(b=>b.onclick=()=>{porc=b.dataset.por==='1';$$('[data-por]').forEach(o=>o.setAttribute('aria-pressed',o===b));tablaC();todo()});
 const ver=v=>{if(v===vista)return;vista=v;svg.dataset.v=v;if(!propio)aplica(v);
  $$('#vistas button').forEach(b=>{const o=b.dataset.v===v;b.setAttribute('aria-pressed',o);if(o){const c=$('#vistas');c.scrollLeft=b.offsetLeft-c.offsetLeft-c.clientWidth/2+b.offsetWidth/2}});
  if((v==='cuencas'||v==='horizonte')&&!P){const n=v==='cuencas'?'Heavy':'Azcuénaga';$$('.lugares').forEach(s=>s.value=n);para(L[n].map(v=>v+.01))}
  if(v==='horizonte'){cuencaVista();perfil()}
  todo();if(!propio)lec(...TXT[v]);muestraG();document.dispatchEvent(new Event('geo-vista'))};
 fetch('capas.json').then(r=>r.json()).then(async c=>{const R={};await Promise.all(Object.keys(c).map(async k=>{R[k]=await lee(c[k])}));Object.assign(RAS,R);TOT=0;for(let i=0;i<N4;i++)if(RAS.uni[i])TOT++;todo();if(P&&(vista==='cuencas'||vista==='horizonte'))para(P);for(const t in TEMAS){await new Promise(r=>setTimeout(r));AR[t]=areas(t)}graficos();leyenda();tablaC()}).catch(e=>{console.error(e);$('#lec').textContent='Los temas del mapa no se pudieron cargar.'});
 for(const v in VISTAS){const b=h('button',{type:'button','data-v':v,'aria-pressed':'false'},VISTAS[v]);b.onclick=()=>{propio=false;vista='';ver(v)};$('#vistas').append(b)}
 const rotAz=()=>{$('#azT').textContent=nomAz(az)};$('#az').value=az;rotAz();$('#az').oninput=()=>{az=+$('#az').value;rotAz();if(P)perfil()};
 relieve();enc();
 const ang=matchMedia('(max-width:900px)');let io;
 const obs=()=>{io?.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&ver(e.target.dataset.v)),{rootMargin:ang.matches?'-66% 0px -30% 0px':'-48% 0px -48% 0px'});$$('.blk').forEach(c=>c.offsetParent&&io.observe(c))};ang.addEventListener('change',obs);
 /* el mapa acompaña a la pestaña: botones, capas y encuadre */
 const cruza=o=>{document.body.classList.toggle('dos',o);$('#bCru').setAttribute('aria-pressed',o);$('#bCru').textContent=o?'Cerrar el cruce':'Cruzar dos temas';if(o){if(!ang.matches)abre(false);if(!st.b){propio=false;vista='';ver('cruce')}}else{io?.disconnect();if(st.b){st.b='';st.cel=null;propio=true;todo();leeT()}}enc();mide();if(o)scrollTo(0,0)};
 const leeT=()=>lec(st.t?TEMAS[st.t].n+'. ':'',st.t?`${TEMAS[st.t].u[0].toUpperCase()+TEMAS[st.t].u.slice(1)}. Tocar el mapa para leer el punto.`:'');
 $('#bCru').onclick=()=>cruza(!document.body.classList.contains('dos'));
 const acomoda=t=>{if(t==='tierra'){io?.disconnect();return}const q=VT[t];$$('#vistas button').forEach(b=>b.hidden=q?!q.includes(b.dataset.v):b.dataset.v==='cruce');$('#vistas').hidden=!!q&&q.length<2;
  if(t==='mapa'){const o=document.body.classList.contains('dos');propio=false;vista='';ver(o?'cruce':'relieve');abre(!ang.matches&&!o)}else{abre(false);propio=false;vista='';ver(q[0]);obs()}enc()};
 window.GEO.acomoda=acomoda;window.GEO.cruza=cruza;window.GEO.propio=()=>propio;window.GEO.mapa={G,cen};
 /* la trama de los habitantes destaca ambientes y prende sus capas */
 window.GEO.pon=(t,solo,c,txt)=>{if(vista!=='habitantes')return;st.t=t;st.b='';st.cel=null;st.solo=new Set(solo);st.c=new Set(c);st.r=[];todo();lec(...txt)};
 acomoda(document.body.dataset.tab);if(document.body.dataset.abre)cruza(true);document.dispatchEvent(new Event('geo-mapa'));
 const tema=()=>{relieve();pintaT();pintaP();if(P&&vista==='horizonte')perfil();if(anchoG)graficos()};
 matchMedia('(prefers-color-scheme:dark)').addEventListener('change',tema);new MutationObserver(tema).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
};
fetch('data.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(inicia).catch(e=>{console.error(e);lienzo.prepend(h('p',{class:'err ui'},'El mapa no se pudo cargar. El texto y los gráficos se leen igual.'))});
}
