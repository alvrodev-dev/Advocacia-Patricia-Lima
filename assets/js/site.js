import {dados as d,DEMO_MODE} from '../../config.js'
const $=s=>document.querySelector(s), each=(s,f)=>document.querySelectorAll(s).forEach(f)
const local=d.endereco+', '+d.cidade
each('[data-k]',el=>el.textContent=d[el.dataset.k])
each('address',el=>el.innerText=d.endereco+'\n'+d.cidade)
each('nav',n=>n.innerHTML=Object.entries(d.menu).map(([k,t])=>`<a href="#${k}">${t}</a>`).join(''))
$('#demo').hidden=!DEMO_MODE
if(d.foto)$('#profile').innerHTML=`<img loading="lazy" src="${d.foto}" alt="${d.profissional}">`
$('#profile').append([d.oab,d.formacao,d.especializacoes,d.biografia].filter(Boolean).join(' · '))
const num=i=>String(i+1).padStart(2,'0')
for(const [id,rows] of [['areas',d.areas],['faq',d.duvidas]]){
 $('#'+id).innerHTML=rows.map(([t,p],i)=>`<details name="${id}"><summary>${id==='areas'?'<b>'+num(i)+'</b>':''}<span>${t}</span><i data-icon="plus"></i></summary><p>${p.replace('{local}',local)}</p></details>`).join('')
}
$('ol').innerHTML=d.etapas.map(([t,p],i)=>`<li><b>${num(i)}</b><h3>${t}</h3><p>${p}</p></li>`).join('')
$('#articles').innerHTML=d.artigos.map(([k,t,p],i)=>`<article><img loading="lazy" src="assets/images/leitura${i}.webp" alt=""><div><small>${k}</small><h3>${t}</h3><p>${p}</p></div></article>`).join('')
import icons from './icons.js'
function icon(el,key){el.innerHTML=icons[key];el.setAttribute('aria-hidden','true')}
each('i',el=>icon(el,el.dataset.icon))
const menu=$('#menu')
function toggle(open){$('#links').classList.toggle('open',open);menu.setAttribute('aria-expanded',open);icon(menu.firstChild,open?'x':'menu')}
menu.onclick=()=>toggle(!$('#links').classList.contains('open'))
$('header').onclick=e=>{if(e.target.closest('a'))toggle(false)}
document.onkeydown=e=>{if(e.key==='Escape'&&$('#links').classList.contains('open')){toggle(false);menu.focus()}}
$('#map').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(local)
$('#whats').onclick=()=>DEMO_MODE?$('dialog').showModal():window.open(d.whatsapp,'_blank','noopener,noreferrer')
$('dialog button').onclick=()=>$('dialog').close()
$('form').onsubmit=e=>{e.preventDefault();e.target.reset();$('output').textContent='Simulação concluída. Nenhum dado enviado.'}
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('show');observer.unobserve(target)}}))
each('section.pad',el=>observer.observe(el))
