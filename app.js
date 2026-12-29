{
// Para agregar un video: pon id.mp4 e id.jpg en la carpeta media y suma una línea en su género: [id, título, duración].
const GENEROS=[
 {id:'historia',n:'Historia',v:[['liechtenstein','Fueron 80 soldados y volvieron 81','0:31'],['balde','La guerra por un balde','0:28'],['guerra38','La guerra que duró 38 minutos','0:33'],['torre','El hombre que vendió la torre Eiffel','0:52']]},
 {id:'geografia',n:'Geografía',v:[['rayos','El lago donde caen 28 rayos por minuto','0:36'],['california','California salió de una novela','0:36'],['baarle','El pueblo partido entre dos países','0:35'],['birtawil','La tierra que ningún país quiere','0:40']]},
 {id:'animales',n:'Animales',v:[['tiburon','El tiburón y sus 40.000 dientes','0:38'],['koala','El koala que dejó huellas humanas','0:40'],['gatos','Por qué los gatos caen de pie','0:44'],['pulpo','El pulpo que escapó por un desagüe','1:18']]},
 {id:'cuerpo',n:'Cuerpo humano',v:[['cerebro','Tu cerebro no siente dolor','0:32'],['huesos','Tus huesos se renuevan','0:33'],['estomago','Tu estómago se come solo','0:28'],['gta6','Tu cerebro crece jugando','0:39']]},
 {id:'ciencia',n:'Ciencia y espacio',v:[['agujero','Caer en un agujero negro','0:38'],['espacio','Qué le pasa a tu cuerpo en el espacio','0:41'],['venus','Un día más largo que un año','0:39'],['monedas','Por qué las monedas tienen el borde rayado','0:38']]}
];
// Videos de colegio: [id, título, duración, descripción, subtítulos si hay].
const COLEGIOS={id:'colegios',n:'Para colegios',v:[
 ['col-reglamento','Por qué importa el reglamento','0:40','Tomi pasa del caos de su sala a la buena convivencia gracias al reglamento. Para estudiantes.','media/col-reglamento.vtt'],
 ['col-convivencia','Más allá de informar','0:56','Qué debemos conocer, cómo actuar y a quién acudir. Para toda la comunidad educativa.'],
 ['col-capsulas','Una nueva forma de comunicar','0:36','Cómo una cápsula acerca los documentos del colegio a las familias. Para equipos directivos.']
]};
const PSI=[
 ['inicio','Inicio','Resumen del día con actividades próximas, fichas por revisar y registros por dimensión.'],
 ['deportistas','Deportistas','Listado con filtros por taller, edad y estado, y acceso a cada ficha.'],
 ['seguimiento','Seguimiento','Evolución mensual, metas personales y registros por fecha.'],
 ['actividades','Actividades','Biblioteca de desafíos cognitivos, sociales y socioemocionales.']
];
const PIDE=[['web','Página web'],['app','App móvil'],['juego','Videojuego'],['video','Videos animados'],['colegio','Cápsulas para colegio'],['ia','Automatización'],['otro','Otra cosa']];
const CORREO='luiscornejo.soluciondigital@gmail.com';

const $=i=>document.getElementById(i),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const marcar=(caja,b)=>{for(const x of caja.children)x.setAttribute('aria-pressed',x===b)};

// Menú en celular y tablet
const menu=a=>{$('enlaces').classList.toggle('abierto',a);$('menu').setAttribute('aria-expanded',a);$('menu').textContent=a?'Cerrar':'Menú';document.documentElement.style.overflow=a?'hidden':''};
$('menu').onclick=()=>menu(!$('enlaces').classList.contains('abierto'));
$('enlaces').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('enlaces').classList.contains('abierto')){menu(false);$('menu').focus()}});
matchMedia('(min-width:901px)').addEventListener('change',()=>menu(false));

// Ventanas de la portada: el video corre solo en la ventana abierta y mientras se ve
let pausado=quieto,seVe=false,toque=null;
const ventanas=[...$('ventanas').children];
const correr=()=>{for(const p of ventanas){const v=p.querySelector('video');if(!v)continue;p.classList.contains('on')&&seVe&&!pausado?v.play().catch(()=>{}):v.pause()}};
const abrir=p=>{for(const x of ventanas)x.classList.toggle('on',x===p);correr()};
for(const p of ventanas){
  p.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')abrir(p)});
  p.addEventListener('pointerdown',e=>{toque=e.pointerType!=='mouse'&&!p.classList.contains('on')?p:null});
  p.addEventListener('focus',()=>abrir(p));
  p.addEventListener('click',e=>{if(toque===p){e.preventDefault();abrir(p)}toque=null});
}
new IntersectionObserver(([e])=>{seVe=e.isIntersecting;correr()},{threshold:.15}).observe($('ventanas'));
const texto=()=>$('pausa').textContent=pausado?'Reproducir':'Pausar';texto();
$('pausa').onclick=()=>{pausado=!pausado;correr();texto()};

// Otros videos de fondo: solo corren mientras se ven
const ojo=new IntersectionObserver(es=>{for(const{target:v,isIntersecting:s}of es)s&&!quieto?v.play().catch(()=>{}):v.pause()},{threshold:.15});
for(const v of document.querySelectorAll('[data-auto]'))ojo.observe(v);

$('verGoofy').onclick=()=>{const v=$('goofy');$('verGoofy').remove();v.controls=true;v.play().catch(()=>{});v.focus()};
$('playBrote').onclick=()=>{const f=document.createElement('iframe');f.src='brote/index.html';f.title='Juego Brote';f.allow='autoplay';$('cel').replaceChildren(f);f.onload=()=>f.focus();$('playBrote').remove();$('cel').scrollIntoView({block:'center'})};

// Pantallas de PSIMOVA
$('psiTabs').innerHTML=PSI.map(([id,n],i)=>`<button type="button" data-i="${i}" aria-pressed="${!i}">${n}</button>`).join('');
$('psiPie').textContent=PSI[0][2];
$('psiTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const[id,n,t]=PSI[b.dataset.i];marcar($('psiTabs'),b);$('psiImg').src=`media/psi-${id}.jpg`;$('psiImg').alt=`Pantalla ${n} de PSIMOVA`;$('psiPie').textContent=t});
$('psiTabs').addEventListener('pointerenter',()=>{for(const[id]of PSI)new Image().src=`media/psi-${id}.jpg`},{once:true});

// Videos por género y videos de colegio
const tarjeta=([id,t,d])=>`<button class="card" type="button" data-id="${id}"><span><img src="media/${id}.jpg" alt="" loading="lazy" width="720" height="1280"></span><b>${t}</b><small>${d}</small></button>`;
$('chips').innerHTML=[{id:'todos',n:'Todos'},...GENEROS].map((g,i)=>`<button type="button" data-g="${g.id}" aria-pressed="${!i}">${g.n}</button>`).join('');
$('wall').innerHTML=GENEROS.map(g=>`<div class="gen" data-g="${g.id}"><h3>${g.n}</h3><div class="row">${g.v.map(tarjeta).join('')}</div></div>`).join('');
$('capsulas').innerHTML=COLEGIOS.v.map(tarjeta).join('');
let genero='todos',cola=[],pos=0;
const filtrar=()=>{$('wall').classList.toggle('uno',genero!=='todos');for(const x of document.querySelectorAll('.gen'))x.hidden=genero!=='todos'&&x.dataset.g!==genero};
$('chips').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;genero=b.dataset.g;marcar($('chips'),b);
  if(!document.startViewTransition||quieto)return filtrar();
  const cs=[...$('wall').querySelectorAll('.card')];for(const c of cs)c.style.viewTransitionName='s-'+c.dataset.id;
  const t=document.startViewTransition(filtrar);t.finished.finally(()=>{for(const c of cs)c.style.viewTransitionName=''});
});

// Visor
const dv=$('dv');
const ver=()=>{
  const{g,v:[id,t,d,desc,sub]}=cola[pos];$('dg').textContent=`${g.n}, ${d}`;$('dt').textContent=t;$('dd').textContent=desc||'';$('dd').hidden=!desc;
  dv.replaceChildren();
  if(sub){const k=document.createElement('track');k.kind='subtitles';k.srclang='es';k.label='Español';k.src=sub;k.default=true;dv.append(k)}
  dv.poster=`media/${id}.jpg`;dv.src=`media/${id}.mp4`;dv.play().catch(()=>{});
  $('otros').innerHTML=g.v.map(o=>`<button type="button" data-id="${o[0]}" aria-label="${o[1]}" aria-current="${o[0]===id}"><img src="media/${o[0]}.jpg" alt=""></button>`).join('');
};
const ir=id=>{pos=cola.findIndex(x=>x.v[0]===id);ver()},mover=d=>{pos=(pos+d+cola.length)%cola.length;ver()};
const mostrar=(gs,id)=>{cola=gs.flatMap(g=>g.v.map(v=>({g,v})));document.documentElement.style.overflow='hidden';$('dlg').showModal();ir(id)};
$('wall').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)mostrar(GENEROS.filter(g=>genero==='todos'||g.id===genero),c.dataset.id)});
$('capsulas').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)mostrar([COLEGIOS],c.dataset.id)});
$('otros').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ir(b.dataset.id)});
$('prev').onclick=()=>mover(-1);$('next').onclick=()=>mover(1);$('close').onclick=()=>$('dlg').close();
$('dlg').addEventListener('close',()=>{document.documentElement.style.overflow='';dv.pause();dv.removeAttribute('src');dv.replaceChildren();dv.load()});
$('dlg').addEventListener('keydown',e=>{if(e.target===dv)return;if(e.key==='ArrowRight')mover(1);if(e.key==='ArrowLeft')mover(-1)});
if(matchMedia('(hover:hover)').matches&&!quieto)for(const c of document.querySelectorAll('.card')){
  c.addEventListener('mouseenter',()=>{const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.src=`media/${c.dataset.id}.mp4`;c.firstElementChild.append(v);v.play().catch(()=>{})});
  c.addEventListener('mouseleave',()=>{const v=c.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load();v.remove()}});
}

// Contacto: arma el correo según lo que la persona elige
$('pide').innerHTML=PIDE.map(([id,n])=>`<button type="button" data-p="${id}" aria-pressed="false">${n}</button>`).join('');
const pedir=id=>{
  const n=PIDE.find(p=>p[0]===id)[1],q=(a,c)=>`mailto:${CORREO}?subject=${encodeURIComponent(a)}&body=${encodeURIComponent(c)}`;
  marcar($('pide'),$('pide').querySelector(`[data-p="${id}"]`));
  $('enviar').href=$('correo').href=q(`Consulta: ${n}`,`Hola, Luis:\r\n\r\nNecesito: ${id==='otro'?'':n}\r\nPara quién es: \r\nPara cuándo: \r\n\r\nMi nombre: \r\n`);
};
$('pide').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pedir(b.dataset.p)});
for(const a of document.querySelectorAll('[data-pide]'))a.addEventListener('click',()=>pedir(a.dataset.pide));
$('copy').onclick=async()=>{const b=$('copy');try{await navigator.clipboard.writeText(CORREO);b.textContent='Correo copiado'}catch{b.textContent='Selecciona el correo para copiarlo'}setTimeout(()=>b.textContent='Copiar correo',2200)};
}
