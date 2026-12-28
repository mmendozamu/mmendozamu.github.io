// Panel para comparar los efectos de botones y enlaces. Solo aparece si la dirección lleva ?efectos
// Sin eso no hace nada, y no guarda datos: la elección viaja en los enlaces mientras se prueba.
(() => {
  const pedido = new URLSearchParams(location.search).get('efectos');
  if (pedido === null) return;
  const estilos = { caracter: 'Con carácter', suave: 'Suave', nada: 'Sin efecto' };
  const panel = document.createElement('div');
  panel.className = 'panel-efectos';
  panel.setAttribute('role', 'group');
  panel.setAttribute('aria-label', 'Efecto de los botones');
  const titulo = document.createElement('span');
  titulo.textContent = 'Efecto';
  panel.append(titulo);
  const elegir = cual => {
    document.documentElement.dataset.efecto = cual;
    panel.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ver === cual)));
    document.querySelectorAll('a[href]').forEach(a => {
      const u = new URL(a.href);
      if (u.origin !== location.origin || /\.\w+$/.test(u.pathname) && !u.pathname.endsWith('.html') || a.getAttribute('href').startsWith('#')) return;
      u.searchParams.set('efectos', cual);
      a.href = u.href;
    });
  };
  for (const [clave, nombre] of Object.entries(estilos)) {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.ver = clave; b.textContent = nombre;
    b.addEventListener('click', () => elegir(clave));
    panel.append(b);
  }
  document.body.append(panel);
  elegir(estilos[pedido] ? pedido : 'caracter');
})();
