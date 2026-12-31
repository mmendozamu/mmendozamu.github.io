// Cambia los textos del lienzo según quién lo mira. Sin JavaScript se ve la versión general.
(() => {
  const textos = {
    emprende: {
      valor: 'Una idea puesta a prueba antes de gastar de más, y un plan corto para salir a vender.',
      quien: 'Personas que están partiendo, o que ya venden y quieren ordenarse.',
      hago: 'Talleres, mentoría, modelo de negocio y postulación a fondos públicos.',
      como: 'Mentorías personalizadas y talleres donde avanzas en tu propio negocio.',
      conque: 'Canvas, Matriz de Mentoría i+e y juegos para practicar decisiones.'
    },
    pyme: {
      valor: 'Procesos más ordenados, menos tareas repetidas y decisiones con los números a la vista.',
      quien: 'Empresas que crecieron más rápido que su forma de trabajar.',
      hago: 'Planificación, procesos, matrices de trabajo, páginas web, tiendas en línea y automatizaciones.',
      como: 'Diagnóstico, propuesta y puesta en marcha, con acompañamiento en cada etapa.',
      conque: 'Metodologías ágiles, IA generativa, Excel, Google Workspace y n8n.'
    },
    institucion: {
      valor: 'Participantes que terminan con un avance concreto, y capacidades que se quedan en el territorio.',
      quien: 'Municipios, oficinas de fomento productivo, OTEC, universidades y consultoras.',
      hago: 'Relatorías de innovación, emprendimiento y negocios, mentorías y formulación de proyectos.',
      como: 'Coordinación directa con tu equipo antes, durante y después del taller.',
      conque: 'Metodologías participativas, juegos de rol y material preparado para cada grupo.'
    }
  };
  const lienzo = document.getElementById('lienzo');
  const grupo = document.querySelector('.elegir');
  const aviso = document.getElementById('aviso');
  const bloques = [...lienzo.querySelectorAll('[data-b]')];
  textos.todos = Object.fromEntries(bloques.map(p => [p.dataset.b, p.textContent]));
  grupo.hidden = false;
  grupo.addEventListener('click', e => {
    const boton = e.target.closest('button');
    if (!boton || boton.getAttribute('aria-pressed') === 'true') return;
    grupo.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === boton)));
    bloques.forEach(p => {
      p.textContent = textos[boton.dataset.ver][p.dataset.b];
      const caja = p.parentElement;
      caja.classList.remove('cambia');
      void caja.offsetWidth;
      caja.classList.add('cambia');
    });
    aviso.textContent = 'Lienzo actualizado: ' + boton.textContent;
  });
})();
