// Ejemplo ilustrativo: marca el paso en que Ema resolvería cada orden.
(() => {
  const respuestas = [
    'Lo resuelve en el paso 1. Son $297.500: $250.000 netos más $47.500 de IVA.',
    'Lo resuelve en el paso 2. Busca en los documentos y muestra de qué archivo salió la respuesta.',
    'Lo resuelve en el paso 3. Reconoce que pides una cotización, aunque no uses la orden exacta.',
    'Lo resuelve en el paso 4. Aquí hay que leer, comparar y razonar a fondo, así que le pide ayuda a la IA en la nube.'
  ];
  const grupo = document.querySelector('.ordenes');
  const pasos = [...document.querySelectorAll('#pasos li')];
  const salida = document.getElementById('respuesta');
  const elegir = boton => {
    const n = Number(boton.dataset.p);
    grupo.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === boton)));
    pasos.forEach((li, i) => {
      li.classList.toggle('activo', i === n - 1);
      li.classList.toggle('despues', i > n - 1);
    });
    salida.textContent = respuestas[n - 1];
  };
  grupo.hidden = false;
  grupo.addEventListener('click', e => { const b = e.target.closest('button'); if (b) elegir(b); });
  elegir(grupo.querySelector('button'));
})();
