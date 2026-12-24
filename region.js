'use strict'
// Buses del Ariari: el viaje que llega más temprano con el horario del juego
const lineas=JSON.parse(document.getElementById('lineas').textContent),red=new Map()
for(const l of lineas)for(const [de,a,inicio] of [[l.origen,l.destino,l.inicio],[l.destino,l.origen,l.inicio+Math.floor(2*l.intervalo/5)]]){
 if(!red.has(de))red.set(de,[])
 red.get(de).push({...l,de,a,inicio,precio:Math.max(2000,Math.round(l.metros/2000)*500)})
}
function sale(l,m){
 const dia=Math.floor(m/1440)*1440,p=l.inicio+Math.max(0,Math.ceil((m-dia-l.inicio)/l.intervalo))*l.intervalo
 const s=dia+(p<=l.ultimo?p:1440+l.inicio)
 return {...l,sale:s,llega:s+l.minutos+3}
}
function viaje(A,B,m){
 const abiertos=new Set([A]),mejor=new Map([[A,{llega:m,precio:0,metros:0,tramos:[]}]])
 while(abiertos.size){
  const x=[...abiertos].sort((i,j)=>mejor.get(i).llega-mejor.get(j).llega)[0],v=mejor.get(x)
  abiertos.delete(x)
  for(const l of red.get(x)){
   const t=sale(l,v.llega+(x===A?0:6)),o=mejor.get(l.a),precio=v.precio+t.precio
   if(o&&(o.llega<t.llega||o.llega===t.llega&&o.precio<=precio))continue
   mejor.set(l.a,{llega:t.llega,precio,metros:v.metros+l.metros,tramos:[...v.tramos,t]});abiertos.add(l.a)
  }
 }
 return mejor.get(B)
}
const $=id=>document.getElementById(id),plata=n=>'$'+n.toLocaleString('es-CO')
const hora=t=>[Math.floor(t/60)%24,t%60].map(n=>String(n).padStart(2,'0')).join(':')+(t>=1440?' (día siguiente)':'')
let A=$('desde').value,B=$('hasta').value
function pinta(){
 const [h,m]=($('hora').value||'09:00').split(':').map(Number),v=viaje(A,B,h*60+m),n=v.tramos.length
 $('itinerario').innerHTML='<h3>Sale '+hora(v.tramos[0].sale)+', llega '+hora(v.llega)+'</h3><p>'+(n===1?'Bus directo':n===2?'Un transbordo':n-1+' transbordos')+', '+(v.metros/1000).toLocaleString('es-CO',{maximumFractionDigits:0})+' km, '+plata(v.precio)+'.</p><ol>'+v.tramos.map(t=>'<li><b>'+hora(t.sale).slice(0,5)+'</b><span>'+t.de+' → '+t.a+'<small>Llega '+hora(t.llega)+'. Hay bus cada '+t.intervalo+' min.</small></span><span>'+plata(t.precio)+'</span></li>').join('')+'</ol>'
 const usa=new Set(v.tramos.flatMap(t=>[t.de+'|'+t.a,t.a+'|'+t.de,t.de,t.a]))
 document.querySelectorAll('.mapa [data-k]').forEach(e=>e.classList.toggle('va',usa.has(e.dataset.k)))
}
$('desde').onchange=e=>{if(e.target.value===B){B=A;$('hasta').value=B}A=e.target.value;pinta()}
$('hasta').onchange=e=>{if(e.target.value===A){A=B;$('desde').value=A}B=e.target.value;pinta()}
$('hora').onchange=pinta
$('viaje').hidden=false
pinta()
