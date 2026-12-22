const $ = selector => document.querySelector(selector)
const icons = {
 heart:'M20.6 5.2a5.4 5.4 0 0 0-7.6 0l-1 1-1-1a5.4 5.4 0 0 0-7.6 7.7l8.6 8.2 8.6-8.2a5.4 5.4 0 0 0 0-7.7Z',
 plus:'M5 12h14M12 5v14',menu:'M3 6h18M3 12h18M3 18h18',x:'M6 6l12 12m0-12L6 18',
 key:'M15 2a7 7 0 1 1-2.1 13.7L10 19H7v3H2v-5l6.3-6.3A7 7 0 0 1 15 2ZM17 7h.01',
 home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
 pin:'M20 10c0 5.3-8 12-8 12S4 15.3 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 area:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M4 20 20 4',
 bed:'M2 20V6m0 10h20v4m0-4v-4a3 3 0 0 0-3-3h-7v7M9 11a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 bath:'M2 12h20M4 12V5a3 3 0 0 1 6 0v1M8 6h4M4 13v2a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-2M7 19l-1 2m11-2 1 2',
 sort:'M3 5h18M3 12h12M3 19h6',chat:'M4 17a9.5 9.5 0 1 1 3 3l-5 2ZM8 7c.5 5 4 8 9 9m-9-9 2 2-1 1m8 6-2-2-1 1',
 print:'M6 9V3h12v6M6 18H3V9h18v9h-3M6 14h12v8H6ZM17 11h1'
}
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="${icons[name]}"/></svg>`
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i))
const phone='51949392200'
const whatsapp = text => 'https://wa.me/'+phone+'?text='+encodeURIComponent(text)
$('#contact').href=whatsapp('Hola, quisiera información sobre los clasificados de Casas & Propiedades en Trujillo.')
// Los avisos iniciales representan una edición de demostración.
const rows=[
 ['Casa','Venta','San Judas Tadeo','Trujillo','Casa de estreno frente a parque',169000,198.87,4,3,'Casa en esquina de tres pisos, con cochera, terraza y zona de parrilla. El dormitorio principal tiene balcón, vestidor y baño privado.'],
 ['Departamento','Alquiler','California','Víctor Larco Herrera','Departamento con balcón',1800,95,3,2,'Sala comedor con vista exterior, cocina equipada y lavandería independiente. Cerca del parque California y del colegio San José Obrero.'],
 ['Terreno','Venta','Quirihuac','Laredo','Terreno con vista al valle',660000,16500,0,0,'Terreno en el valle de Quirihuac, con servicios de agua y luz. Precio referencial de US$ 40 por m².'],
 ['Casa','Alquiler','San Isidro II Etapa','Trujillo','Casa familiar de dos pisos',3200,281,4,3,'Casa cerca de la avenida Metropolitana II y a tres cuadras de la UPN. Cuenta con patio, jardín y cochera.'],
 ['Departamento','Venta','Santo Dominguito','Trujillo','Dúplex con cocina americana',73500,156,2,1,'Segundo piso de 78 m² terminado y tercer nivel de 78 m² en construcción. Sala comedor con vista a la avenida y lavandería interior.'],
 ['Local comercial','Alquiler','Calle Caquetá','Trujillo','Local comercial en primer piso',1500,50,0,1,'Ambiente abierto con ingreso directo desde la calle. Cerca de Transportes Flores y Emtrafesa.'],
 ['Habitación','Alquiler','San Andrés','Trujillo','Habitación amoblada cerca de la UNT',550,18,1,1,'Habitación individual con escritorio, cama, clóset y baño propio. Cerca del campus de la Universidad Nacional de Trujillo.'],
 ['Departamento','Venta','La Merced','Trujillo','Departamento en primer piso',128000,130.87,3,2,'Departamento con amplia sala comedor, cocina independiente, patio y zona de lavandería, cerca de parques y comercios.'],
 ['Terreno','Venta','El Bosque','Trujillo','Lote urbano de 8 m de frente',96000,160,0,0,'Propiedad a valor de terreno, con 8 m de frente y 20 m de fondo. La construcción existente requiere demolición.']
]
const listings=rows.map(([type,op,zone,district,title,amount,area,beds,baths,desc],id)=>({type,op,zone,district,title,amount,area,beds,baths,desc,id,code:'CP-'+(101+id)}))
const types=[...new Set(listings.map(x=>x.type))]
const fmt = n => n.toLocaleString('en-US')
const price = p => (p.op==='Venta'?'US$ ':'S/ ')+fmt(p.amount)
const where = p => p.zone+', '+p.district
const facts=p=>`<div class="facts"><span>${icon('area')}${fmt(p.area)} m²</span>${p.beds?`<span>${icon('bed')}${p.beds} dorm.</span>`:''}${p.baths?`<span>${icon('bath')}${p.baths} baño${p.baths>1?'s':''}</span>`:''}${p.type==='Terreno'?`<span>US$ ${fmt(p.amount/p.area)}/m²</span>`:''}</div>`
const priceLine=p=>`<p class="price">${price(p)}${p.op==='Alquiler'?' <small>/ mes</small>':''}</p>`
const locationLine=p=>`<p class="location">${icon('pin')}${where(p)}</p>`
const photo=p=>`<img src="img/${p.id}.webp" alt="Imagen referencial de ${p.type.toLowerCase()} en ${p.zone}">`
const normalize=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(urb\.?|urbanizacion)\s+/,'')
const savedKey='cp.trujillo.saved.v1'
let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem(savedKey)||'[]').filter(i=>listings[i]))}catch{}
const favorite=p=>`<button class="fav" aria-label="${saved.has(p.id)?'Quitar de guardados':'Guardar aviso'} · ${p.title}" aria-pressed="${saved.has(p.id)}" data-fav="${p.id}">${icon('heart')}</button>`
const card=p=>`<article class="card"><div class="picture">${photo(p)}<span class="badge ${p.op==='Alquiler'?'rent':''}">En ${p.op.toLowerCase()}</span></div>
<div class="card-body">${priceLine(p)}<h3><a href="#${p.code}" data-id="${p.id}">${p.title}</a></h3>${locationLine(p)}${facts(p)}</div>${favorite(p)}</article>`
const op=$('#op'),kind=$('#kind'),place=$('#place'),sort=$('#sort'),suggest=$('#suggestions'),detail=$('#detail'),publish=$('#publish')
for(const t of types){kind.add(new Option(t,t));$('#postKind').add(new Option(t,t))}
let view='inicio',activeFilters={op:'',kind:'',zone:'',sort:''}
function updateCount(){$('#count').hidden=!saved.size;$('#count').textContent=saved.size}
function render(){
 updateCount()
 const home=view==='inicio',book=view==='impreso',liked=view==='guardados',all=view==='avisos'
 $('#printView').hidden=!book;$('#results').hidden=book;$('#hero').hidden=book||liked
 $('#results').classList.toggle('savedView',liked)
 document.querySelectorAll('nav a,.saved').forEach(a=>{
 const current=a.hash==='#'+view;a.classList.toggle('active',current)
 if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 })
 if(book)return
 $('#heading').textContent=home?'Avisos destacados':liked?'Avisos guardados':'Todos los avisos'
 $('#all').hidden=all;$('#refine').hidden=!all;$('#summary').hidden=!all
 let data=home?listings.slice(0,3):liked?listings.filter(x=>saved.has(x.id)):listings.slice()
 const f=activeFilters
 $('#clear').hidden=!all||!Object.values(f).some(Boolean)
 if(all){
 data=data.filter(p=>(!f.kind||p.type===f.kind)&&(!f.op||p.op===f.op)&&normalize(where(p)+' Trujillo La Libertad '+p.code+' '+p.title).includes(normalize(f.zone)))
 if(f.sort==='size')data.sort((a,b)=>b.area-a.area)
 else if(f.sort)data.sort((a,b)=>a.op.localeCompare(b.op)||(f.sort==='low'?a.amount-b.amount:b.amount-a.amount))
 $('#filters').innerHTML=['',...types].map(t=>`<button data-type="${t}" aria-pressed="${f.kind===t}">${t||'Todos'}</button>`).join('')
 const result=[data.length+(data.length===1?' aviso':' avisos'),f.op,f.zone].filter(Boolean)
 if(['low','high'].includes(f.sort)&&!f.op)result.push('Ordenados por precio dentro de cada moneda')
 $('#summary').textContent=result.join(' · ')
 }
 $('#cards').innerHTML=data.map(card).join('')||`<div class="empty">${icon(liked?'heart':'search')}<h3>${liked?'Todavía no guardaste avisos':'No encontramos avisos con esos filtros'}</h3><p>${liked?'Usa el corazón de cada aviso para guardarlo en este dispositivo.':'Prueba otra zona o cambia el tipo de inmueble.'}</p><button class="primary" data-reset>Ver todos los avisos</button></div>`
}
function setFilters(f={}){activeFilters={op:'',kind:'',zone:'',sort:'',...f};op.value=activeFilters.op;kind.value=activeFilters.kind;place.value=activeFilters.zone;sort.value=activeFilters.sort}
function closeMenu(){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
function go(target,filters={},scroll=false,push=true){
 closeMenu();hideOptions()
 if(detail.open)detail.close()
 if(publish.open)publish.close()
 view=target;setFilters(filters)
 if(push)history.pushState({filters:activeFilters},'','#'+target)
 render();if(scroll)$('#results').scrollIntoView();else window.scrollTo(0,0)
}
function restore(){
 const hash=location.hash.slice(1),p=listings.find(x=>x.code===hash)
 go(['avisos','guardados','impreso'].includes(hash)?hash:'inicio',history.state?.filters||{},false,false)
 if(p)showDetails(p)
}
window.onpopstate=restore
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'))
function search(){
 go('avisos',{op:op.value,kind:kind.value,zone:place.value.trim(),sort:sort.value},true)
}
$('#search').onsubmit=e=>{e.preventDefault();search()}
$('#clear').onclick=()=>go('avisos',{},true)
sort.onchange=()=>{activeFilters.sort=sort.value;history.replaceState({filters:activeFilters},'');render()}
const areas=[...new Set(listings.flatMap(p=>[p.zone,p.district]))]
let idx=-1
function hideOptions(){idx=-1;suggest.hidden=true;place.setAttribute('aria-expanded','false');place.removeAttribute('aria-activedescendant')}
function options(){
 hideOptions()
 const zones=areas.filter(s=>normalize(s).includes(normalize(place.value))).slice(0,7)
 if(!zones.length)return
 suggest.innerHTML=zones.map((s,i)=>`<button type="button" role="option" tabindex="-1" id="opt${i}" data-area="${s}">${icon('pin')}${s}</button>`).join('')
 suggest.hidden=false;place.setAttribute('aria-expanded','true')
}
place.onfocus=place.oninput=options
place.onkeydown=e=>{
 if(e.key==='Escape'||e.key==='Tab')return hideOptions()
 if(e.key==='Enter'&&idx>=0){e.preventDefault();suggest.children[idx].click();return}
 if(!['ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault();if(suggest.hidden)options();if(suggest.hidden)return
 const n=suggest.children.length
 idx=(idx+(e.key==='ArrowDown'?1:-1)+n)%n
 Array.from(suggest.children).forEach((c,i)=>c.classList.toggle('on',i===idx))
 place.setAttribute('aria-activedescendant','opt'+idx)
 suggest.children[idx].scrollIntoView({block:'nearest'})
}
function showDetails(p){
 const message='Hola, vi el aviso '+p.code+' ('+p.title+', '+p.zone+') en Casas & Propiedades. ¿Podrían confirmar su disponibilidad y precio?'
 detail.innerHTML=`<button class="close" aria-label="Cerrar" data-close>${icon('x')}</button>${photo(p)}<div class="details">${priceLine(p)}<h2 id="detailTitle">${p.title}</h2>${locationLine(p)}${facts(p)}<p>${p.desc}</p><p class="demo">${p.code} · ${p.type} en ${p.op.toLowerCase()} · Aviso de muestra. Imagen y precio referenciales.</p><div class="actions"><a class="primary" href="${whatsapp(message)}" rel="noopener" target="_blank">${icon('chat')}Consultar por WhatsApp</a>${favorite(p)}</div></div>`
 detail.showModal();detail.scrollTop=0
}
function favoriteClick(btn){
 const id=Number(btn.dataset.fav)
 if(saved.has(id))saved.delete(id);else saved.add(id)
 try{localStorage.setItem(savedKey,JSON.stringify([...saved]))}catch{}
 updateCount()
 document.querySelectorAll('[data-fav="'+id+'"]').forEach(b=>{b.setAttribute('aria-pressed',saved.has(id));b.setAttribute('aria-label',(saved.has(id)?'Quitar de guardados':'Guardar aviso')+' · '+listings[id].title)})
 if(view==='guardados')render()
}
document.addEventListener('click',e=>{
 if(!e.target.closest('.zone'))hideOptions()
 if(!e.target.closest('#menu,nav'))closeMenu()
 const b=e.target.closest('button,a')
 if(!b)return
 const d=b.dataset
 if(d.fav!==undefined)return favoriteClick(b)
 if(d.id!==undefined){e.preventDefault();showDetails(listings[d.id]);return}
 if(d.area){place.value=d.area;place.focus();hideOptions();return}
 if(d.type!==undefined){go('avisos',{...activeFilters,kind:d.type},true);return}
 if('reset' in d){go('avisos',{},true);return}
 if('post' in d){publish.showModal();publish.scrollTop=0;return}
 if('close' in d){b.closest('dialog').close();return}
 if(b.id==='print'){window.print();return}
 if(b.matches('a[href^="#"]')&&!e.metaKey&&!e.ctrlKey){e.preventDefault();go(b.hash.slice(1))}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
for(const modal of [detail,publish])modal.addEventListener('click',e=>{
 const r=modal.getBoundingClientRect()
 if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()
})
const form=$('#postForm')
function reviewing(on){form.hidden=on;$('#review').hidden=!on;$('#postTitle').textContent=on?'Revisa tu aviso':'Publicar aviso';publish.scrollTop=0}
form.oninput=e=>e.target.setCustomValidity('')
form.onsubmit=e=>{
 e.preventDefault()
 const data=Object.fromEntries(new FormData(form))
 for(const key of ['zone','body']){
 const el=form.elements[key]
 if(!data[key].trim()){el.setCustomValidity('Escribe los datos de tu aviso.');el.reportValidity();return}
 }
 const txt=[data.type+' en '+data.operation.toLowerCase()+' · '+data.zone.trim(),data.area?fmt(+data.area)+' m²':'',data.price?data.currency+' '+fmt(+data.price)+(data.operation==='Alquiler'?' al mes':''):'Precio a consultar',data.body.trim(),'Publicación solicitada: '+data.format].filter(Boolean).join('\n')
 $('.draft').textContent=txt
 $('#quote').href=whatsapp('Hola, quisiera cotizar este aviso en Clasificados Casas & Propiedades.\n\n'+txt+'\n\n¿Cuánto cuesta y cuándo se publicaría?')
 reviewing(true);$('#quote').focus()
}
$('#edit').onclick=()=>reviewing(false)
function newspaper(){
 const groups=[['En venta',p=>p.op==='Venta'&&p.type!=='Terreno'],['En alquiler',p=>p.op==='Alquiler'],['Terrenos',p=>p.type==='Terreno']]
 $('#printView').innerHTML=`<div class="section-head"><h2>Edición impresa</h2><div class="print-buttons"><button class="secondary" id="print">${icon('print')} Imprimir o guardar PDF</button><button data-post class="primary">Anunciar aquí</button></div></div><div class="sheet"><div class="paper-top"><span>Clasificados inmobiliarios</span><span>Trujillo · Edición de muestra</span></div><h2>Casas <b>&amp;</b> Propiedades</h2><div class="paper-grid">${groups.map(([title,rule])=>{
 const group=listings.filter(rule)
 return `<div><h3>${title}</h3>${photo(group[0])}${group.map(p=>`<article><h4>${p.type} · ${p.zone}</h4><p>${fmt(p.area)} m². ${p.desc}</p><strong>${price(p)}${p.op==='Alquiler'?' al mes':''}</strong> · ${p.code}</article>`).join('')}</div>`
 }).join('')}</div><p class="paper-foot">Publica tu aviso · WhatsApp 949 392 200</p><p class="demo">Avisos, imágenes y precios referenciales. Esta edición es una muestra.</p></div>`
}
newspaper();restore()

