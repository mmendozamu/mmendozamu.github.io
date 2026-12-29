// Orientador de la portada: entiende lo que escribe la persona y le muestra por dónde partir.
// Funciona dentro del navegador con MiniSearch (licencia MIT). No envía ni guarda lo que se escribe.
{
  const S = window.ORIENTADOR_BASE ?? '';
  const N = [
    ['Saber cuánto cobrar', 'Primero saca la cuenta: materiales, tu tiempo, gastos fijos y ganancia.',
      'cuanto cobrar precio precios poner valor cobro cobrando barato caro margen ganancia gano ganar ganando costo costos costear rentable tarifa subir precios',
      ['Calculadora de precios', 'recursos/cuanto-cobrar/'], ['Taller Precios y Costos', 'talleres/#numeros']],
    ['Cotizar y dar descuentos sin perder', 'Arma la cotización y mira hasta dónde puedes bajar sin vender bajo tu costo.',
      'cotizar cotizacion cotizaciones presupuesto cliente descuento descuentos rebaja oferta promocion regatean regatear piden',
      ['Cotizador en Excel', 'recursos/descargas/cotizador-para-pymes.xlsx'], ['Taller Precios y Costos', 'talleres/#numeros']],
    ['Que la plata alcance a fin de mes', 'Anota lo que entra y lo que sale, y verás con tiempo los meses difíciles.',
      'plata dinero alcanza alcance fin de mes caja flujo deudas deuda pagar cuentas liquidez ahogado justo gastos gasto harto queda finanzas',
      ['Plantilla de flujo de caja', 'recursos/flujo-de-caja/'], ['Taller Flujo de Caja', 'talleres/#numeros']],
    ['Postular a un fondo', 'Antes de escribir, revisa si tu proyecto calza con las bases.',
      'fondo fondos concursable concursables postular postulacion sercotec corfo fosis capital semilla abeja financiamiento financiar subsidio bases proyecto formulacion formular licitacion',
      null, ['Taller Fondos Públicos', 'talleres/#vender'], ['Formulación de proyectos', 'pro-gestion/']],
    ['Partir con una idea', 'Conviértela en un problema concreto, un cliente y una primera prueba.',
      'idea ideas partir empezar comenzar emprender emprendimiento negocio nuevo quiero poner montar independizarme renunciar oportunidad',
      ['Canvas para imprimir', 'recursos/descargas/canvas-para-imprimir.pdf'], ['Taller Ideas de Negocio', 'talleres/#partir']],
    ['Ordenar tu modelo de negocio', 'Mira en una sola lámina a quién le vendes, qué ofreces y cómo ganas.',
      'modelo negocio negocios canvas lienzo propuesta valor segmento clientes bloques osterwalder',
      ['Canvas para imprimir', 'recursos/descargas/canvas-para-imprimir.pdf'], ['Taller de Modelos de Negocio', 'talleres/#planificar']],
    ['Armar un plan de negocios', 'Ordena mercado, operación, ventas y números con tu propio proyecto.',
      'plan negocios plan de negocios banco inversionista presentar proyecto mostrar socio credito',
      ['Canvas para imprimir', 'recursos/descargas/canvas-para-imprimir.pdf'], ['Taller Plan de Negocios', 'talleres/#partir'], ['Plan de negocios', 'pro-gestion/']],
    ['Conseguir más clientes', 'Define a quién le hablas y cómo llevas una conversación hasta la venta.',
      'vender vendo ventas mas clientes clientela marketing publicidad redes sociales instagram facebook tiktok seguidores publicar contenido nadie compra pocas ventas bajaron difusion marca conocer',
      ['Autodiagnóstico', 'autodiagnostico/'], ['Taller Marketing Digital', 'talleres/#vender']],
    ['Tener una página web o tienda', 'Un sitio que se vea bien en el celular y te traiga contactos o ventas.',
      'pagina web sitio internet online linea tienda ecommerce e-commerce landing carrito vender por internet dominio aparecer google catalogo',
      null, null, ['Soluciones digitales', 'digital/']],
    ['Dejar de repetir tareas', 'Elige una tarea que te quite tiempo y partimos con una versión pequeña.',
      'automatizar automatizacion automatico repetir repetitivo repetitivas tareas tarea manual planilla planillas excel copiar pegar tiempo pierdo horas papeleo informe reportes panel dashboard',
      ['Elegir tu primera tarea', 'recursos/ia-para-tu-negocio/'], ['Taller de IA', 'talleres/'], ['Soluciones digitales', 'digital/']],
    ['Usar inteligencia artificial', 'Parte por un problema de tu negocio, no por la herramienta.',
      'ia inteligencia artificial chatgpt gpt gemini claude copilot prompt prompts aprender usar herramientas tecnologia digital digitalizar',
      ['Artículo con ejemplos', 'recursos/ia-para-tu-negocio/'], ['Taller de IA', 'talleres/']],
    ['Tener un asistente que responda', 'Un agente sigue tus reglas, usa tus documentos y pide confirmación.',
      'agente agentes chatbot bot asistente whatsapp responder respuestas mensajes atencion cliente automatica fuera de horario agendar contestar',
      ['Conocer a Ema', 'proyectos/ema-system/'], null, ['Soluciones digitales', 'digital/']],
    ['Hacer crecer tu negocio', 'Antes de invertir más, decide dónde crecer y revisa si tus números lo aguantan.',
      'crecer crecimiento escalar expandir expansion agrandar ampliar sucursal local segundo siguiente nivel aumentar demanda contratar gente equipo exportar',
      ['Plantilla de flujo de caja', 'recursos/flujo-de-caja/'], ['Taller Estrategia de Negocios', 'talleres/#planificar'], ['Consultoría para pymes', 'pro-gestion/']],
    ['Definir metas y medirlas', 'Pocas metas, con responsable, fecha y un número para revisar.',
      'meta metas objetivo objetivos planificacion planificar estrategia estrategica estrategico indicador indicadores kpi cuadro mando integral medir rumbo direccion',
      ['Autodiagnóstico', 'autodiagnostico/'], ['Taller Planificación Estratégica', 'talleres/#planificar'], ['Consultoría para pymes', 'pro-gestion/']],
    ['Ordenar el trabajo de cada día', 'Vemos qué se repite, quién lo hace y qué se puede simplificar.',
      'desorden desordenado ordenar orden organizar organizado procesos proceso funciones roles caos todo depende de mi trabajadores personal delegar tareas escritas',
      ['Autodiagnóstico', 'autodiagnostico/'], null, ['Consultoría para pymes', 'pro-gestion/']],
    ['Vender en ferias y eventos', 'Elige un producto protagonista, ordena el espacio y prepara tu guion.',
      'feria ferias stand stands evento eventos puesto exposicion expo vitrina mostrador',
      ['Calculadora de precios', 'recursos/cuanto-cobrar/'], ['Taller de Stands Comerciales', 'talleres/#vender']],
    ['Formalizar tu negocio', 'Revisamos qué trámite va primero según lo que haces.',
      'formalizar formalizacion legal legalizar inicio actividades sii empresa crear spa eirl rut patente municipal comercial sanitaria resolucion seremi permiso permisos papeles tramite tramites boleta factura contador contabilidad impuestos',
      null, ['Taller Emprendimiento', 'talleres/#partir'], ['Trámites de Pro Gestión', 'pro-gestion/']],
    ['Registrar tu marca', 'Antes de pagar la solicitud conviene revisar si el nombre está disponible.',
      'marca registrar registro nombre logo inapi copiar patente invento propiedad',
      null, null, ['Registro de marca', 'pro-gestion/']],
    ['Contratar un taller o relator', 'Cuéntame quiénes participan, la comuna y la fecha que tienes en mente.',
      'taller talleres relator relatoria capacitacion capacitar curso charla municipalidad municipio otec universidad instituto institucion programa usuarios participantes contratar fomento productivo',
      ['Ficha de talleres en PDF', 'talleres/'], null],
    ['Tener un mentor', 'Revisamos tu caso por etapas y terminas con un plan de acción.',
      'mentor mentoria acompanamiento acompanar guia consejo asesoria asesor orientar apoyo solo sola',
      ['Autodiagnóstico', 'autodiagnostico/'], null, ['Reservar 30 minutos', 'https://calendar.app.google/bbJz2wiqFJggZBwE7']],
    ['Vender más rápido y cuadrar la caja', 'Un punto de venta para almacén o cafetería, con y sin internet. Está en etapa piloto.',
      'pos tpv caja registradora punto de venta cuadrar cuadra cierre vuelto almacen minimarket cafeteria cafe restaurante restorant mesas comandas fiado cuaderno codigo barras lector escanear boleta',
      ['Pro Gestión Almacén', 'proyectos/pro-gestion-almacen/'], ['Pro Gestión Café', 'proyectos/pro-gestion-cafe/']],
    ['Ver proyectos en video', 'Mira cómo funcionan antes de escribirme. Ninguno dura más de un minuto.',
      'proyecto proyectos video videos portafolio ejemplo ejemplos demo demostracion funcionando trabajos',
      ['Ver los proyectos', 'proyectos/'], null, ['Soluciones digitales', 'digital/']],
    ['Controlar tu inventario', 'Saber qué tienes, dónde está y cuándo reponer.',
      'inventario stock bodega mercaderia productos falta faltan quiebre reponer vencidos control existencias',
      ['Ver Trazia', 'proyectos/trazia/'], null, ['Soluciones digitales', 'digital/']],
    ['Innovar en lo que ya haces', 'Busca una oportunidad cerca y pruébala en pequeño antes de invertir.',
      'innovar innovacion renovar renovarse creatividad distinto diferenciar diferenciarme competencia estancado aburrido mejorar producto nuevo servicio',
      ['Canvas para imprimir', 'recursos/descargas/canvas-para-imprimir.pdf'], ['Taller de Innovación', 'talleres/#planificar']],
    ['Saber por dónde partir', 'Diez preguntas te muestran qué conviene atender primero.',
      'no se por donde partir perdido perdida confundido ayuda diagnostico revisar evaluar mal negocio problema problemas todo',
      ['Autodiagnóstico', 'autodiagnostico/'], null, ['Reservar 30 minutos', 'https://calendar.app.google/bbJz2wiqFJggZBwE7']]
  ];
  const VACIAS = new Set('a al algo ante como con cual cuando cuanto cuantos de del desde donde el ella en entre es esa ese eso esta este esto estoy fue ha hacer hago hay he la las le les lo los me mi mis mucho muy necesito no nos o para pero poco por porque puedo que quiero se ser si sin sobre son soy su sus tan te tengo ti tiene toda todas todos tu un una uno unos y ya yo gustaria favor hola marcelo'.split(' '));
  const normal = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const raiz = t => {
    const p = normal(t);
    if (VACIAS.has(p) || (p.length < 3 && p !== 'ia')) return null;
    return p.length > 5 ? p.replace(/(ciones|cion)$/, 'c').replace(/(es|s)$/, '') : p.replace(/s$/, '');
  };
  const buscador = new MiniSearch({ fields: ['titulo', 'frases'], processTerm: raiz });
  buscador.addAll(N.map((n, id) => ({ id, titulo: n[0], frases: n[2] })));
  const buscar = q => buscador.search(q, { boost: { titulo: 1.4 }, prefix: t => t.length > 4, fuzzy: t => t.length > 5 ? 0.2 : false })
    .filter((r, i, l) => r.score > 1.55 && r.score > l[0].score * 0.55).slice(0, 2).map(r => ({ ...r, n: N[r.id] }));
  window.orientar = buscar;

  const $ = i => document.getElementById(i), caja = $('o-respuesta');
  if (caja) {
    const crear = (t, texto, clase) => { const e = document.createElement(t); if (texto) e.textContent = texto; if (clase) e.className = clase; return e; };
    const enlace = (texto, url, clase) => { const a = crear('a', texto, clase); a.href = /^https/.test(url) ? url : S + url; if (S || /^https/.test(url)) { a.target = '_blank'; a.rel = 'noopener'; } return a; };
    const wa = q => 'https://wa.me/56910213406?text=' + encodeURIComponent(q ? `Hola Marcelo, necesito ayuda con esto: ${q}` : 'Hola Marcelo, vi tu página y necesito ');
    const mostrar = ver => {
      const q = $('o-texto').value.trim().slice(0, 300);
      if (!q) { caja.replaceChildren(); return; }
      const rs = ver ? ver.map(t => ({ n: N.find(n => n[0] === t) })) : buscar(q), partes = [];
      for (const { n: [titulo, texto, , solo, taller, juntos] } of rs) {
        const art = crear('article'), dl = crear('dl');
        art.append(crear('h3', titulo), crear('p', texto));
        for (const [etiqueta, x] of [['Hazlo tú', solo], ['Apréndelo', taller], ['Hagámoslo juntos', juntos ?? ['Escríbeme por WhatsApp', wa(q)]]]) {
          if (!x) continue;
          const d = crear('div'), dd = crear('dd'); dd.append(enlace(x[0], x[1])); d.append(crear('dt', etiqueta), dd); dl.append(d);
        }
        art.append(dl); partes.push(art);
      }
      if (!rs.length) partes.push(crear('p', 'Eso prefiero verlo contigo. Mándame lo que escribiste y te digo si te puedo ayudar.'));
      const p = crear('p', '', 'acciones'); p.append(enlace(rs.length ? '¿No era eso? Escríbeme' : 'Mandárselo a Marcelo', wa(q), rs.length ? '' : 'boton oscuro')); partes.push(p);
      caja.replaceChildren(...partes);
    };
    let espera;
    $('o-texto').addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(() => mostrar(), 350); });
    $('o-form').addEventListener('submit', e => { e.preventDefault(); clearTimeout(espera); mostrar(); });
    document.querySelectorAll('[data-frase]').forEach(b => b.addEventListener('click', () => { clearTimeout(espera); $('o-texto').value = b.dataset.frase; mostrar(b.dataset.ver?.split('|')); }));
  }
}
