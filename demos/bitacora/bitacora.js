
{
const P={x:'<path d="M6 6l12 12M18 6L6 18"/>',chev:'<path d="M6 9l6 6 6-6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',ppl:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/>'};
const ic=k=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ===== DATOS DE EJEMPLO. Personas, empresas y cifras inventadas. Reemplaza este bloque por los tuyos. ===== */
const F=n=>{const d=new Date();d.setDate(d.getDate()+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const UPDATED=F(0);
const ME='Yo';
const PROJECTS=[
{id:'vivero',name:'Vivero Raíces',client:'Camila R. · mentoría',c:'#5AB8FF',state:'Mentoría en curso: ventas y marketing.',
 ideas:['Talleres pagados los sábados, para sumar ingresos entre temporadas.','Plantas en "adopción": venta con ficha y seguimiento.']},
{id:'pan',name:'Panadería La Espiga',client:'Hugo V. · diagnóstico',c:'#FFB547',state:'Primera visita agendada.'},
{id:'taller',name:'Taller de Innovación',client:'Oficina de fomento productivo',c:'#98A2B3',state:'Preparando materiales.'},
{id:'cafe',name:'Café Bruma',client:'Ignacio L. · asesoría',c:'#24344F',state:'Quedó pendiente una reunión de cierre.'},
{id:'web',name:'Tienda en línea Lana Sur',client:'Marta P. · desarrollo',c:'#1F6FB2',state:'Cerrado.',archived:true}];
const SCHEDULE=[
{id:'vi-2',p:'vivero',title:'Segunda sesión con Vivero Raíces',note:'Camila prefiere jueves por la tarde.'},
{id:'ta-env',p:'taller',title:'Bloque para enviar los materiales del taller',note:'Tres archivos en un solo correo.'}];
const AGENDA=[
{d:F(0),t:'16:00 – 17:00',title:'Visita a Panadería La Espiga',src:'Reunión',p:'pan'},
{d:F(3),t:'10:00 – 13:00',title:'Taller de Innovación, primera parte',src:'Gestión',p:'taller'}];
const MEETINGS=[
{id:'ej-1',p:'vivero',date:F(-2),time:'15:00',min:55,people:2,title:'Primera sesión de mentoría',
 take:'El vivero vende bien en primavera y casi nada en invierno. Partimos por medir las ventas de cada semana.',
 dec:['Registrar ventas por producto durante 30 días.','Probar un taller pagado antes de invertir en publicidad.'],
 ins:['Las clientas que reciben una ficha de cuidado vuelven más.','El despacho cuesta más de lo que se cobra.'],
 tasks:[['Camila R.','Anotar las ventas de cada día.'],['Yo','Enviar la planilla de registro.'],['Yo','Proponer precio y programa del primer taller.']],
 nxt:['Revisar el costo real del despacho.'],risk:['Sin registro de ventas no se puede comparar.']},
{id:'ej-2',p:'taller',date:F(-6),time:'11:00',min:40,people:4,title:'Coordinación del taller',
 take:'Serán 20 participantes, en dos mañanas. Falta confirmar la sala.',
 dec:['Trabajar con casos de los propios participantes.'],ins:['La mitad del grupo vende solo por redes sociales.'],
 tasks:[['Oficina de fomento','Confirmar sala y proyector.'],['Yo','Preparar la guía de trabajo impresa.']],nxt:[],risk:['La sala todavía no está reservada.']},
{id:'ej-4',p:'cafe',date:F(-52),time:'17:00',min:45,people:2,title:'Revisión de la carta',take:'La carta tiene demasiados productos y varios no dejan margen.',dec:['Reducir la carta a 18 productos.'],ins:[],tasks:[['Ignacio L.','Calcular el costo de los cinco productos más vendidos.']],nxt:[],risk:[]},
{id:'ej-3',p:'web',date:F(-40),time:'09:30',min:30,people:2,title:'Entrega de la tienda en línea',take:'La tienda quedó publicada y con pago en línea.',dec:['Soporte por 30 días.'],ins:[],tasks:[],nxt:[],risk:[]}];
const CALS=[['reunion','Reunión'],['gestion','Gestión'],['clases','Clases']];
const MODES=[['diario-correo','Diaria + correo','Claude revisa tus reuniones y tu agenda cada noche, y te escribe solo si hay algo pendiente.'],['diario','Diaria, sin correo','Claude actualiza la bitácora, sin enviar correos.'],['manual','Solo a pedido','No se revisa nada hasta que digas "actualiza la bitácora".']];

/* ===== Estado: base de datos del artefacto, con respaldo local ===== */
const DEF={mode:'diario-correo',hour:'19:47',cals:['reunion','gestion','clases'],showArch:false};
const S={tasks:{},projects:{},sched:{},manual:{},config:{...DEF}};
const LS='bitacora-reuniones-v1';
try{const o=JSON.parse(localStorage.getItem(LS)||'{}');for(const k in S)if(o[k])S[k]=k==='config'?{...DEF,...o[k]}:o[k]}catch(e){}
let db=null;
const local=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};
function put(col,id,val){if(col==='config')S.config=val;else if(val===null)delete S[col][id];else S[col][id]=val;local();
 if(db){const d=db.doc(col+'/'+id);(val===null?d.delete():d.set(val)).catch(()=>{})}render()}
let tt,undoFn=null;
function toast(h,undo){const t=document.getElementById('toast');t.innerHTML=h+(undo?'<button type="button" id="undo">Deshacer</button>':'');undoFn=undo||null;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{t.classList.remove('on');undoFn=null},undo?5000:2200)}

const today=new Date();today.setHours(0,0,0,0);
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dd=s=>Math.round((pd(s)-today)/864e5);
const ago=s=>-dd(s);
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIA=['dom','lun','mar','mié','jue','vie','sáb'];
const fd=s=>{const d=pd(s);return `${DIA[d.getDay()]} ${d.getDate()} ${MES[d.getMonth()]}`};
const when=s=>dd(s)===0?'Hoy':dd(s)===1?'Mañana':fd(s);
const proj=id=>PROJECTS.find(p=>p.id===id)||{id,name:'Sin proyecto',c:'#98A2B3'};
const arch=p=>(S.projects[p.id]?.archived??p.archived)||false;
const live=()=>PROJECTS.filter(p=>!arch(p));
let view='hoy',filt=null,q='',tseg='mias';

/* Une tareas de reuniones y tareas propias en una sola lista ordenada por fecha */
function allTasks(){const r=[];
 MEETINGS.forEach(m=>{const p=proj(m.p);if(arch(p))return;m.tasks.forEach((t,i)=>{const id=m.id+'-'+i,s=S.tasks[id]||{};if(s.dismissed)return;r.push({id,col:'tasks',who:t[0],text:t[1],p,since:m.date,due:s.due||'',done:!!s.done})})});
 Object.entries(S.manual).forEach(([id,t])=>{const p=proj(t.p);if(arch(p)||t.dismissed||!t.text)return;r.push({id,col:'manual',who:t.who||ME,text:t.text,p,since:t.created||UPDATED,due:t.due||'',done:!!t.done})});
 const k=t=>(t.due||'9999')+t.since;return r.sort((a,b)=>k(a)<k(b)?-1:1)}
const mine=t=>t.who===ME;
const pendSched=()=>SCHEDULE.filter(s=>!arch(proj(s.p))&&!S.sched[s.id]?.done);

function dueLabel(t){if(!t.due)return `<span>${ago(t.since)} días abierta</span>`;const n=dd(t.due);
 return n<0?`<span class="late">Vencida hace ${-n} día${n===-1?'':'s'}</span>`:n===0?'<span class="late">Vence hoy</span>':n===1?'<span class="okc">Vence mañana</span>':`<span>Vence ${fd(t.due)}</span>`}
function trow(t){const k=t.col+'|'+t.id;return `<div class="row${t.done?' done':''}"><input class="ck" type="checkbox" data-done="${esc(k)}" ${t.done?'checked':''} aria-label="Marcar como hecha"><div><div class="tx">${esc(t.text)}</div><div class="meta"><span class="tag" style="--c:${t.p.c}">${esc(t.p.name)}</span>${mine(t)?'':`<span>Responsable: ${esc(t.who)}</span>`}${t.done?'':dueLabel(t)}</div></div>
 <div class="acts">${t.done?'':`<input class="date" type="date" data-due="${esc(k)}" value="${esc(t.due)}" aria-label="Fecha límite">`}<button class="ib" type="button" data-dis="${esc(k)}" aria-label="Ya no vigente" title="Ya no vigente">${ic('x')}</button></div></div>`}

function head(){const ts=allTasks().filter(t=>!t.done);
 const L=[['hoy','Hoy',pendSched().length||''],['tareas','Tareas',ts.length],['reuniones','Reuniones',MEETINGS.filter(m=>!arch(proj(m.p))).length],['proyectos','Proyectos',live().length],['ajustes','Ajustes','']];
 document.getElementById('nav').innerHTML=L.map(l=>`<a class="pill" href="#${l[0]}" ${view===l[0]?'aria-current="page"':''}>${l[1]}${l[2]!==''?`<span class="ct">${l[2]}</span>`:''}</a>`).join('');
 const my=ts.filter(mine),wait=ts.filter(t=>!mine(t)),late=ts.filter(t=>t.due&&dd(t.due)<0).length,todayEv=AGENDA.filter(a=>a.d===iso(today)&&a.src!=='Festivos').length;
 const K=[[todayEv,'en tu agenda hoy','a'],[my.length,'tareas tuyas',''],[wait.length,'esperando de otros','c'],[late,'vencidas','']];
 document.getElementById('kpis').innerHTML=K.map(k=>`<div class="kpi ${k[2]}"><b>${k[0]}</b><span>${k[1]}</span></div>`).join('');
 const nx=AGENDA.find(a=>dd(a.d)>=0&&a.src!=='Festivos');
 document.getElementById('lede').innerHTML=nx?`Lo próximo: <b>${esc(nx.title)}</b>, ${when(nx.d).toLowerCase()} · ${esc(nx.t)}.`:'No tienes nada agendado en tus calendarios de trabajo.';
}

function vHoy(){const ts=allTasks().filter(t=>!t.done),ps=pendSched();
 const days=[];for(let k=0;k<14;k++){const d=new Date(today);d.setDate(d.getDate()+k);days.push(d)}
 const strip=w=>`<div class="week">${days.slice(w*7,w*7+7).map((d,k)=>{const ev=AGENDA.filter(a=>a.d===iso(d));return `<div class="dc${w===0&&k===0?' t':''}"><small>${w===0&&k===0?'hoy':DIA[d.getDay()]}</small><b>${d.getDate()}</b>${ev.map(e=>`<i class="${e.src==='Festivos'?'f':''}" title="${esc(e.title)}"></i>`).join('')}</div>`}).join('')}</div>`;
 const up=AGENDA.filter(a=>dd(a.d)>=0&&dd(a.d)<14);
 const focus=ts.filter(mine).slice(0,5),wait=ts.filter(t=>!mine(t));
 return `<div class="grid"><div class="col">
 <div class="box"><div class="bh"><h2>Próximas dos semanas</h2><span>calendarios de trabajo y feriados</span></div>${strip(0)}<div style="height:6px"></div>${strip(1)}
 <div class="evs">${up.map(e=>`<div class="ev"><div class="w">${when(e.d)}<small>${esc(e.t)}</small></div><div><div>${esc(e.title)}</div><small class="s">${esc(e.src)}</small></div></div>`).join('')||'<p class="empty">Nada agendado. Buen momento para fijar sesiones.</p>'}</div></div>
 <div class="box"><div class="bh"><h2>Tu foco</h2><span>primero lo que tiene fecha</span><a class="btn s" href="#tareas">Ver todas</a></div>${focus.map(trow).join('')||'<p class="empty">Sin tareas tuyas abiertas. Todo al día.</p>'}</div>
 </div><div class="col">
 <div class="box"><div class="bh"><h2>Por agendar</h2><span>${ps.length} abiertas</span></div>${ps.map(s=>{const p=proj(s.p);return `<div class="ask"><span class="tag" style="--c:${p.c}">${esc(p.name)}</span><h3>${esc(s.title)}</h3><p>${esc(s.note)}</p><button class="btn s" type="button" data-s="${s.id}">Ya agendé</button></div>`}).join('')||'<p class="empty">Nada pendiente por agendar.</p>'}</div>
 <div class="box"><div class="bh"><h2>Esperando de otros</h2><span>${wait.length}</span></div>${wait.map(trow).join('')||'<p class="empty">Nadie te debe nada.</p>'}</div>
 </div></div>`}

function vTareas(){const all=allTasks();const sets={mias:all.filter(t=>mine(t)&&!t.done),otros:all.filter(t=>!mine(t)&&!t.done),hechas:all.filter(t=>t.done)};
 const L=[['mias','Mías'],['otros','Esperando de otros'],['hechas','Hechas']];
 return `<div class="box"><div class="bh"><h2>Tareas</h2><span>fecha opcional · la × la marca como no vigente</span></div>
 <form class="add" id="addf"><input type="text" id="at" placeholder="Nueva tarea, por ejemplo: enviar propuesta a Camila R." required maxlength="200" aria-label="Nueva tarea">
 <select id="ap" aria-label="Proyecto">${live().map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select>
 <input type="date" id="ad" aria-label="Fecha límite"><button class="btn p" type="submit">Agregar</button></form>
 <div class="seg" role="group" aria-label="Filtro">${L.map(l=>`<button type="button" data-seg="${l[0]}" aria-pressed="${tseg===l[0]}">${l[1]} · ${sets[l[0]].length}</button>`).join('')}</div>
 <div>${sets[tseg].map(trow).join('')||'<p class="empty">Nada por aquí.</p>'}</div></div>`}

function minuta(m){const p=proj(m.p),b=a=>a.map(x=>'• '+x).join('\n');
 return [`Minuta · ${m.title}`,`${p.name} · ${fd(m.date)} ${pd(m.date).getFullYear()} · ${m.time}`,'',m.take,m.dec.length?'\nDecisiones\n'+b(m.dec):'',m.tasks.length?'\nTareas\n'+m.tasks.map(t=>`• ${t[1]} (${t[0]})`).join('\n'):'',m.nxt.length?'\nPróximos pasos\n'+b(m.nxt):''].filter(Boolean).join('\n')}
function sec(t,a,c){return a&&a.length?`<div class="sec" style="--k:${c}"><h4><i></i>${t}</h4><ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
function vReu(){const ps=PROJECTS.filter(p=>S.config.showArch||!arch(p)),Q=q.trim().toLowerCase();
 const ms=MEETINGS.filter(m=>(S.config.showArch||!arch(proj(m.p)))&&(!filt||m.p===filt)&&(!Q||JSON.stringify(m).toLowerCase().includes(Q)));
 return `<div class="tools"><input class="search" id="q" type="search" placeholder="Buscar en reuniones" value="${esc(q)}" aria-label="Buscar en reuniones"><div class="fl"><button class="f" type="button" data-f="" aria-pressed="${!filt}">Todas</button>${ps.map(p=>`<button class="f" type="button" style="--c:${p.c}" data-f="${p.id}" aria-pressed="${filt===p.id}">${esc(p.name)}</button>`).join('')}</div></div>
 ${ms.map((m,n)=>{const p=proj(m.p),d=pd(m.date);return `<details class="mt" ${n===0&&!Q?'open':''}><summary><div class="dt"><b>${d.getDate()}</b><small>${MES[d.getMonth()]} ${String(d.getFullYear()).slice(2)}</small></div><div><span class="tag" style="--c:${p.c}">${esc(p.name)}</span><h3>${esc(m.title)}</h3><p class="tk">${esc(m.take)}</p><div class="meta" style="margin-top:8px"><span>${ic('clock')} ${m.time} · ${m.min} min</span><span>${ic('ppl')} ${m.people}</span><span>${m.tasks.length} tareas</span>${m.risk.length?`<span class="late">${m.risk.length} riesgo${m.risk.length>1?'s':''}</span>`:''}</div></div><span class="chev">${ic('chev')}</span></summary>
 <div class="mb">${sec('Decisiones',m.dec,'var(--ac)')}${sec('Insights',m.ins,'#FFB547')}
 ${m.tasks.length?`<div class="sec w" style="--k:var(--ink)"><h4><i></i>Tareas</h4>${m.tasks.map((t,i)=>{const id=m.id+'-'+i,s=S.tasks[id]||{};return s.dismissed?'':trow({id,col:'tasks',who:t[0],text:t[1],p,since:m.date,due:s.due||'',done:!!s.done})}).join('')}</div>`:''}
 ${sec('Próximos pasos',m.nxt,'var(--ok)')}${sec('Riesgos',m.risk,'var(--late)')}</div>
 <div class="mf"><button class="btn s" type="button" data-copy="${m.id}">${ic('copy')} Copiar minuta</button>${m.url?`<a href="${esc(m.url)}">Ver informe completo</a>`:''}</div></details>`}).join('')||'<p class="empty">Sin reuniones que coincidan.</p>'}`}

function vPro(){const ps=PROJECTS.filter(p=>S.config.showArch||!arch(p)),ts=allTasks();
 return `<div class="pg">${ps.map(p=>{const ms=MEETINGS.filter(m=>m.p===p.id),a=arch(p),last=ms[0]?.date,ag=AGENDA.find(e=>e.p===p.id&&dd(e.d)>=0);
 const days=last?ago(last):null,heat=ag?100:days==null?0:Math.max(6,100-days*1.5);
 const st=a?['Archivado','g']:ag?[when(ag.d),'']:days!=null&&days>45?['Enfriándose','c']:['Activo','g'];
 const ot=ts.filter(t=>t.p.id===p.id&&!t.done).length;
 return `<article class="pc${a?' arch':''}"><div class="ph"><div><h3>${esc(p.name)}</h3><p>${esc(p.client)}</p></div><span class="chip ${st[1]}">${esc(st[0])}</span></div><div class="pb">
 <div class="nums"><div><b>${ms.length}</b><span>reuniones</span></div><div><b>${ot}</b><span>tareas abiertas</span></div><div><b>${days==null?'—':days}</b><span>días sin reunión</span></div></div>
 <div><div class="meta" style="margin:0 0 6px">Cercanía con el proyecto</div><div class="heat"><i style="width:${heat}%"></i></div></div>
 <p class="note" style="font-size:14px;color:var(--ink)">${esc(a?'Archivado.':p.state)}</p>
 ${p.ideas?`<ul class="ideas">${p.ideas.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 <div class="pf">${ms.length?`<button class="btn s" type="button" data-go="${p.id}">Ver reuniones</button>`:''}<button class="btn s" type="button" data-ar="${p.id}">${a?'Reactivar':'Archivar'}</button></div></div></article>`}).join('')}</div>`}

function vAju(){const c=S.config;
 return `<div class="set"><div class="box"><div class="bh"><h2>Tipo de actualización</h2><span>rige desde la próxima revisión</span></div><div class="opts">${MODES.map(m=>`<label class="opt"><input type="radio" name="mode" value="${m[0]}" ${c.mode===m[0]?'checked':''}><b>${m[1]}</b><span>${m[2]}</span></label>`).join('')}</div></div>
 <div class="box"><div class="bh"><h2>Calendarios que se revisan</h2><span>los personales y familiares nunca se leen</span></div>${CALS.map(k=>`<label class="tg"><p>${k[1]}</p><input class="sw" type="checkbox" data-cal="${k[0]}" ${c.cals.includes(k[0])?'checked':''}></label>`).join('')}</div>
 <div class="box"><div class="bh"><h2>Vista</h2></div><label class="tg"><p>Mostrar proyectos archivados<small>Siguen guardados aunque no se vean.</small></p><input class="sw" type="checkbox" id="sa" ${c.showArch?'checked':''}></label></div>
 <p class="note">Revisión a las 19:47, hora de Chile. ${db?'Tus cambios se sincronizan y Claude los lee en cada revisión.':'Abre la bitácora con tu sesión iniciada para que Claude lea estos ajustes.'}</p></div>`}

const VIEWS={hoy:vHoy,tareas:vTareas,reuniones:vReu,proyectos:vPro,ajustes:vAju};
function render(){head();
 for(const v in VIEWS)document.getElementById('v-'+v).classList.toggle('on',v===view);
 const a=document.activeElement,keepQ=a&&a.id==='q',pos=keepQ?a.selectionStart:0;
 const typing=a&&(a.id==='at'||a.id==='ad'||a.id==='ap');if(typing&&view==='tareas')return;
 document.getElementById('v-'+view).innerHTML=VIEWS[view]();
 if(keepQ){const e=document.getElementById('q');if(e){e.focus();e.setSelectionRange(pos,pos)}}
 const u=pd(UPDATED);document.getElementById('foot').textContent=`Datos al ${u.getDate()} de ${MESL[u.getMonth()]} · ${MODES.find(m=>m[0]===S.config.mode)?.[1]||''} · ${db?'Sincronizado en tus dispositivos':'Guardado en este navegador'}`;
}
function route(){const h=location.hash.slice(1);view=h in VIEWS?h:'hoy';render();scrollTo(0,0)}
addEventListener('hashchange',route);
const split=s=>s.split('|');
const cur=(col,id)=>({...(S[col][id]||{})});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
 if(d.done){const[c,id]=split(d.done),prev=cur(c,id);put(c,id,{...prev,done:t.checked});if(t.checked)toast('Tarea hecha',()=>put(c,id,prev))}
 else if(d.due){const[c,id]=split(d.due);const v=cur(c,id);if(t.value)v.due=t.value;else delete v.due;put(c,id,v)}
 else if(t.name==='mode'){put('config','main',{...S.config,mode:t.value});toast('Guardado')}
 else if(d.cal){const s=new Set(S.config.cals);t.checked?s.add(d.cal):s.delete(d.cal);put('config','main',{...S.config,cals:[...s]});toast('Guardado')}
 else if(t.id==='sa'){put('config','main',{...S.config,showArch:t.checked})}});
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;render()}});
document.addEventListener('submit',e=>{if(e.target.id!=='addf')return;e.preventDefault();const at=document.getElementById('at'),text=at.value.trim();if(!text)return;
 const id='m'+Date.now().toString(36),due=document.getElementById('ad').value,v={text,p:document.getElementById('ap').value,who:ME,created:iso(new Date())};if(due)v.due=due;
 at.blur();tseg='mias';put('manual',id,v);toast('Tarea agregada',()=>put('manual',id,null))});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id==='undo'){if(undoFn){const f=undoFn;undoFn=null;f();toast('Restaurado')}return}
 if(d.dis){const[c,id]=split(d.dis),prev=S[c][id]?cur(c,id):null;put(c,id,{...cur(c,id),dismissed:true});toast('Marcada como no vigente',()=>put(c,id,prev))}
 else if(d.s){put('sched',d.s,{done:true});toast('Marcado como agendado',()=>put('sched',d.s,null))}
 else if(d.ar){const was=arch(proj(d.ar));put('projects',d.ar,{archived:!was});toast(was?'Proyecto reactivado':'Proyecto archivado')}
 else if(d.go){filt=d.go;q='';location.hash='reuniones'}
 else if(d.f!==undefined){filt=d.f||null;render()}
 else if(d.seg){tseg=d.seg;render()}
 else if(d.copy){const m=MEETINGS.find(x=>x.id===d.copy);try{await navigator.clipboard.writeText(minuta(m));toast('Minuta copiada · <b>lista para pegar</b>')}catch(err){toast('No pude copiar en este navegador')}}});
route();
(async()=>{try{if(!window.claude)return;const x=await claude.use('db');if(!x)return;db=x;
 for(const col of ['tasks','projects','sched','manual','config'])db.collection(col).onSnapshot(sn=>{if(sn.metadata&&sn.metadata.fromCache&&!sn.docs.length)return;
  if(col==='config'){sn.docs.forEach(dc=>{if(dc.id==='main')S.config={...DEF,...dc.data()}})}else{const n={};sn.docs.forEach(dc=>{n[dc.id]={...dc.data()}});S[col]=n}
  local();render()},()=>{});
 render()}catch(e){}})();
}
