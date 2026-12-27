// Autodiagnóstico: todo ocurre en el navegador. No guarda ni envía las respuestas.
(() => {
  // Orden de prioridad: si dos áreas empatan, va primero la que sostiene a las demás.
  const pasos = {
    caja: ['Caja', 'Anota lo que entró y salió en los últimos tres meses. Parte con la cartola del banco.', '../recursos/flujo-de-caja/', 'Usar la plantilla de flujo de caja'],
    cliente: ['Cliente', 'Describe a tus últimos cinco clientes: quiénes son, qué compraron y cómo llegaron. Busca qué tienen en común.', '../recursos/descargas/canvas-para-imprimir.pdf', 'Llenar el Canvas'],
    margen: ['Precios y costos', 'Toma tu producto más vendido y suma todo lo que te cuesta entregarlo, incluido tu tiempo. Compara ese total con el precio.', '../recursos/flujo-de-caja/', 'Ordenar tus gastos'],
    propuesta: ['Propuesta de valor', 'Pregúntales a tres clientes por qué te eligieron. Usa sus palabras en tu próxima publicación.', '../recursos/descargas/canvas-para-imprimir.pdf', 'Llenar el Canvas'],
    ventas: ['Ventas', 'Escribe los pasos desde la primera pregunta hasta el pago. Después vuelve a escribirles a quienes cotizaron esta semana y no compraron.', '../talleres/', 'Ver los talleres'],
    formalizacion: ['Formalización', 'Haz una lista de lo que te falta: inicio de actividades, patente y permisos de tu rubro. Parte por lo que te impide vender.', '../pro-gestion/', 'Ver los trámites en que ayudo'],
    procesos: ['Orden y tareas', 'Elige la tarea que más repites y escríbela en pasos, para que otra persona pueda hacerla.', '../recursos/ia-para-tu-negocio/', 'Ver si la IA te puede ayudar'],
    clientes: ['Recompra', 'Arma una lista con nombre, contacto y última compra. Pide permiso antes de escribirles con ofertas.', '../pro-gestion/', 'Ver los servicios'],
    marketing: ['Marketing', 'Durante un mes, pregúntale a cada cliente nuevo cómo te conoció y anótalo.', '../talleres/', 'Ver el taller de Marketing Digital'],
    plan: ['Prioridades', 'Escribe una sola meta para los próximos tres meses, con un número y una fecha para revisarla.', '../pro-gestion/', 'Ver servicios de planificación'],
    siguiente: ['Probar algo nuevo', 'Elige una mejora y pruébala en pequeño, con pocos clientes, antes de invertir más.', '../talleres/', 'Ver los talleres de innovación']
  };
  const niveles = [
    [10, 'Estás partiendo', 'Hay varias cosas por ordenar, y es normal al comienzo. Avanza de a una: la primera de la lista es la que más ayuda a las demás.'],
    [18, 'Hay base, falta orden', 'Tu negocio ya camina, pero todavía depende mucho de ti y de la memoria. Anotar y medir te va a quitar peso.'],
    [25, 'Vas bien encaminado', 'Tienes lo principal funcionando. Lo que sigue es cuidar los puntos más débiles antes de crecer.'],
    [31, 'Listo para crecer', 'Tu negocio está ordenado y lo mides. Es buen momento para probar algo nuevo o llegar a otros clientes.']
  ];
  const $ = id => document.getElementById(id);
  const test = $('test'), hojas = [...test.querySelectorAll('fieldset')], barra = test.querySelector('.avance');
  let i = 0;
  const elegido = f => f.querySelector('input:checked');
  const ver = foco => {
    hojas.forEach((f, n) => { f.hidden = n !== i; });
    barra.firstElementChild.style.width = 100 * (i + 1) / hojas.length + '%';
    $('vuelve').hidden = i === 0;
    $('sigue').disabled = !elegido(hojas[i]);
    $('sigue').textContent = i === hojas.length - 1 ? 'Ver mi resultado' : 'Siguiente';
    if (foco) hojas[i].querySelector('legend').focus({ preventScroll: true });
  };
  const nodo = (etiqueta, texto) => { const e = document.createElement(etiqueta); if (texto !== undefined) e.textContent = texto; return e; };
  const terminar = () => {
    const r = hojas.map(f => ({ area: f.dataset.area, v: +elegido(f).value }));
    const total = r.reduce((s, x) => s + x.v, 0);
    const [, nombre, lectura] = niveles.find(n => total < n[0]);
    const orden = Object.keys(pasos);
    const tres = r.filter(x => x.v < 3).sort((a, b) => a.v - b.v || orden.indexOf(a.area) - orden.indexOf(b.area)).slice(0, 3);
    if (!tres.length) tres.push({ area: 'siguiente' });
    $('nivel').textContent = nombre; $('puntos').textContent = total; $('lectura').textContent = lectura;
    $('t-pasos').textContent = total === 30 ? 'Tu siguiente paso' : tres.length === 3 ? 'Parte por estos tres pasos' : 'Esto es lo que te falta afinar';
    $('areas').replaceChildren(...r.map(x => {
      const li = nodo('li'), pista = nodo('span'), relleno = nodo('i');
      relleno.style.width = 100 * x.v / 3 + '%'; pista.append(relleno); pista.className = 'pista';
      li.append(nodo('span', pasos[x.area][0]), pista, nodo('b', x.v + ' de 3'));
      return li;
    }));
    $('tres').replaceChildren(...tres.map(x => {
      const [area, texto, url, enlace] = pasos[x.area], li = nodo('li'), a = nodo('a', enlace);
      a.href = url; li.append(nodo('strong', area), nodo('p', texto), a);
      return li;
    }));
    $('enviar').href = 'https://wa.me/56910213406?text=' + encodeURIComponent(
      `Hola Marcelo, hice el autodiagnóstico de tu página.\nResultado: ${nombre}, ${total} de 30 puntos.\n${total === 30 ? 'Quiero' : 'Me conviene trabajar en'}: ${tres.map(x => pasos[x.area][0].toLowerCase()).join(', ')}.\nMi negocio es `);
    test.hidden = true; $('resultado').hidden = false;
    $('nivel').focus({ preventScroll: true });
    $('resultado').scrollIntoView({ block: 'start' });
  };
  const avanzar = () => { if (!elegido(hojas[i])) return; if (i === hojas.length - 1) return terminar(); i++; ver(true); };
  test.addEventListener('change', () => { $('sigue').disabled = false; });
  $('sigue').addEventListener('click', avanzar);
  $('vuelve').addEventListener('click', () => { i--; ver(true); });
  $('denuevo').addEventListener('click', () => {
    test.querySelectorAll('input:checked').forEach(x => { x.checked = false; });
    i = 0; $('resultado').hidden = true; test.hidden = false; ver(true); test.scrollIntoView({ block: 'start' });
  });
  barra.hidden = false; $('mandos').hidden = false; test.classList.add('activo'); ver();
})();
