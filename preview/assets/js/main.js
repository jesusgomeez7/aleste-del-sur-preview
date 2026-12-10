/* ALESTE DEL SUR — vista previa. JS mínimo: piezas comunes, menús, carrito y filtros. */
(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const pagina = document.body.dataset.pagina || '';

  const ico = {
    buscar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5" stroke-linecap="round"/></svg>',
    bolsa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2L5 8z" stroke-linejoin="round"/><path d="M9 10V7a3 3 0 016 0v3" stroke-linecap="round"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke-linecap="round"/></svg>',
    cerrar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/></svg>',
    flecha: '<svg class="flecha" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg>',
    mas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    reloj: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>'
  };

  /* ---------- Catálogo de ejemplo (provisional: solo nombres confirmados en el brief) ---------- */
  const T = (id, nombre, frase, cat, etiqueta, foto) => ({ id, nombre, frase, cat, etiqueta, foto, precio: 'Desde 35 €', url: 'producto-tarta.html', tipo: 'tarta' });
  const P = (id, nombre, foto) => ({ id, nombre, frase: '4 tartas individuales', cat: 'packs', etiqueta: '', foto, precio: '25 €', url: 'producto-pack.html', tipo: 'pack' });
  const catalogo = [
    T('payoyo', 'Tarta de Queso Payoyo', 'Nuestra tarta de queso con queso payoyo', 'clasicas', 'Estrella', ''),
    T('naranja', 'Tarta de Naranja', 'Frase de una línea pendiente', 'especialidades', 'Estrella', 'naranja'),
    T('torrija', 'Tarta de Torrija', 'Solo en temporada', 'temporada', 'De temporada', 'caramelo'),
    T('c2', 'Clásica [sabor pendiente]', 'Frase de una línea pendiente', 'clasicas', '', 'arena'),
    T('c3', 'Clásica [sabor pendiente]', 'Frase de una línea pendiente', 'clasicas', 'Novedad', ''),
    T('e2', 'Especialidad [sabor pendiente]', 'Frase de una línea pendiente', 'especialidades', '', 'chocolate'),
    T('t2', 'Temporada [sabor pendiente]', 'Frase de una línea pendiente', 'temporada', 'De temporada', 'naranja'),
    T('e3', 'Especialidad [sabor pendiente]', 'Frase de una línea pendiente', 'especialidades', '', 'arena'),
    P('p1', 'Pack [nombre pendiente]', 'caramelo'),
    P('p2', 'Pack [nombre pendiente]', ''),
    P('p3', 'Pack [nombre pendiente]', 'arena'),
    P('p4', 'Pack [nombre pendiente]', 'naranja')
  ];
  const masVendidos = ['payoyo', 'naranja', 'torrija'];

  function tarjeta(p, i) {
    const clase = p.etiqueta === 'Estrella' ? ' tarjeta__etiqueta--estrella' : p.etiqueta === 'De temporada' ? ' tarjeta__etiqueta--temporada' : '';
    return `<article class="tarjeta revelar" data-retraso="${i % 4}" data-cat="${p.cat}${masVendidos.includes(p.id) ? ' mas-vendidos' : ''}">
      <div class="tarjeta__media">
        ${p.etiqueta ? `<span class="tarjeta__etiqueta${clase}">${p.etiqueta}</span>` : ''}
        <a href="${p.url}" tabindex="-1" aria-hidden="true"><div class="foto ${p.foto ? 'foto--' + p.foto : ''}"><span>Foto: ${p.nombre}</span></div></a>
        <button class="tarjeta__anadir" type="button" data-anadir="${p.nombre}" data-precio="${p.tipo === 'pack' ? 25 : 35}" data-variante="${p.tipo === 'pack' ? '4 tartas individuales' : 'Tamaño normal'}" aria-label="Añadir ${p.nombre} al carrito">${ico.mas}</button>
      </div>
      <div class="tarjeta__info">
        <h3><a href="${p.url}" style="text-decoration:none">${p.nombre}</a></h3>
        <p class="tarjeta__frase">${p.frase}</p>
        <p class="tarjeta__precio">${p.precio}</p>
      </div>
    </article>`;
  }

  $$('[data-rejilla]').forEach(el => {
    const tipo = el.dataset.rejilla;
    let lista = catalogo;
    if (tipo === 'estrellas') lista = catalogo.filter(p => masVendidos.includes(p.id)).concat(catalogo.find(p => p.id === 'p1'));
    if (tipo === 'relacionados') lista = catalogo.filter(p => ['naranja', 'torrija', 'c2', 'p1'].includes(p.id));
    if (tipo === 'relacionados-pack') lista = catalogo.filter(p => ['p2', 'p3', 'payoyo', 'naranja'].includes(p.id));
    el.innerHTML = lista.map(tarjeta).join('');
  });

  /* ---------- Cabecera ---------- */
  const actual = (k) => (pagina === k ? ' aria-current="page"' : '');
  const cabecera = `
  <a class="saltar" href="#contenido">Saltar al contenido</a>
  <div class="aviso-superior" role="region" aria-label="Avisos">
    <div class="contenedor"><span>Envíos a toda España</span><span>Tartas artesanas de obrador</span><span>Recogida en Sevilla</span></div>
  </div>
  <header class="cabecera esquema-1" id="cabecera">
    <div class="contenedor cabecera__fila">
      <div class="izquierda-movil solo-movil">
        <button class="icono-boton" type="button" data-abrir="menu-movil" aria-label="Abrir menú" aria-controls="menu-movil" aria-expanded="false">${ico.menu}</button>
      </div>
      <a class="cabecera__logo" href="index.html" aria-label="Aleste del Sur, ir a inicio"><img src="assets/img/logo-principal.png" alt="Aleste del Sur" width="824" height="580"></a>
      <nav class="nav" aria-label="Principal">
        <ul>
          <li class="desplegable">
            <button type="button" aria-expanded="false" aria-controls="panel-tartas" ${pagina === 'tartas' ? 'aria-current="page"' : ''}>Nuestras tartas ${ico.flecha}</button>
            <div class="desplegable__panel" id="panel-tartas">
              <ul>
                <li><a href="coleccion.html">Todas nuestras tartas</a></li>
                <li><a href="coleccion.html?c=clasicas">Clásicas</a></li>
                <li><a href="coleccion.html?c=temporada">De temporada</a></li>
                <li><a href="coleccion.html?c=especialidades">Especialidades</a></li>
                <li><a href="coleccion.html?c=packs">Packs</a></li>
              </ul>
            </div>
          </li>
          <li><a href="empresas.html"${actual('empresas')}>Para empresas</a></li>
          <li><a href="sobre-nosotros.html"${actual('nosotros')}>Sobre nosotros</a></li>
          <li><a href="recogida-envios.html"${actual('envios')}>Recogida y envíos</a></li>
          <li><a href="contacto.html"${actual('contacto')}>Contacto</a></li>
        </ul>
      </nav>
      <div class="acciones">
        <button class="icono-boton" type="button" data-abrir="buscador" aria-label="Buscar" aria-controls="buscador" aria-expanded="false">${ico.buscar}</button>
        <button class="icono-boton" type="button" data-abrir="carrito" aria-label="Abrir carrito" aria-controls="carrito" aria-expanded="false">${ico.bolsa}<span class="contador" data-n="0">0</span></button>
      </div>
    </div>
  </header>

  <div class="buscador" id="buscador" role="dialog" aria-modal="true" aria-label="Buscar">
    <div class="contenedor">
      <form action="coleccion.html" role="search">
        <label for="q" class="visually-hidden">Buscar tartas</label>
        <input id="q" name="q" type="search" placeholder="Busca una tarta…" autocomplete="off">
        <button class="icono-boton" type="button" data-cerrar aria-label="Cerrar buscador">${ico.cerrar}</button>
      </form>
      <div class="sugerencias"><span style="align-self:center">Lo más buscado:</span>
        <a class="chip" href="producto-tarta.html">Payoyo</a><a class="chip" href="coleccion.html?c=especialidades">Naranja</a><a class="chip" href="coleccion.html?c=temporada">Torrija</a><a class="chip" href="coleccion.html?c=packs">Packs</a>
      </div>
    </div>
  </div>

  <aside class="panel panel--izquierda" id="menu-movil" aria-label="Menú" aria-hidden="true">
    <div class="panel__cabecera"><img src="assets/img/logo-principal.png" alt="Aleste del Sur" style="height:46px;width:auto"><button class="icono-boton" type="button" data-cerrar aria-label="Cerrar menú">${ico.cerrar}</button></div>
    <div class="panel__cuerpo">
      <ul class="menu-movil">
        <li><button type="button" aria-expanded="false" data-acordeon>Nuestras tartas ${ico.flecha}</button>
          <ul>
            <li><a href="coleccion.html">Todas nuestras tartas</a></li>
            <li><a href="coleccion.html?c=clasicas">Clásicas</a></li>
            <li><a href="coleccion.html?c=temporada">De temporada</a></li>
            <li><a href="coleccion.html?c=especialidades">Especialidades</a></li>
            <li><a href="coleccion.html?c=packs">Packs</a></li>
          </ul></li>
        <li><a href="empresas.html">Para empresas</a></li>
        <li><a href="sobre-nosotros.html">Sobre nosotros</a></li>
        <li><a href="recogida-envios.html">Recogida y envíos</a></li>
        <li><a href="contacto.html">Contacto</a></li>
      </ul>
      <div class="menu-movil__extra">
        <p><strong>Obrador</strong> · Av. de Emilio Lemos, 20, 41020 Sevilla</p>
        <p>Recogida: martes a domingo, 10:00–20:00</p>
        <p><a class="social" href="https://www.instagram.com/aleste_del_sur/" target="_blank" rel="noopener">${ico.insta} @aleste_del_sur</a></p>
      </div>
    </div>
  </aside>

  <aside class="panel panel--derecha" id="carrito" aria-label="Carrito" aria-hidden="true">
    <div class="panel__cabecera"><h2>Tu pedido</h2><button class="icono-boton" type="button" data-cerrar aria-label="Cerrar carrito">${ico.cerrar}</button></div>
    <div class="panel__cuerpo" id="carrito-lineas"></div>
    <div class="panel__pie" id="carrito-pie">
      <div class="plazos" style="margin-bottom:16px">
        <strong>${ico.reloj} Antes de pedir</strong>
        <ul><li>Pedidos con 48 h de antelación.</li><li>Para el día siguiente, hasta las 14:00.</li><li>En Reyes no hay reparto.</li></ul>
        <span class="nota-preview">texto editable, pendiente de confirmar</span>
      </div>
      <div class="total"><span>Subtotal</span><span id="carrito-total">0 €</span></div>
      <p class="letra-pequena">Envío o recogida en el obrador: lo eliges al tramitar el pedido.</p>
      <a class="boton boton--ancho" href="#" style="--boton:var(--naranja-tostado);--boton-texto:#FFF8E6">Tramitar pedido</a>
    </div>
  </aside>
  <div class="velo" data-cerrar></div>`;

  const pie = `
  <footer class="pie esquema-3" role="contentinfo">
    <div class="contenedor">
      <div class="pie__rejilla">
        <div>
          <a class="pie__logo" href="index.html" aria-label="Aleste del Sur, ir a inicio"><img src="assets/img/logo-sobre-oscuro.png" alt="Aleste del Sur" width="1051" height="737"></a>
          <a class="social" href="https://www.instagram.com/aleste_del_sur/" target="_blank" rel="noopener">${ico.insta} @aleste_del_sur</a>
        </div>
        <div>
          <h2>El obrador</h2>
          <address>Av. de Emilio Lemos, 20<br>41020 Sevilla</address>
          <p style="margin:0 0 12px">Recogida: martes a domingo<br>de 10:00 a 20:00</p>
          <a href="https://www.google.com/maps/search/?api=1&amp;query=Tartas%20De%20Queso%20Aleste%20Del%20Sur%2C%20Av.%20de%20Emilio%20Lemos%2C%2020%2C%2041020%20Sevilla" target="_blank" rel="noopener">Cómo llegar →</a>
        </div>
        <div>
          <h2>Información</h2>
          <ul>
            <li><a href="recogida-envios.html">Recogida y envíos</a></li>
            <li><a href="recogida-envios.html#conservacion">Conservación</a></li>
            <li><a href="recogida-envios.html#preguntas">Preguntas frecuentes</a></li>
            <li><a href="empresas.html">Para empresas</a></li>
            <li><a href="contacto.html">Contacto</a></li>
          </ul>
        </div>
        <div>
          <h2>Legal</h2>
          <ul>
            <li><a href="#">Aviso legal</a></li>
            <li><a href="#">Privacidad</a></li>
            <li><a href="#">Cookies</a></li>
            <li><a href="#">Condiciones de venta</a></li>
            <li><a href="#">Envíos y devoluciones</a></li>
          </ul>
        </div>
      </div>
      <div class="pie__base"><span>© 2026 Aleste del Sur · Sevilla</span><span>Pago seguro con Shopify</span></div>
    </div>
  </footer>`;

  $('#zona-cabecera') && ($('#zona-cabecera').outerHTML = cabecera);
  $('#zona-pie') && ($('#zona-pie').outerHTML = pie);

  /* ---------- Paneles ---------- */
  const velo = $('.velo');
  let abierto = null, disparador = null;
  function abrir(id, boton) {
    cerrar();
    const el = document.getElementById(id); if (!el) return;
    el.classList.add('abierto'); el.setAttribute('aria-hidden', 'false');
    velo.classList.add('visible'); document.body.style.overflow = 'hidden';
    abierto = el; disparador = boton; boton && boton.setAttribute('aria-expanded', 'true');
    setTimeout(() => { const f = el.querySelector('input, a, button:not([data-cerrar])') || el.querySelector('button'); f && f.focus(); }, 60);
  }
  function cerrar() {
    if (!abierto) return;
    abierto.classList.remove('abierto'); abierto.setAttribute('aria-hidden', 'true');
    velo.classList.remove('visible'); document.body.style.overflow = '';
    disparador && (disparador.setAttribute('aria-expanded', 'false'), disparador.focus());
    abierto = null; disparador = null;
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-abrir]'); if (a) { abrir(a.dataset.abrir, a); return; }
    if (e.target.closest('[data-cerrar]')) cerrar();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { cerrar(); cerrarDesplegable(); } });

  /* desplegable escritorio (clic + hover) */
  const despBtn = $('.desplegable > button'), despPanel = $('#panel-tartas');
  function cerrarDesplegable() { if (!despBtn) return; despBtn.setAttribute('aria-expanded', 'false'); despPanel.classList.remove('abierto'); }
  if (despBtn) {
    const li = despBtn.parentElement; let t;
    const mostrar = () => { clearTimeout(t); despBtn.setAttribute('aria-expanded', 'true'); despPanel.classList.add('abierto'); };
    despBtn.addEventListener('click', () => despBtn.getAttribute('aria-expanded') === 'true' ? cerrarDesplegable() : mostrar());
    li.addEventListener('mouseenter', mostrar);
    li.addEventListener('mouseleave', () => { t = setTimeout(cerrarDesplegable, 180); });
    li.addEventListener('focusout', e => { if (!li.contains(e.relatedTarget)) cerrarDesplegable(); });
  }
  $$('[data-acordeon]').forEach(b => b.addEventListener('click', () => {
    const ok = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', ok); b.nextElementSibling.classList.toggle('abierto', ok);
  }));

  /* sombra de cabecera al hacer scroll */
  const cab = $('#cabecera');
  const onScroll = () => cab && cab.classList.toggle('con-sombra', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Carrito (simulado, se guarda en el navegador) ---------- */
  const CLAVE = 'ads-carrito-preview-v2';
  let lineas = JSON.parse(localStorage.getItem(CLAVE) || 'null');
  if (!lineas) lineas = [{ nombre: 'Tarta de Queso Payoyo', variante: 'Tamaño normal', precio: 35, cantidad: 1 }];
  const euros = n => n.toLocaleString('es-ES') + ' €';
  function pintar() {
    localStorage.setItem(CLAVE, JSON.stringify(lineas));
    const n = lineas.reduce((a, l) => a + l.cantidad, 0);
    $$('.contador').forEach(c => { c.textContent = n; c.dataset.n = n; });
    const cont = $('#carrito-lineas'); if (!cont) return;
    $('#carrito-pie').hidden = n === 0;
    if (!n) {
      cont.innerHTML = `<div class="carrito-vacio"><img src="assets/img/personaje.png" alt="" width="193" height="264"><h3>Tu pedido está vacío</h3><p style="color:var(--marron-suave)">Nuestra porción se ha ido a buscar tartas. ¿Le acompañas?</p><a class="boton" href="coleccion.html" style="--boton:var(--naranja-tostado);--boton-texto:#FFF8E6">Ver nuestras tartas</a></div>`;
      return;
    }
    cont.innerHTML = lineas.map((l, i) => `<div class="linea-carrito">
      <div class="foto"><span></span></div>
      <div><h3>${l.nombre}</h3><small>${l.variante}</small>
        <div class="cantidad"><button type="button" data-menos="${i}" aria-label="Quitar una">−</button><output aria-live="polite">${l.cantidad}</output><button type="button" data-mas="${i}" aria-label="Añadir una">+</button></div>
      </div>
      <div style="text-align:right"><strong>${euros(l.precio * l.cantidad)}</strong><br><button class="quitar" type="button" data-quitar="${i}">Quitar</button></div>
    </div>`).join('');
    $('#carrito-total').textContent = euros(lineas.reduce((a, l) => a + l.precio * l.cantidad, 0));
  }
  function anadir(nombre, variante, precio, cantidad = 1) {
    const l = lineas.find(x => x.nombre === nombre && x.variante === variante);
    l ? (l.cantidad += cantidad) : lineas.push({ nombre, variante, precio, cantidad });
    pintar(); abrir('carrito', $('[data-abrir="carrito"]'));
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-anadir]');
    if (b) { e.preventDefault(); anadir(b.dataset.anadir, b.dataset.variante, +b.dataset.precio, +(b.dataset.cantidad || 1)); return; }
    const m = e.target.closest('[data-mas]'), me = e.target.closest('[data-menos]'), q = e.target.closest('[data-quitar]');
    if (m) { lineas[+m.dataset.mas].cantidad++; pintar(); }
    if (me) { const l = lineas[+me.dataset.menos]; l.cantidad--; if (!l.cantidad) lineas.splice(+me.dataset.menos, 1); pintar(); }
    if (q) { lineas.splice(+q.dataset.quitar, 1); pintar(); }
  });
  pintar();

  /* ---------- Ficha de producto: tamaño, cantidad, galería ---------- */
  const form = $('#form-producto');
  if (form) {
    const precio = $('#precio-producto'), btn = $('#btn-anadir'), cant = $('#cantidad');
    const actualizar = () => {
      const r = form.querySelector('input[name="tamano"]:checked');
      if (r) { precio.innerHTML = r.dataset.precio + ' € <small>IVA incluido</small>'; btn.dataset.precio = r.dataset.precio; btn.dataset.variante = r.dataset.variante; }
      btn.dataset.cantidad = cant.value;
    };
    form.addEventListener('change', actualizar);
    $$('[data-paso]', form).forEach(b => b.addEventListener('click', () => { cant.value = Math.max(1, +cant.value + +b.dataset.paso); actualizar(); }));
    actualizar();
  }
  $$('.galeria__miniaturas button').forEach(b => b.addEventListener('click', () => {
    $$('.galeria__miniaturas button').forEach(x => x.setAttribute('aria-current', 'false')); b.setAttribute('aria-current', 'true');
    const f = $('.galeria__principal .foto'); f.className = 'foto ' + (b.dataset.tono || ''); f.querySelector('span').textContent = b.dataset.etiqueta;
  }));

  /* ---------- Colección: filtros por categoría ---------- */
  const chips = $$('[data-filtro]');
  if (chips.length) {
    const titulos = { todas: 'Nuestras tartas', clasicas: 'Clásicas', temporada: 'De temporada', especialidades: 'Especialidades', packs: 'Packs', 'mas-vendidos': 'Más vendidos' };
    const filtrar = c => {
      chips.forEach(x => x.setAttribute('aria-pressed', x.dataset.filtro === c));
      let n = 0;
      $$('.tarjeta', $('[data-rejilla="coleccion"]')).forEach(t => { const ok = c === 'todas' || t.dataset.cat.split(' ').includes(c); t.hidden = !ok; if (ok) { n++; t.classList.add('visible'); } });
      $('#contador-resultados').textContent = n + (n === 1 ? ' producto' : ' productos');
      $('#titulo-coleccion').textContent = titulos[c];
    };
    chips.forEach(x => x.addEventListener('click', () => { filtrar(x.dataset.filtro); history.replaceState(null, '', x.dataset.filtro === 'todas' ? 'coleccion.html' : '?c=' + x.dataset.filtro); }));
    filtrar(new URLSearchParams(location.search).get('c') || 'todas');
  }

  /* ---------- Portada: carrusel (deslizar, flechas, puntos, cambio automático) ---------- */
  const pista = $('#portada-pista');
  if (pista) {
    const diapos = $$('.portada__diapo', pista), puntos = $$('.portada__puntos button');
    const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let actual = 0, temporizador = null, pausado = sinMovimiento;
    const marcar = i => {
      actual = i;
      diapos.forEach((d, k) => { d.classList.toggle('es-activa', k === i); d.setAttribute('aria-hidden', k !== i); $$('a', d).forEach(a => a.tabIndex = k === i ? 0 : -1); });
      puntos.forEach((p, k) => p.setAttribute('aria-current', k === i));
    };
    const ir = i => { i = (i + diapos.length) % diapos.length; pista.scrollTo({ left: i * pista.clientWidth, behavior: sinMovimiento ? 'auto' : 'smooth' }); marcar(i); };
    const arrancar = () => { clearInterval(temporizador); if (!pausado) temporizador = setInterval(() => ir(actual + 1), 6000); };
    let espera; // al deslizar con el dedo, detectar en qué foto se queda
    pista.addEventListener('scroll', () => { clearTimeout(espera); espera = setTimeout(() => { const i = Math.round(pista.scrollLeft / pista.clientWidth); if (i !== actual) { marcar(i); arrancar(); } }, 120); }, { passive: true });
    puntos.forEach((p, k) => p.addEventListener('click', () => { ir(k); arrancar(); }));
    const portada = pista.closest('.portada'); // no cambia mientras el ratón o el teclado están encima
    portada.addEventListener('mouseenter', () => clearInterval(temporizador));
    portada.addEventListener('mouseleave', arrancar);
    portada.addEventListener('focusin', () => clearInterval(temporizador));
    portada.addEventListener('focusout', e => { if (!portada.contains(e.relatedTarget)) arrancar(); });
    addEventListener('resize', () => pista.scrollTo({ left: actual * pista.clientWidth }));
    marcar(0); arrancar();
  }

  /* ---------- Formularios de ejemplo ---------- */
  $$('form[data-demo]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const m = f.querySelector('.mensaje-ok'); m.hidden = false; m.focus(); }));

  /* ---------- Animaciones de entrada ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  $$('.revelar').forEach(el => io ? io.observe(el) : el.classList.add('visible'));
})();
