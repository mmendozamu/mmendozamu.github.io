// Calculadora de precios: todo ocurre en el navegador. No guarda ni envía los números.
(() => {
  const $ = id => document.getElementById(id);
  const claves = ['mat', 'otros', 'min', 'hora', 'fijos', 'ventas', 'com', 'gan', 'actual', 'merma', 'desc'];
  const plata = n => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('es-CL', { useGrouping: 'always' });
  // Acepta 2.200, 2200, $2.200 y decimales con coma. Con punto, solo separa miles cuando lo siguen tres cifras.
  const leer = id => {
    const t = $(id).value.replace(/[$%\s]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
    if (t === '') return 0;
    return /^\d*\.?\d*$/.test(t) && t !== '.' ? +t : NaN;
  };
  // Retención de honorarios según el SII: 15,25% en 2026, 16% en 2027 y 17% desde 2028.
  const anio = new Date().getFullYear();
  const retencion = anio <= 2026 ? 0.1525 : anio === 2027 ? 0.16 : 0.17;
  const pct = n => (n * 100).toLocaleString('es-CL', { maximumFractionDigits: 2 }) + '%';
  const fila = (t, v) => {
    const d = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd');
    a.textContent = t; b.textContent = v; d.append(a, b); return d;
  };
  const falla = texto => { $('precio').textContent = ''; $('cierra').textContent = texto; $('detalle').hidden = true; $('enviar').parentElement.hidden = $('enviar').parentElement.nextElementSibling.hidden = true; };
  const calcular = () => {
    const v = Object.fromEntries(claves.map(k => [k, leer(k)]));
    claves.forEach(k => $(k).toggleAttribute('aria-invalid', Number.isNaN(v[k])));
    if (claves.some(k => Number.isNaN(v[k]))) return falla('Revisa el campo marcado: solo lleva números.');
    const iva = $('doc').value === 'iva' ? 1.19 : 1, honorarios = $('doc').value === 'hon';
    if (v.merma >= 100 || v.desc >= 100) return falla('La merma y el descuento tienen que ser menores que 100%.');
    const material = v.mat / (1 - v.merma / 100), tiempo = v.min / 60 * v.hora, directo = material + v.otros + tiempo;
    if (!directo && !v.fijos) return falla('Anota al menos un costo para partir.');
    if (v.fijos && !v.ventas) return falla('Anota cuántas ventas haces al mes, para repartir tus gastos fijos.');
    const fijo = v.ventas ? v.fijos / v.ventas : 0, costo = directo + fijo;
    // La comisión se cobra sobre el total que paga el cliente, con IVA incluido.
    const com = v.com / 100 * iva, queda = 1 - com - v.gan / 100;
    if (queda <= 0.02) return falla('La comisión y la ganancia suman casi todo el precio. Baja la ganancia.');
    const neto = costo / queda, total = neto * iva;
    const paso = total < 2000 ? 10 : total < 50000 ? 100 : total < 200000 ? 500 : 1000, cerrado = Math.ceil(Math.round(total) / paso) * paso;
    $('detalle').hidden = false; $('enviar').parentElement.hidden = $('enviar').parentElement.nextElementSibling.hidden = false;
    $('precio').textContent = plata(total);
    $('cierra').textContent = (iva > 1 ? 'con IVA incluido' : honorarios ? 'es el total de la boleta' : 'sin IVA') + (cerrado > Math.round(total) ? `. Puedes cerrarlo en ${plata(cerrado)}` : '');
    const filas = [[v.merma && v.mat ? 'Materiales con merma y otros' : 'Materiales y otros', material + v.otros], ['Tu tiempo', tiempo], ['Gastos fijos que le tocan', fijo], ['Comisión', neto * com], ['Tu ganancia', neto * v.gan / 100]];
    if (iva > 1) filas.push(['IVA', total - neto]);
    $('partes').replaceChildren(...filas.filter(f => f[1] > 0).map(f => fila(f[0], plata(f[1]))));
    if (honorarios) $('partes').append(fila(`Recibes, con la retención de ${pct(retencion)}`, plata(total * (1 - retencion))));
    const aporte = neto * (1 - com) - directo, minimo = Math.ceil(v.fijos / aporte - 1e-4);
    $('equilibrio').textContent = v.fijos > 0 ? `Con este precio cubres los gastos del mes desde la venta ${minimo.toLocaleString('es-CL')}.` : '';
    let hoy = '';
    if (v.actual > 0) {
      const n = v.actual / iva, r = n * (1 - com) - costo;
      hoy = r < -0.5 ? `Hoy cobras ${plata(v.actual)} y pierdes ${plata(-r)} en cada venta.`
        : r < 0.5 ? `Hoy cobras ${plata(v.actual)}: cubres los costos, pero no ganas.`
        : `Hoy cobras ${plata(v.actual)} y ganas ${plata(r)} por venta, un ${(100 * r / n).toLocaleString('es-CL', { maximumFractionDigits: 1 })}% del precio${iva > 1 ? ' sin IVA' : ''}.`;
    }
    $('hoy').textContent = hoy; $('hoy').hidden = !hoy;
    // Descuento: cuánto habría que vender para que el mes deje lo mismo.
    let rebaja = '';
    if (v.desc > 0) {
      const conDesc = neto * (1 - v.desc / 100) * (1 - com), aporteDesc = conDesc - directo, gana = conDesc - costo, d = v.desc.toLocaleString('es-CL') + '%';
      rebaja = `Con ${d} de descuento queda en ${plata(total * (1 - v.desc / 100))} y `;
      if (aporteDesc < 0.5) rebaja += 'no cubres ni lo que cuesta cada venta. Vender más no lo arregla.';
      else {
        rebaja += gana < -0.5 ? `pierdes ${plata(-gana)} por venta con tu volumen actual.` : gana < 0.5 ? 'cubres los costos, pero no ganas.' : `ganas ${plata(gana)} por venta.`;
        if (v.ventas) rebaja += ` Para que el mes te deje lo mismo, tendrías que vender ${Math.ceil(aporte * v.ventas / aporteDesc - 1e-4).toLocaleString('es-CL')} en vez de ${v.ventas.toLocaleString('es-CL')}.`;
      }
    }
    $('rebaja').textContent = rebaja; $('rebaja').hidden = !rebaja;
    $('enviar').href = 'https://wa.me/56910213406?text=' + encodeURIComponent(`Hola Marcelo, usé tu calculadora de precios y me dio ${plata(total)}.${v.actual > 0 ? ` Hoy cobro ${plata(v.actual)}.` : ''}\nLo que vendo es `);
  };
  $('calc').addEventListener('input', calcular);
  $('calc').addEventListener('submit', e => e.preventDefault());
  $('limpiar').addEventListener('click', () => {
    claves.forEach(k => { $(k).value = ''; });
    $('aviso').textContent = 'Listo. Anota lo tuyo y el precio aparece solo.';
    $('limpiar').parentElement.hidden = true; calcular(); $('mat').focus();
  });
  $('salida').hidden = false; calcular();
})();
