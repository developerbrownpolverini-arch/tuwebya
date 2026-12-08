/*
 * enpantalla © 2026 tuwebya (https://tuwebya.ar). Todos los derechos reservados.
 * Uso gratuito condicionado a mantener sin cambios la publicidad de tuwebya (logo en el pie
 * y último slide). Quitarla sin licencia paga infringe la Ley 11.723. Ver LICENSE.txt.
 *
 * enpantalla: datos (paletas, fuentes, rubros) + epPlayer, el reproductor.
 * epPlayer es ES5 y no usa nada de afuera: se serializa con toString() dentro del
 * HTML que se exporta, así lo que se ve en el editor es lo mismo que corre en la tele.
 */
(function (w) {
  'use strict';

  // Roles de color: fondo (superficie) / texto (tinta sobre el fondo) / primario (color de marca:
  // barra y bloques, siempre con letra blanca) / acento (etiquetas y precios sobre el primario)
  // / realce (color de precios y títulos de lista sobre el fondo). test.js valida los contrastes.
  var PALETAS = [
    { id: 'oceano', nombre: 'Océano', fondo: '#f3f8fb', texto: '#0b2540', primario: '#0b5c8f', acento: '#f5b942', realce: '#0b5c8f' },
    { id: 'salvia', nombre: 'Salvia', fondo: '#f3f7f2', texto: '#1c2b22', primario: '#2f6b4f', acento: '#f2c14e', realce: '#2f6b4f' },
    { id: 'marino', nombre: 'Marino y arena', fondo: '#f7f1e6', texto: '#1d2b36', primario: '#1f3a4d', acento: '#d4a95f', realce: '#1f3a4d' },
    { id: 'vino', nombre: 'Vino', fondo: '#f9f2ec', texto: '#2b1a1a', primario: '#6e1f2f', acento: '#e0b04a', realce: '#6e1f2f' },
    { id: 'brasa', nombre: 'Brasa', fondo: '#1b1411', texto: '#f6ece0', primario: '#b83a1e', acento: '#f2b134', realce: '#f2b134' },
    { id: 'tomate', nombre: 'Tomate', fondo: '#fff6ee', texto: '#2b1d16', primario: '#c2371b', acento: '#ffc83d', realce: '#c2371b' },
    { id: 'frambuesa', nombre: 'Frambuesa', fondo: '#fff1f5', texto: '#3a0d1f', primario: '#b0124f', acento: '#ffd447', realce: '#b0124f' },
    { id: 'noche', nombre: 'Noche', fondo: '#0f172a', texto: '#f1f5f9', primario: '#3730a3', acento: '#5eead4', realce: '#5eead4' },
    { id: 'shop', nombre: 'Shop', fondo: '#f5f4fb', texto: '#1d1530', primario: '#a3198f', acento: '#f5b800', realce: '#a3198f' },
    { id: 'grafito', nombre: 'Grafito', fondo: '#f2f2f0', texto: '#161616', primario: '#222222', acento: '#ff7a3d', realce: '#b8420f' }
  ];

  // archivo: el .woff2 de fonts/ que viaja dentro del paquete descargado
  var FUENTES = [
    { id: 'moderna', nombre: 'Moderna', titulo: 'Poppins', peso: 800, mayus: false, archivo: 'poppins-800.woff2' },
    { id: 'impacto', nombre: 'Impacto', titulo: 'Bebas Neue', peso: 400, mayus: true, archivo: 'bebasneue-400.woff2' },
    { id: 'elegante', nombre: 'Elegante', titulo: 'Playfair Display', peso: 800, mayus: false, archivo: 'playfair-800.woff2' },
    { id: 'clasica', nombre: 'Clásica', titulo: 'Oswald', peso: 700, mayus: true, archivo: 'oswald-700.woff2' }
  ];

  var LAYOUTS = [
    { id: 'oferta', nombre: 'Foto + texto' },
    { id: 'full', nombre: 'Foto completa' },
    { id: 'precio', nombre: 'Precio gigante' },
    { id: 'lista', nombre: 'Lista de precios u horarios' },
    { id: 'globos', nombre: 'Globos (foto, globo de color y precio)' },
    { id: 'video', nombre: 'Video' }
  ];

  // Rubros: cada uno arranca con su propio estilo y avisos típicos de ese negocio.
  var RUBROS = [
    { id: 'clinica', nombre: 'Clínica / Consultorio', icono: '🩺', paleta: 'oceano', fuente: 'moderna', slides: [
      { layout: 'oferta', etiqueta: 'Turnos', titulo: 'Pedí tu turno online', texto: 'Escribinos por WhatsApp y evitá las esperas.\nLunes a viernes de 8 a 20 hs.', precio: '' },
      { layout: 'lista', titulo: 'Especialidades', texto: 'Clínica médica|Lun · Mié · Vie\nPediatría|Mar · Jue\nCardiología|Lun · Jue\nDermatología|Miércoles', precio: '', etiqueta: '' },
      { layout: 'precio', etiqueta: 'Consulta particular', titulo: 'Atención sin vueltas', texto: 'Con obra social, consultá la cobertura en recepción.', precio: '$30.000' },
      { layout: 'full', etiqueta: 'Prevención', titulo: 'Vacunación al día', texto: 'Calendario completo para chicos y adultos.', precio: '' },
      { layout: 'oferta', etiqueta: 'Laboratorio', titulo: 'Análisis sin turno', texto: 'De lunes a sábados de 7 a 10 hs.\nTraé tu orden médica y tu DNI.', precio: '' }
    ] },
    { id: 'hotel', nombre: 'Hotel / Hostel', icono: '🏨', paleta: 'marino', fuente: 'elegante', slides: [
      { layout: 'full', etiqueta: '', titulo: 'Bienvenidos', texto: 'Estamos felices de recibirte.\nRecepción 24 horas.', precio: '' },
      { layout: 'lista', titulo: 'Horarios', texto: 'Desayuno|7:00 a 10:30\nCheck-in|desde las 14:00\nCheck-out|hasta las 10:00\nPileta|9:00 a 20:00', precio: '', etiqueta: '' },
      { layout: 'oferta', etiqueta: 'Excursión', titulo: 'City tour', texto: 'Salida diaria a las 10 hs desde el lobby.\nReservá en recepción.', precio: '$30.000' },
      { layout: 'precio', etiqueta: 'Late check-out', titulo: 'Quedate un rato más', texto: 'Salida hasta las 16 hs. Consultá disponibilidad.', precio: '$15.000' },
      { layout: 'lista', titulo: 'Servicios', texto: 'Spa|Reservá en recepción\nLavandería|$4.000 por kilo\nTraslados|Consultá', precio: '', etiqueta: '' }
    ] },
    { id: 'gastronomia', nombre: 'Bar / Restaurante', icono: '🍔', paleta: 'brasa', fuente: 'impacto', slides: [
      { layout: 'full', etiqueta: 'Plato del día', titulo: 'Hamburguesa de la casa', texto: 'Doble carne, cheddar, panceta y papas.', precio: '$12.500' },
      { layout: 'precio', etiqueta: 'Lunes a jueves', titulo: 'Happy hour', texto: 'En todos los tragos de 19 a 21 hs.', precio: '2x1' },
      { layout: 'oferta', etiqueta: 'Mediodía', titulo: 'Menú ejecutivo', texto: 'Entrada + plato + bebida.\nDe lunes a viernes.', precio: '$14.900' },
      { layout: 'lista', titulo: 'Postres', texto: 'Flan casero|$5.000\nBrownie con helado|$6.500\nCheesecake|$6.800', precio: '', etiqueta: '' },
      { layout: 'full', etiqueta: '', titulo: 'Seguinos', texto: '@turestaurante\nReservas por WhatsApp', precio: '' }
    ] },
    { id: 'estacion', nombre: 'Estación de servicio / Shop', icono: '⛽', paleta: 'shop', fuente: 'moderna', orientacion: 'v', slides: [
      { layout: 'globos', etiqueta: '', titulo: 'Miga', texto: '+ Gaseosa 500 ml', precio: '$10.600' },
      { layout: 'globos', etiqueta: '', titulo: 'Árabe jamón y queso', texto: '+ Gaseosa 500 ml', precio: '$9.300' },
      { layout: 'globos', etiqueta: '', titulo: 'Baguette milanesa completa', texto: '+ Gaseosa 500 ml', precio: '$13.800' },
      { layout: 'globos', etiqueta: 'Desayuno', titulo: 'Café + medialunas', texto: 'Todas las mañanas', precio: '$4.500' },
      { layout: 'globos', etiqueta: 'Nuevo', titulo: 'Pollo con puré', texto: 'Para llevar', precio: '$13.900' },
      { layout: 'globos', etiqueta: '', titulo: 'Hamburguesa, papas y gaseosa', texto: 'Línea Coca-Cola', precio: '$16.100' }
    ] },
    { id: 'verduleria', nombre: 'Verdulería / Almacén', icono: '🥬', paleta: 'salvia', fuente: 'moderna', slides: [
      { layout: 'oferta', etiqueta: '¿Qué cocinamos hoy?', titulo: 'Zapallitos al horno', texto: 'Zapallitos + huevos + queso + cebolla.\nCortalos al medio, rellenalos y al horno.', precio: '$5.800' },
      { layout: 'precio', etiqueta: 'Hace calor', titulo: 'Hoy no prendas el horno', texto: 'Ensalada fresca de verano: tomate, pepino y albahaca.', precio: '$3.900' },
      { layout: 'lista', titulo: 'Precios de hoy', texto: 'Tomate|$2.500 kg\nZapallito|$1.800 kg\nPapa|$1.500 kg\nBanana|$2.000 kg\nFrutilla|$4.000 kg', precio: '', etiqueta: '' },
      { layout: 'oferta', etiqueta: 'Desafío del día', titulo: '¿Cuántos colores comiste hoy?', texto: 'Probá una verdura que nunca compraste.\nPreguntanos cómo prepararla.', precio: '' },
      { layout: 'full', etiqueta: 'Tomates maduros', titulo: 'Día de salsa casera', texto: 'Llevate para salsa y freezá para toda la semana.', precio: '' }
    ] },
    { id: 'comercio', nombre: 'Comercio / Local', icono: '🛍️', paleta: 'frambuesa', fuente: 'clasica', slides: [
      { layout: 'precio', etiqueta: 'Solo esta semana', titulo: 'Liquidación de temporada', texto: 'Hasta agotar stock.', precio: '40% OFF' },
      { layout: 'oferta', etiqueta: 'Nuevo', titulo: 'Ya llegó la nueva colección', texto: 'Pasá a verla en el local.\nTalles del S al XXL.', precio: '' },
      { layout: 'precio', etiqueta: 'Medios de pago', titulo: 'Cuotas sin interés', texto: 'Con tarjetas seleccionadas.\nEfectivo: 10% de descuento.', precio: '6x' },
      { layout: 'lista', titulo: 'Combos', texto: 'Combo básico|$19.900\nCombo plus|$29.900\nCombo familiar|$39.900', precio: '', etiqueta: '' },
      { layout: 'full', etiqueta: '', titulo: 'Seguinos en Instagram', texto: '@tunegocio\nLunes a sábados de 9 a 20 hs.', precio: '' }
    ] }
  ];

  function porId(lista, id) {
    for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i];
    return lista[0];
  }

  // Marcador "tu foto" para vistas previas (nunca para la pantalla final).
  var FOTO = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360"><g fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"><path d="M180 90h60l20-30h80l20 30h60a20 20 0 0 1 20 20v140a20 20 0 0 1-20 20H180a20 20 0 0 1-20-20V110a20 20 0 0 1 20-20z"/><circle cx="300" cy="180" r="48"/></g><text x="300" y="335" text-anchor="middle" font-family="Poppins,Arial,sans-serif" font-weight="800" font-size="84" fill="#fff">tu foto</text></svg>');

  function epPlayer(cfg, root, opts) {
    opts = opts || {};
    var V = cfg.orientacion === 'v', W = V ? 1080 : 1920, H = V ? 1920 : 1080;
    var P = cfg.p, F = cfg.f;
    function esc(t) {
      return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }
    function url(u) { return /^(data:image\/|https?:\/\/|blob:|media\/)/.test(u || '') ? u : ''; }
    function bg(u) { return u ? 'background-image:url(' + JSON.stringify(url(u)).replace(/"/g, "'") + ')' : ''; }

    var css = '.ep-st{position:absolute;left:0;top:0;width:' + W + 'px;height:' + H + 'px;transform-origin:0 0;overflow:hidden;' +
      'background:' + P.fondo + ';color:' + P.texto + ';font-family:Poppins,Arial,sans-serif}' +
      '.ep-st *{box-sizing:border-box;margin:0}' +
      '.ep-sl{position:absolute;left:0;top:0;right:0;bottom:0;opacity:0;transition:opacity .8s;display:flex;flex-direction:' + (V ? 'column' : 'row') + '}' +
      '.ep-sl.on{opacity:1}' +
      '.ep-ft{font-family:"' + F.titulo + '",Poppins,sans-serif;font-weight:' + F.peso + ';' + (F.mayus ? 'text-transform:uppercase;' : '') + 'line-height:1.05}' +
      '.ep-ph{background:' + (opts.demo ? 'url("' + FOTO + '") center no-repeat,' : '') + 'linear-gradient(135deg,' + P.primario + ',' + P.acento + ')}' +
      (opts.demo ? '.ep-ph.ep-im{background-size:' + (V ? '60%' : '34%') + ',cover}' : '') +
      '.ep-im{flex:1;background-size:cover;background-position:center}' +
      '.ep-tx{flex:1;display:flex;flex-direction:column;justify-content:center;gap:28px;padding:' + (V ? '70px' : '90px') + '}' +
      '.ep-tx h1{font-size:' + (V ? 96 : 104) + 'px}' +
      '.ep-tx p{font-size:' + (V ? 44 : 40) + 'px;line-height:1.35;white-space:pre-line}' +
      '.ep-pr{font-size:' + (V ? 150 : 170) + 'px;color:' + P.realce + '}' +
      '.ep-tag{align-self:flex-start;background:' + P.acento + ';color:#1a1a1a;padding:10px 28px;border-radius:99px;font-size:34px;font-weight:800}' +
      '.ep-ov{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;flex-direction:column;justify-content:flex-end;gap:24px;padding:90px 90px 150px;color:#fff;' +
      'background:linear-gradient(0deg,rgba(0,0,0,.78),rgba(0,0,0,.05) 70%)}' +
      '.ep-ov h1{font-size:' + (V ? 110 : 120) + 'px}.ep-ov p{font-size:44px;white-space:pre-line}.ep-ov .ep-pr{color:' + P.acento + '}' +
      '.ep-cen{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:30px;padding:90px;' +
      'background:' + P.primario + 'e6;color:#fff}' +
      '.ep-cen .ep-tag{align-self:center}' +
      '.ep-cen h1{font-size:' + (V ? 90 : 100) + 'px}.ep-cen p{font-size:44px}.ep-cen .ep-pr{font-size:' + (V ? 190 : 300) + 'px;color:' + P.acento + '}' +
      '.ep-li{flex:1;padding:90px 110px 160px;display:flex;flex-direction:column;justify-content:center;gap:34px;background:' + P.fondo + '}' +
      '.ep-li h1{font-size:96px;color:' + P.realce + '}' +
      '.ep-row{display:flex;justify-content:space-between;gap:40px;font-size:54px;border-bottom:3px dotted ' + P.realce + '66;padding-bottom:14px}' +
      '.ep-row b{color:' + P.realce + ';white-space:nowrap}' +
      '.ep-cbi{position:absolute;left:0;top:0;right:0;bottom:0;background-size:cover;background-position:center}' +
      '.ep-bl{position:absolute;left:' + (V ? '9%' : '7%') + ';top:' + (V ? '6%' : '8%') + ';width:' + (V ? '74%' : '42%') + ';padding:' + (V ? '110px 120px 120px 110px' : '70px 90px 80px 90px') + ';border-radius:58% 42% 52% 48% / 52% 46% 54% 48%;display:flex;flex-direction:column;gap:14px}' +
      '.ep-bl h1{font-size:' + (V ? 92 : 72) + 'px}.ep-bl p{font-size:' + (V ? 48 : 38) + 'px;font-weight:800}.ep-bl small{font-size:30px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}' +
      '.ep-pc{position:absolute;left:50%;bottom:104px;width:' + (V ? 640 : 560) + 'px;height:' + (V ? 300 : 250) + 'px;margin-left:-' + (V ? 320 : 280) + 'px;background:#fff;border-radius:50% 50% 0 0 / 100% 100% 0 0;display:flex;align-items:center;justify-content:center;padding-top:' + (V ? 80 : 60) + 'px}' +
      '.ep-pc .ep-pr{font-size:' + (V ? 120 : 100) + 'px}' +
      '.ep-cbs{position:absolute;left:0;right:0;bottom:90px;height:14px;background:linear-gradient(90deg,' + P.primario + ' 25%,' + P.acento + ' 25% 50%,' + P.realce + ' 50% 75%,' + P.texto + ' 75%)}' +
      '.ep-cbi{transform:scale(1.12)}.ep-bl{transform:translateX(-130%)}.ep-pc{transform:translateY(110%)}.ep-cbs{transform:scaleX(0);transform-origin:0 0}' +
      '.ep-sl.on .ep-cbi{transform:none;transition:transform 7s ease-out}' +
      '.ep-sl.on .ep-bl{transform:none;transition:transform .7s cubic-bezier(.2,.9,.3,1.15) .2s}' +
      '.ep-sl.on .ep-pc{transform:none;transition:transform .7s cubic-bezier(.2,.9,.3,1.15) .5s}' +
      '.ep-sl.on .ep-cbs{transform:none;transition:transform .9s ease-out .3s}' +
      '.ep-qr{position:absolute;right:' + (V ? 60 : 70) + 'px;bottom:' + (V ? 150 : 130) + 'px;background:#fff;border-radius:26px;padding:18px 18px 12px;text-align:center;color:#1a1a1a;font-size:26px;font-weight:800;z-index:1}' +
      '.ep-qr img{display:block;width:' + (V ? 240 : 190) + 'px;height:' + (V ? 240 : 190) + 'px;image-rendering:pixelated}' +
      '.ep-sl[data-q] .ep-tx p{padding-right:' + (V ? 0 : 230) + 'px}' +
      '.ep-bar{position:absolute;left:0;right:0;bottom:0;height:90px;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 60px;' +
      'background:' + P.primario + ';color:#fff;font-size:34px;z-index:2}' +
      '.ep-bar img{height:56px;margin-right:20px;border-radius:8px}.ep-bar span{display:flex;align-items:center;white-space:nowrap}' +
      '.ep-br{gap:22px;min-width:0}.ep-br>span:first-child{overflow:hidden;text-overflow:ellipsis;display:block;min-width:0}.ep-bt{font-size:24px;opacity:.9}' +
      '.ep-tw{background:#fff;border-radius:99px;padding:0 26px;height:60px;font-size:40px;line-height:1;color:#1f2937}' +
      '.ep-tw i{font-style:normal;font-weight:500;color:#4b5563}.ep-tw b{color:#2563eb;font-weight:800}.ep-tw em{font-weight:900}';

    var uid = 'ep' + Math.random().toString(36).slice(2, 8);
    // Cada instancia scopea su CSS: en la landing conviven varias con paletas distintas.
    css = css.replace(/(^|\})([^{}]+)\{/g, function (m, a, sel) {
      return a + sel.split(',').map(function (x) { return '#' + uid + ' ' + x; }).join(',') + '{';
    });
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    // Publicidad fija al final (el slide de cartelería de carteleria.ha.com.ar/tv000000). Las imágenes viven en enpantalla/media/ y viajan en el zip.
    var ADS = [
      { layout: 'oferta', etiqueta: 'Cartelería digital', titulo: 'Como esta pantalla, la tuya', texto: 'Armala en minutos y mostrala en la tele de tu local.\ntuwebya.ar/enpantalla', img: 'media/ad-2.png', qr: 'media/ad-qr-2.png', segundos: 9 }
    ];


    function slide(s, n) {
      var ft = 'ep-ft', img = bg(s.img), tag = s.etiqueta ? '<div class="ep-tag">' + esc(s.etiqueta) + '</div>' : '';
      var pr = s.precio ? '<div class="ep-pr ep-ft">' + esc(s.precio) + '</div>' : '';
      var h = '<h1 class="' + ft + '">' + esc(s.titulo) + '</h1>', t = s.texto ? '<p>' + esc(s.texto) + '</p>' : '';
      var ph = img ? '' : ' ep-ph';
      if (s.layout === 'globos' || s.layout === 'combo') { // 'combo': nombre viejo, por si hay pantallas guardadas
        var par = n % 2 === 0, bc = par ? P.primario : P.acento, tc = par ? '#fff' : '#1a1a1a';
        return '<div class="ep-cbi' + ph + '" style="' + img + '"></div><div class="ep-bl" style="background:' + bc + ';color:' + tc + '">' +
          (s.etiqueta ? '<small>' + esc(s.etiqueta) + '</small>' : '') + h + t + '</div>' +
          (s.precio ? '<div class="ep-pc"><div class="ep-pr ep-ft">' + esc(s.precio) + '</div></div>' : '') + '<div class="ep-cbs"></div>';
      }
      if (s.layout === 'full') return '<div class="ep-im' + ph + '" style="' + img + '"></div><div class="ep-ov">' + tag + h + t + pr + '</div>';
      if (s.layout === 'precio') return '<div class="ep-im' + ph + '" style="' + img + '"></div><div class="ep-cen">' + tag + h + pr + t + '</div>';
      if (s.layout === 'video') {
        var v = /^(https?:\/\/|blob:|media\/)/.test(s.video || '') ? '<video src="' + esc(s.video) + '" muted loop playsinline style="position:absolute;left:0;top:0;right:0;bottom:0;width:100%;height:100%;object-fit:cover"></video>' : '';
        return v + '<div class="ep-ov">' + h + t + '</div>';
      }
      if (s.layout === 'lista') {
        var rows = String(s.texto || '').split('\n').filter(Boolean).map(function (l) {
          var i = l.lastIndexOf('|');
          return '<div class="ep-row"><span>' + esc(i < 0 ? l : l.slice(0, i)) + '</span>' + (i < 0 ? '' : '<b class="ep-ft">' + esc(l.slice(i + 1)) + '</b>') + '</div>';
        }).join('');
        return '<div class="ep-li">' + h + rows + '</div>';
      }
      return '<div class="ep-im' + ph + '" style="' + img + '"></div><div class="ep-tx">' + tag + h + t + pr + '</div>';
    }

    var stage = document.createElement('div');
    stage.className = 'ep-st';
    var logo = url(cfg.logo) ? '<img src="' + url(cfg.logo) + '" alt="">' : '';
    // Publicidad de tuwebya: logo en el pie y último slide. config.js (en el zip) la apaga en las versiones pagas.
    var X = window.EP_CONFIG || {};
    var tw = cfg.ocultarLogo || X.ocultarLogo ? '' : '<span class="ep-bt">' + (V ? '' : 'Webs y cartelería digital') + '</span><span class="ep-tw"><i>tu</i><b>web</b><em>ya</em></span>';
    var lista = cfg.slides.slice();
    if (!(cfg.ocultarSlideFinal || X.ocultarSlideFinal)) lista = lista.concat(ADS);
    var bar = '<div class="ep-bar"><span>' + logo + esc(cfg.nombre) + '</span><span class="ep-br"><span>' + esc(cfg.pie) + '</span>' + tw + '</span></div>';
    stage.innerHTML = lista.map(function (s, n) { return '<div class="ep-sl"' + (url(s.qr) ? ' data-q="1"' : '') + '>' + slide(s, n) + (url(s.qr) ? '<div class="ep-qr"><img src="' + url(s.qr) + '" alt="">Escaneá</div>' : '') + '</div>'; }).join('') + bar;
    var wrap = document.createElement('div');
    wrap.id = uid;
    wrap.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden';
    wrap.appendChild(stage);
    root.innerHTML = '';
    root.appendChild(wrap);

    function fit() {
      var k = Math.min(root.clientWidth / W, root.clientHeight / H) || 1;
      stage.style.transform = 'scale(' + k + ')';
      stage.style.left = (root.clientWidth - W * k) / 2 + 'px';
      stage.style.top = (root.clientHeight - H * k) / 2 + 'px';
    }
    fit();
    window.addEventListener('resize', fit);

    var els = stage.querySelectorAll('.ep-sl'), cur = -1, timer = 0;
    function go(i) {
      if (!els.length) return;
      cur = (i + els.length) % els.length;
      for (var n = 0; n < els.length; n++) {
        els[n].className = 'ep-sl' + (n === cur ? ' on' : '');
        var vd = els[n].querySelector('video');
        if (vd) { if (n === cur) { vd.currentTime = 0; var pl = vd.play(); if (pl && pl.catch) pl.catch(function () {}); } else vd.pause(); }
      }
      if (!opts.fija && els.length > 1) {
        clearTimeout(timer);
        timer = setTimeout(function () { go(cur + 1); }, (lista[cur].segundos || 8) * 1000);
      }
    }
    go(opts.indice || 0);
    return { ir: go, fit: fit, parar: function () { clearTimeout(timer); window.removeEventListener('resize', fit); st.remove(); } };
  }

  // HTML autocontenido: las tipografías van inline (base64) y las fotos/videos por ruta relativa.
  function exportarHTML(cfg, fontCss) {
    var json = JSON.stringify(cfg).replace(/</g, '\\u003c');
    return '<!doctype html>\n<!-- enpantalla © tuwebya (tuwebya.ar). Uso gratuito sujeto a LICENCIA.txt: quitar o alterar la publicidad de tuwebya sin licencia paga infringe derechos de autor (Ley 11.723). -->\n<html lang="es"><head><meta name="generator" content="enpantalla by tuwebya.ar"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + cfg.nombre.replace(/[<>&"]/g, '') + ' · Pantalla</title><style>' + (fontCss || '') +
      'html,body{margin:0;height:100%;background:#000;overflow:hidden}#s{position:fixed;left:0;top:0;right:0;bottom:0}</style></head>' +
      '<body><div id="s"></div><script src="config.js"><\/script><script>(' + epPlayer.toString() + ')(' + json + ',document.getElementById("s"));<\/script>' +
      '<script>(function(){var b=document.body,t;function m(){b.style.cursor="";clearTimeout(t);t=setTimeout(function(){b.style.cursor="none"},10000)}document.addEventListener("mousemove",m);m()})()<\/script></body></html>';
  }

  var CRC = (function () {
    var t = [];
    for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
    return t;
  })();
  function crc32(d) {
    var c = 0xffffffff;
    for (var i = 0; i < d.length; i++) c = CRC[(c ^ d[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  // ZIP sin compresión (jpg, mp4 y woff2 ya vienen comprimidos): alcanza con "store".
  function zip(files) {
    var enc = new TextEncoder(), parts = [], central = [], off = 0, cdSize = 0;
    files.forEach(function (f) {
      var n = enc.encode(f.name), d = f.data, crc = crc32(d);
      var h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(12, 0x21, true);
      h.setUint32(14, crc, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, n.length, true);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(14, 0x21, true);
      c.setUint32(16, crc, true); c.setUint32(20, d.length, true); c.setUint32(24, d.length, true); c.setUint16(28, n.length, true); c.setUint32(42, off, true);
      parts.push(h.buffer, n, d); central.push(c.buffer, n);
      off += 30 + n.length + d.length; cdSize += 46 + n.length;
    });
    var e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cdSize, true); e.setUint32(16, off, true);
    return new Blob(parts.concat(central, [e.buffer]), { type: 'application/zip' });
  }

  // Lee un zip (el nuestro o uno re-comprimido por el usuario) por el directorio central. -> { nombre: Uint8Array }
  async function leerZip(buf) {
    var u = new Uint8Array(buf), dv = new DataView(buf), dec = new TextDecoder(), out = {}, e = u.length - 22;
    while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('zip');
    var n = dv.getUint16(e + 10, true), p = dv.getUint32(e + 16, true);
    for (var i = 0; i < n; i++) {
      if (dv.getUint32(p, true) !== 0x02014b50) throw new Error('zip');
      var met = dv.getUint16(p + 10, true), cs = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true),
        xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true),
        nombre = dec.decode(u.subarray(p + 46, p + 46 + nl)), ini = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true),
        d = u.subarray(ini, ini + cs);
      if (nombre.slice(-1) !== '/') {
        if (met === 8) d = new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
        else if (met !== 0) throw new Error('zip');
        out[nombre] = d;
      }
      p += 46 + nl + xl + cl;
    }
    return out;
  }

  function bytesDeDataURL(d) {
    var m = /^data:([^;]+);base64,(.*)$/.exec(d), bin = atob(m[2]), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return { mime: m[1], data: u };
  }
  function b64(u8) {
    var s = '';
    for (var i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192));
    return btoa(s);
  }
  function faceCss(familia, peso, u8) {
    return '@font-face{font-family:"' + familia + '";font-weight:' + peso + ';src:url(data:font/woff2;base64,' + b64(u8) + ') format("woff2")}';
  }

  // Paquete descargable: index.html + media/ (fotos y videos). Se descomprime y se sube a un repo tal cual.
  // leer(ruta) devuelve los bytes de un archivo del sitio (fuentes); en el navegador es fetch.
  async function paquete(cfg, leer) {
    var c = JSON.parse(JSON.stringify(cfg)), files = [], enc = new TextEncoder();
    function ext(mime) { return mime === 'image/png' ? 'png' : 'jpg'; }
    if (c.logo && c.logo.indexOf('data:') === 0) {
      var l = bytesDeDataURL(c.logo); c.logo = 'media/logo.' + ext(l.mime); files.push({ name: c.logo, data: l.data });
    }
    for (var i = 0; i < c.slides.length; i++) {
      var s = c.slides[i];
      if (s.img && s.img.indexOf('data:') === 0) {
        var f = bytesDeDataURL(s.img); s.img = 'media/foto-' + (i + 1) + '.' + ext(f.mime); files.push({ name: s.img, data: f.data });
      }
      if (s.qr && s.qr.indexOf('data:') === 0) { var q = bytesDeDataURL(s.qr); s.qr = 'media/qr-' + (i + 1) + '.png'; files.push({ name: s.qr, data: q.data }); }
      if (s.video && s.video.indexOf('blob:') === 0) {
        var m = /\.(mp4|webm|mov|m4v)$/i.exec(s.videoNombre || '');
        var v = new Uint8Array(await (await fetch(s.video)).arrayBuffer());
        s.video = 'media/video-' + (i + 1) + '.' + (m ? m[1].toLowerCase() : 'mp4'); files.push({ name: s.video, data: v });
      }
    }
    var fuente = porId(FUENTES, c.fuente), css = '';
    css += faceCss('Poppins', 500, await leer('fonts/poppins-500.woff2')) + faceCss('Poppins', 800, await leer('fonts/poppins-800.woff2'));
    if (fuente.titulo !== 'Poppins') css += faceCss(fuente.titulo, fuente.peso, await leer('fonts/' + fuente.archivo));
    // Todos los textos y opciones, para poder volver a editarla subiendo el zip a crear.html (ver leerZip).
    var guardado = Object.assign({ enpantalla: 1 }, c); delete guardado.p; delete guardado.f;
    files.push({ name: 'pantalla.json', data: enc.encode(JSON.stringify(guardado, null, 1)) });
    files.unshift({ name: 'index.html', data: enc.encode(exportarHTML(c, css)) });
    for (var ar of ['media/ad-2.png', 'media/ad-qr-2.png']) files.push({ name: ar, data: await leer(ar) });
    files.push({ name: 'config.js', data: enc.encode('// Solo con licencia paga vigente (ver LICENCIA.txt): true quita la publicidad de tuwebya. Sin licencia, tocar esto infringe derechos de autor.\nwindow.EP_CONFIG = {\n  ocultarLogo: false,        // logo de tuwebya en el pie\n  ocultarSlideFinal: false   // último slide con la publicidad\n};\n') });
    files.push({ name: 'LICENCIA.txt', data: await leer('LICENSE.txt') });
    files.push({ name: 'LEEME.txt', data: enc.encode('Pantalla de ' + c.nombre + '\n\nAbrí index.html en el navegador y poné pantalla completa (F11).\nFunciona sin internet. Para publicarla, subí esta carpeta tal cual a un hosting o repositorio.\n') });
    return zip(files);
  }

  w.EP = { PALETAS: PALETAS, FUENTES: FUENTES, LAYOUTS: LAYOUTS, RUBROS: RUBROS, porId: porId, player: epPlayer, exportarHTML: exportarHTML, paquete: paquete, leerZip: leerZip };
})(typeof window !== 'undefined' ? window : globalThis);
