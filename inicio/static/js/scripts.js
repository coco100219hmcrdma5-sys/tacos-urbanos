const NUMERO = "525611283343";
function getSaludo(){
  let h = new Date().getHours();
  if(h < 12) return "Buenos días";
  if(h < 19) return "Buenas tardes";
  return "Buenas noches";
}
function pedirTaco(nombreTaco){
  let msg = `${getSaludo()} taquero, quiero pedir: ${nombreTaco} de TACOS URBANOS. ¿Me confirmas precio y tiempo?`;
  window.open(`https://wa.me/${NUMERO}?text=${encodeURIComponent(msg)}`, '_blank');
}
function pedirGeneral(){
  let msg = `${getSaludo()} quiero hacer un pedido de tacos de guisado. ¿Me compartes el menú?`;
  window.open(`https://wa.me/${NUMERO}?text=${encodeURIComponent(msg)}`, '_blank');
}
function cotizarTaquiza(){
  let msg = `${getSaludo()} quiero cotizar una taquiza para mi evento. Somos aprox 30-50 personas. ¿Qué paquetes manejas?`;
  window.open(`https://wa.me/${NUMERO}?text=${encodeURIComponent(msg)}`, '_blank');
}
function enviarWhatsApp(){
  let nombre = document.getElementById('nombre')?.value || "Cliente";
  let tipo = document.getElementById('tipo')?.value || "Pedido";
  let detalle = document.getElementById('mensaje')?.value || "";
  if(!detalle){ alert("Escribe tu pedido"); return; }
  let msg = `${getSaludo()} soy ${nombre}. Necesito: ${tipo}. Detalle: ${detalle} (Enviado desde la web TACOS URBANOS)`;
  window.open(`https://wa.me/${NUMERO}?text=${encodeURIComponent(msg)}`, '_blank');
}
document.addEventListener('DOMContentLoaded', ()=>{
  const filtros = document.querySelectorAll('.filtro');
  const cards = document.querySelectorAll('#grid-tacos > div');
  if(!filtros.length) return;
  filtros.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      filtros.forEach(b=>{b.classList.remove('bg-orange-400','text-white'); b.classList.add('glass-card')});
      btn.classList.add('bg-orange-400','text-white');
      btn.classList.remove('glass-card');
      let f = btn.dataset.f;
      cards.forEach(card=>{
        card.style.display = (f === 'todos' || card.dataset.cat === f) ? 'block' : 'none';
      });
    });
  });
});