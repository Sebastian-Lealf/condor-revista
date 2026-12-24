'use strict'
// Enlaces de la página anterior, que era una sola con secciones (#flota, #arsenal...)
const viejos={cambios:'avances',novedades:'avances',flota:'vehiculos',vehiculos:'vehiculos',laminas:'vehiculos',arsenal:'arsenal',armas:'armas',jugabilidad:'jugabilidad',acciones:'jugabilidad',ariari:'region',equipo:'soldado',rostros:'soldado'}
const destino=viejos[location.hash.slice(1).split('/')[0]]
if(document.body.id==='index'&&destino)location.replace(destino+'.html')

// Arsenal: el enlace de cada categoría deja solo esa. Sin JavaScript baja hasta ella.
const grupos=[...document.querySelectorAll('.grupo')]
if(grupos.length){
 const filtra=()=>{const k=location.hash.slice(1),una=grupos.some(g=>g.id===k)
  grupos.forEach(g=>g.hidden=una&&g.id!==k)
  document.querySelectorAll('.filtros a').forEach(a=>{if(a.hash==='#'+(una?k:'todo')){a.setAttribute('aria-current','true');a.parentNode.scrollLeft=a.offsetLeft-20}else a.removeAttribute('aria-current')})}
 addEventListener('hashchange',()=>{filtra();document.querySelector('.filtros').scrollIntoView()});filtra()
}

const videos=[...document.querySelectorAll('video,audio')]
videos.forEach(v=>v.addEventListener('play',()=>videos.forEach(o=>o!==v&&o.pause())))

// Imagen a tamaño completo. Sin JavaScript el enlace abre la imagen.
const fotos=[...document.querySelectorAll('.galeria a')]
if(fotos.length&&window.HTMLDialogElement){
 const d=document.createElement('dialog')
 d.setAttribute('aria-label','Imagen ampliada')
 d.innerHTML='<div><p></p><button aria-label="Anterior">‹</button><button aria-label="Siguiente">›</button><button aria-label="Cerrar">✕</button></div><img alt="">'
 document.body.append(d)
 const [antes,sigue,cierra]=d.querySelectorAll('button'),img=d.querySelector('img');let i=0
 const ver=n=>{i=(n+fotos.length)%fotos.length;const f=fotos[i];img.src=f.href;img.alt=f.firstElementChild.alt;d.querySelector('p').textContent=f.closest('figure').querySelector('b')?.textContent??'';if(!d.open)d.showModal()}
 fotos.forEach((f,n)=>f.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();ver(n)}))
 antes.onclick=()=>ver(i-1);sigue.onclick=()=>ver(i+1);cierra.onclick=()=>d.close()
 d.addEventListener('click',e=>{if(e.target===d)d.close()})
 d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')ver(i-1);if(e.key==='ArrowRight')ver(i+1)})
}

// Muestra de sonido: siete armas en una sola pista, una cada 2,08 s
const pista=document.getElementById('pista')
if(pista){
 const bs=[...document.querySelectorAll('.sonidos button')]
 bs.forEach((b,n)=>b.onclick=()=>{pista.currentTime=2.08*n+.004;pista.play().catch(()=>{})})
 pista.ontimeupdate=()=>{const n=pista.paused&&!pista.currentTime?-1:Math.min(6,Math.floor(pista.currentTime/2.08));bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===n))}
}
