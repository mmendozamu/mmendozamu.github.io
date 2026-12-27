// Demostración con datos inventados. No usa información de ninguna empresa.
(() => {
  const productos = [
    { nombre: 'Agua sin gas 1,6 L', stock: 340, min: 200, max: 600, paso: 50 },
    { nombre: 'Jugo de manzana 1 L', stock: 90, min: 120, max: 400, paso: 30 },
    { nombre: 'Tapas azules', stock: 5200, min: 2000, max: 5000, paso: 500 },
    { nombre: 'Etiquetas 1,6 L', stock: 1500, min: 1000, max: 4000, paso: 250 }
  ];
  const f = n => n.toLocaleString('es-CL', { useGrouping: 'always' });
  const lista = document.getElementById('stock');
  const alerta = document.getElementById('alerta');
  const estado = p => p.stock < p.min ? ['bajo', 'Bajo el mínimo'] : p.stock > p.max ? ['sobre', 'Sobrestock'] : ['ok', 'En orden'];
  const crear = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto) e.textContent = texto; return e; };
  lista.textContent = '';
  const filas = productos.map(p => {
    const li = crear('li'), datos = crear('div'), detalle = crear('p', 'estado'), marca = crear('p', 'marca');
    const mandos = crear('div', 'mandos'), menos = crear('button', '', '−'), cuenta = crear('strong'), mas = crear('button', '', '+');
    menos.type = mas.type = 'button';
    menos.setAttribute('aria-label', 'Restar ' + f(p.paso) + ' a ' + p.nombre);
    mas.setAttribute('aria-label', 'Sumar ' + f(p.paso) + ' a ' + p.nombre);
    menos.onclick = () => { p.stock = Math.max(0, p.stock - p.paso); pintar(); };
    mas.onclick = () => { p.stock += p.paso; pintar(); };
    datos.append(crear('h3', '', p.nombre), detalle, marca);
    mandos.append(menos, cuenta, mas);
    li.append(datos, mandos);
    lista.append(li);
    return { p, li, detalle, marca, cuenta, menos };
  });
  const pintar = () => {
    filas.forEach(({ p, li, detalle, marca, cuenta, menos }) => {
      const [clase, texto] = estado(p);
      li.className = clase;
      detalle.textContent = 'Mínimo ' + f(p.min) + ', máximo ' + f(p.max);
      marca.textContent = clase === 'bajo' ? texto + ': pedir ' + f(p.max - p.stock) : texto;
      cuenta.textContent = f(p.stock);
      menos.disabled = p.stock === 0;
    });
    const bajos = productos.filter(p => p.stock < p.min).map(p => p.nombre);
    alerta.textContent = bajos.length ? 'Alerta: falta reponer ' + bajos.join(', ') + '.' : 'Sin alertas: ningún producto está bajo el mínimo.';
  };
  pintar();
})();
