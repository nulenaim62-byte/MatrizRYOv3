// Sistema de Gestión de Riesgos y Oportunidades - DigoN
const riskData = { procesos: [], riesgos: [], controles: [], evaluaciones: [] };

// Datos precargados de DigoN
const datosPrecargadosDigoN = {
    infoOrganizacion: {
        nombre: "DigoN",
        eslogan: "🛡️ Defensas naturales en cada mordida",
        sector: "Pyme - Sector Alimenticio Natural",
        ubicacion: "Medellín, Colombia",
        fundacion: "2023",
        empleados: "20",
        responsable: "Gerente General - DigoN"
    },
    procesos: [
        {
            id: "proc001",
            nombre: "Producción y Control de Calidad",
            justificacion: "Es el proceso central de DigoN que garantiza la elaboración de gomitas naturales con los más altos estándares. Incluye preparación de mezclas, control de temperatura, moldeado, refrigeración y empaque. La calidad del producto final depende directamente de este proceso, impactando la satisfacción del cliente y la reputación de la marca.",
            fecha: new Date().toISOString()
        },
        {
            id: "proc002",
            nombre: "Abastecimiento y Compras",
            justificacion: "Proceso crítico que asegura el suministro constante de materias primas naturales (miel, limón, jengibre, ajo, cebolla, frutas) y empaques biodegradables. La selección de proveedores locales y el control de inventarios son fundamentales para mantener la continuidad operativa y el compromiso con la sostenibilidad.",
            fecha: new Date().toISOString()
        },
        {
            id: "proc003",
            nombre: "Comercialización y Ventas",
            justificacion: "Proceso clave para el crecimiento y posicionamiento de DigoN en el mercado. Incluye gestión de puntos de venta, marketing digital, redes sociales, ferias saludables y alianzas comerciales. Es fundamental para alcanzar la visión de ser líder en Latinoamérica para 2030.",
            fecha: new Date().toISOString()
        }
    ],
    riesgos: [
        {
            id: "risk001",
            procesoId: "proc001",
            tipo: "riesgo",
            descripcion: "Contaminación microbiológica durante el proceso de producción que afecte la calidad e inocuidad de las gomitas",
            causas: "Falta de higiene en equipos, manipulación inadecuada por personal, control de temperatura insuficiente, contaminación cruzada en áreas de producción, o uso de materias primas contaminadas",
            consecuencias: "Retiro de productos del mercado, intoxicaciones alimentarias en consumidores, pérdida de confianza en la marca, sanciones del INVIMA, demandas legales, cierre temporal de operaciones y daño irreparable a la reputación de DigoN",
            fecha: new Date().toISOString()
        },
        {
            id: "risk002",
            procesoId: "proc001",
            tipo: "oportunidad",
            descripcion: "Certificación en Buenas Prácticas de Manufactura (BPM) e ISO 22000 que diferencie a DigoN en el mercado",
            causas: "Implementación exitosa de sistemas de gestión de calidad, inversión en capacitación del personal, mejora continua de procesos, auditorías internas efectivas y compromiso de la dirección con la excelencia",
            consecuencias: "Mayor confianza de consumidores y distribuidores, acceso a nuevos mercados y canales premium, posibilidad de exportación, incremento en ventas, diferenciación competitiva y fortalecimiento de la imagen de marca profesional",
            fecha: new Date().toISOString()
        },
        {
            id: "risk003",
            procesoId: "proc002",
            tipo: "riesgo",
            descripcion: "Desabastecimiento de materias primas naturales clave (miel, jengibre, ajo) por fluctuaciones de precio o escasez estacional",
            causas: "Dependencia de pocos proveedores, variaciones climáticas que afecten cosechas, incremento súbito de demanda en el mercado, problemas logísticos de transporte, o falta de contratos a largo plazo con productores locales",
            consecuencias: "Interrupción de la producción, incumplimiento de pedidos a clientes, incremento de costos operativos, pérdida de ventas, necesidad de buscar proveedores alternativos de menor calidad, y afectación de la promesa de valor de productos 100% naturales",
            fecha: new Date().toISOString()
        },
        {
            id: "risk004",
            procesoId: "proc002",
            tipo: "oportunidad",
            descripcion: "Alianzas estratégicas con cooperativas de productores locales para asegurar suministro sostenible y fortalecer la cadena de valor",
            causas: "Compromiso de DigoN con la sostenibilidad, interés de productores locales en canales de comercialización estables, programas gubernamentales de apoyo al agro, tendencia de consumo responsable y economía circular",
            consecuencias: "Garantía de suministro a precios estables, mejora en la trazabilidad de ingredientes, fortalecimiento de la historia de marca sostenible, reducción de huella de carbono, apoyo a comunidades locales, y posibilidad de marketing basado en impacto social positivo",
            fecha: new Date().toISOString()
        },
        {
            id: "risk005",
            procesoId: "proc003",
            tipo: "riesgo",
            descripcion: "Baja penetración de mercado y reconocimiento de marca frente a competidores establecidos en el sector de suplementos",
            causas: "Presupuesto limitado de marketing, bajo reconocimiento de marca nueva (2023), competencia de grandes empresas farmacéuticas y de suplementos, dificultad para acceder a canales de distribución masivos, y dependencia alta del marketing digital",
            consecuencias: "Ventas por debajo de proyecciones, dificultad para alcanzar punto de equilibrio, problemas de flujo de caja, imposibilidad de crecer y escalar operaciones, pérdida de inversión inicial, y riesgo de cierre del negocio antes de consolidarse",
            fecha: new Date().toISOString()
        },
        {
            id: "risk006",
            procesoId: "proc003",
            tipo: "oportunidad",
            descripcion: "Expansión a mercados digitales y e-commerce aprovechando la tendencia creciente de consumo saludable post-pandemia",
            causas: "Aumento de compras online de productos de salud, mayor conciencia sobre inmunidad y bienestar, crecimiento de marketplaces especializados en productos naturales, influencers de vida saludable, y facilidad de segmentación digital",
            consecuencias: "Acceso a mercados nacionales e internacionales sin inversión en puntos físicos, reducción de costos de distribución, escalabilidad rápida del negocio, recopilación de datos de clientes para marketing personalizado, y posicionamiento como marca digital innovadora en el sector natural",
            fecha: new Date().toISOString()
        }
    ],
    evaluaciones: [
        {
            id: "eval001",
            riesgoId: "risk001",
            probabilidadBruta: 3,
            impactoBruto: 3,
            nivelBruto: "Alto",
            colorBruto: "rojo",
            valorBruto: 9,
            fecha: new Date().toISOString()
        },
        {
            id: "eval002",
            riesgoId: "risk002",
            probabilidadBruta: 3,
            impactoBruto: 3,
            nivelBruto: "Alta",
            colorBruto: "naranja",
            valorBruto: 9,
            fecha: new Date().toISOString()
        },
        {
            id: "eval003",
            riesgoId: "risk003",
            probabilidadBruta: 4,
            impactoBruto: 2,
            nivelBruto: "Medio",
            colorBruto: "amarillo",
            valorBruto: 8,
            fecha: new Date().toISOString()
        },
        {
            id: "eval004",
            riesgoId: "risk004",
            probabilidadBruta: 3,
            impactoBruto: 3,
            nivelBruto: "Alta",
            colorBruto: "naranja",
            valorBruto: 9,
            fecha: new Date().toISOString()
        },
        {
            id: "eval005",
            riesgoId: "risk005",
            probabilidadBruta: 4,
            impactoBruto: 3,
            nivelBruto: "Alto",
            colorBruto: "rojo",
            valorBruto: 12,
            fecha: new Date().toISOString()
        },
        {
            id: "eval006",
            riesgoId: "risk006",
            probabilidadBruta: 5,
            impactoBruto: 3,
            nivelBruto: "Alta",
            colorBruto: "naranja",
            valorBruto: 15,
            fecha: new Date().toISOString()
        }
    ],
    controles: [
        {
            id: "ctrl001",
            riesgoId: "risk001",
            tipo: "preventivo",
            descripcion: "Implementación de Procedimientos Operativos Estandarizados de Saneamiento (POES) con protocolos de limpieza y desinfección de equipos, superficies y utensilios antes, durante y después de la producción",
            responsable: "Jefe de Producción",
            evidencia: "Registros diarios de limpieza y desinfección, listas de verificación firmadas, fotografías de áreas limpias, certificados de capacitación del personal en higiene alimentaria",
            fecha: new Date().toISOString()
        },
        {
            id: "ctrl002",
            riesgoId: "risk001",
            tipo: "detectivo",
            descripcion: "Análisis microbiológicos periódicos de producto terminado y superficies de contacto realizados por laboratorio externo certificado cada 15 días",
            responsable: "Coordinador de Calidad",
            evidencia: "Informes de laboratorio con resultados de análisis microbiológicos, certificados de acreditación del laboratorio, plan de muestreo documentado, acciones correctivas ante resultados no conformes",
            fecha: new Date().toISOString()
        },
        {
            id: "ctrl003",
            riesgoId: "risk001",
            tipo: "correctivo",
            descripcion: "Plan de retiro de producto del mercado con trazabilidad completa de lotes y protocolo de comunicación a clientes y autoridades sanitarias en caso de detección de contaminación",
            responsable: "Gerente General",
            evidencia: "Procedimiento documentado de retiro de producto, sistema de trazabilidad de lotes implementado, simulacros de retiro realizados, contactos actualizados de clientes y distribuidores",
            fecha: new Date().toISOString()
        },
        {
            id: "ctrl004",
            riesgoId: "risk003",
            tipo: "preventivo",
            descripcion: "Contratos de suministro a 6 meses con al menos 3 proveedores alternativos por cada materia prima crítica, incluyendo cláusulas de precio y volumen garantizado",
            responsable: "Coordinador de Compras",
            evidencia: "Contratos firmados con proveedores, base de datos actualizada de proveedores alternativos calificados, evaluaciones de proveedores, actas de negociación",
            fecha: new Date().toISOString()
        },
        {
            id: "ctrl005",
            riesgoId: "risk003",
            tipo: "preventivo",
            descripcion: "Mantenimiento de stock de seguridad equivalente a 30 días de producción para materias primas críticas con control de rotación FIFO",
            responsable: "Coordinador de Compras",
            evidencia: "Reportes de inventario mensual, kardex de materias primas, alertas automáticas de punto de reorden, auditorías de inventario físico vs sistema",
            fecha: new Date().toISOString()
        },
        {
            id: "ctrl006",
            riesgoId: "risk005",
            tipo: "preventivo",
            descripcion: "Plan de marketing digital 360° con presencia activa en Instagram, Facebook, TikTok y WhatsApp Business, incluyendo contenido educativo sobre beneficios de ingredientes naturales y testimonios de clientes",
            responsable: "Director Comercial",
            evidencia: "Calendario de contenidos mensual, métricas de engagement y alcance, número de seguidores y crecimiento, conversiones de redes a ventas, inversión publicitaria y ROI",
            fecha: new Date().toISOString()
        },
        {
            id: "ctrl007",
            riesgoId: "risk005",
            tipo: "preventivo",
            descripcion: "Alianzas estratégicas con tiendas naturistas, gimnasios, farmacias independientes y participación en ferias de salud y bienestar para aumentar visibilidad de marca",
            responsable: "Director Comercial",
            evidencia: "Contratos de distribución firmados, listado de puntos de venta activos, fotografías de producto en exhibición, reportes de ventas por canal, cronograma de ferias y eventos",
            fecha: new Date().toISOString()
        },
        {
            id: "ctrl008",
            riesgoId: "risk002",
            tipo: "preventivo",
            descripcion: "Elaborar un plan de proyecto para la certificación BPM, incluyendo diagnóstico inicial, asignación de recursos y cronograma de implementación.",
            responsable: "Coordinador de Calidad",
            evidencia: "Documento del plan de proyecto aprobado, cronograma en MS Project, acta de reunión de inicio.",
            fecha: new Date().toISOString()
        },
        {
            id: "ctrl009",
            riesgoId: "risk002",
            tipo: "preventivo",
            descripcion: "Capacitar a todo el personal operativo en los principios de las Buenas Prácticas de Manufactura (BPM).",
            responsable: "Jefe de Producción",
            evidencia: "Registros de asistencia a capacitación, certificados de participación, material de capacitación.",
            fecha: new Date().toISOString()
        },
        {
            id: "ctrl010",
            riesgoId: "risk004",
            tipo: "preventivo",
            descripcion: "Mapear y contactar al menos 3 cooperativas de productores de miel y jengibre en la región Caribe para presentar el modelo de negocio de DigoN.",
            responsable: "Coordinador de Compras",
            evidencia: "Listado de cooperativas contactadas, correos electrónicos o minutas de reunión, presentación del modelo de negocio.",
            fecha: new Date().toISOString()
        },
        {
            id: "ctrl011",
            riesgoId: "risk006",
            tipo: "preventivo",
            descripcion: "Realizar un estudio de mercado para seleccionar la plataforma de e-commerce más adecuada (Shopify, WooCommerce, etc.) y definir la estrategia de precios y logística.",
            responsable: "Director Comercial",
            evidencia: "Documento de análisis comparativo de plataformas, estrategia de precios y logística definida.",
            fecha: new Date().toISOString()
        },
        {
            id: "ctrl012",
            riesgoId: "risk006",
            tipo: "preventivo",
            descripcion: "Lanzar una campaña de marketing digital en redes sociales (Instagram/Facebook) para anunciar la nueva tienda online, con un cupón de descuento para las primeras 100 compras.",
            responsable: "Director Comercial",
            evidencia: "Capturas de pantalla de la campaña activa, informe de rendimiento de la campaña (alcance, clics), código del cupón de descuento.",
            fecha: new Date().toISOString()
        }
    ]
};

function initializeData() {
    const stored = localStorage.getItem('riskManagementData');
    if (stored) {
        Object.assign(riskData, JSON.parse(stored));
    } else {
        // Cargar datos precargados de DigoN si no hay datos previos
        Object.assign(riskData, datosPrecargadosDigoN);
        saveData();
        
        // Guardar información de organización
        localStorage.setItem('infoOrganizacion', JSON.stringify(datosPrecargadosDigoN.infoOrganizacion));
    }
}

function saveData() {
    localStorage.setItem('riskManagementData', JSON.stringify(riskData));
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

const criteriosProbabilidad = [
    { nivel: 1, nombre: 'Muy Bajo', descripcion: 'Puede ocurrir en circunstancias excepcionales (< 5%)' },
    { nivel: 2, nombre: 'Bajo', descripcion: 'Puede ocurrir en algún momento (5-25%)' },
    { nivel: 3, nombre: 'Medio', descripcion: 'Puede ocurrir en varias ocasiones (25-50%)' },
    { nivel: 4, nombre: 'Alto', descripcion: 'Probablemente ocurra (50-75%)' },
    { nivel: 5, nombre: 'Muy Alto', descripcion: 'Se espera que ocurra (> 75%)' }
];

const criteriosImpacto = [
    { nivel: 1, nombre: 'Insignificante', descripcion: 'Impacto mínimo' },
    { nivel: 2, nombre: 'Menor', descripcion: 'Pérdidas controlables' },
    { nivel: 3, nombre: 'Moderado', descripcion: 'Requiere atención' },
    { nivel: 4, nombre: 'Mayor', descripcion: 'Afecta objetivos clave' },
    { nivel: 5, nombre: 'Catastrófico', descripcion: 'Amenaza continuidad' }
];

// Matrices de valoración según imagen
const matrizRiesgo = {
    1: { 1: 1, 2: 2, 3: 3 },
    3: { 1: 3, 2: 6, 3: 9 },
    5: { 1: 5, 2: 10, 3: 15 }
};

const matrizOportunidad = {
    3: { 1: 3, 3: 9 },
    5: { 1: 5, 3: 15 }
};

function calcularNivelRiesgo(probabilidad, impacto, tipo = 'riesgo') {
    let valor;

    if (tipo === 'oportunidad') {
        // Oportunidades: usar matriz específica para obtener un valor de referencia
        const probAjustada = probabilidad <= 3 ? 3 : 5;
        const impAjustado = impacto <= 2 ? 1 : 3;
        valor = matrizOportunidad[probAjustada]?.[impAjustado] || (probabilidad * impacto);
    } else {
        // Riesgos: usar matriz específica 1/3/5 x 1/2/3 para aproximar
        let probAjustada = probabilidad;
        if (probabilidad === 2) probAjustada = 1;
        else if (probabilidad === 4) probAjustada = 3;

        let impAjustado = impacto;
        if (impacto >= 4) impAjustado = 3; // 4 y 5 mapean a 3 en la matriz

        valor = matrizRiesgo[probAjustada]?.[impAjustado] || (probabilidad * impacto);
    }

    // Clasificación unificada (1–4 Bajo, 5–9 Medio, 10–16 Alto, 17–25 Extremo)
    if (valor <= 4) return { nivel: 'Bajo', clase: 'bajo', color: 'verde' };
    if (valor <= 9) return { nivel: 'Medio', clase: 'medio', color: 'amarillo' };
    if (valor <= 16) return { nivel: 'Alto', clase: 'alto', color: 'naranja' };
    return { nivel: 'Extremo', clase: 'extremo', color: 'rojo' };
}

function agregarProceso() {
    const nombre = document.getElementById('nombreProceso').value.trim();
    const justificacion = document.getElementById('justificacionProceso').value.trim();
    if (!nombre || !justificacion) { alert('Complete todos los campos'); return; }
    riskData.procesos.push({ id: generateId(), nombre, justificacion, fecha: new Date().toISOString() });
    saveData();
    document.getElementById('nombreProceso').value = '';
    document.getElementById('justificacionProceso').value = '';
    mostrarProcesos();
}

function mostrarProcesos() {
    const tbody = document.getElementById('procesosTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    riskData.procesos.forEach((proceso, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${index + 1}</td><td>${proceso.nombre}</td><td>${proceso.justificacion}</td>
            <td><button class="btn btn-danger" onclick="eliminarProceso('${proceso.id}')">Eliminar</button></td>`;
        tbody.appendChild(tr);
    });
}

function eliminarProceso(id) {
    if (confirm('¿Eliminar proceso?')) {
        riskData.procesos = riskData.procesos.filter(p => p.id !== id);
        saveData(); mostrarProcesos();
    }
}

function agregarRiesgo() {
    const procesoId = document.getElementById('procesoSelect').value;
    const tipo = document.getElementById('tipoRiesgo').value;
    const descripcion = document.getElementById('descripcionRiesgo').value.trim();
    const causas = document.getElementById('causasRiesgo').value.trim();
    const consecuencias = document.getElementById('consecuenciasRiesgo').value.trim();
    if (!procesoId || !descripcion || !causas || !consecuencias) { alert('Complete todos los campos'); return; }
    riskData.riesgos.push({ id: generateId(), procesoId, tipo, descripcion, causas, consecuencias, fecha: new Date().toISOString() });
    saveData();
    document.getElementById('descripcionRiesgo').value = '';
    document.getElementById('causasRiesgo').value = '';
    document.getElementById('consecuenciasRiesgo').value = '';
    mostrarRiesgos();
}

function agregarRiesgoModal() {
    agregarRiesgo();
    const descripcion = document.getElementById('descripcionRiesgo').value.trim();
    if (descripcion === '') { // Si se guardó correctamente, los campos estarán vacíos
        closeModal('modalRiesgo');
        cargarSelectRiesgos(); // Actualizar los selects
    }
}

function mostrarRiesgos() {
    const tbody = document.getElementById('riesgosTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    riskData.riesgos.forEach((riesgo, index) => {
        const proceso = riskData.procesos.find(p => p.id === riesgo.procesoId);
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${index + 1}</td><td>${proceso ? proceso.nombre : 'N/A'}</td>
            <td><span class="risk-level-${riesgo.tipo === 'riesgo' ? 'alto' : 'bajo'}">${riesgo.tipo.toUpperCase()}</span></td>
            <td>${riesgo.descripcion}</td><td>${riesgo.causas}</td><td>${riesgo.consecuencias}</td>
            <td><button class="btn btn-danger" onclick="eliminarRiesgo('${riesgo.id}')">Eliminar</button></td>`;
        tbody.appendChild(tr);
    });
}

function eliminarRiesgo(id) {
    if (confirm('¿Eliminar riesgo?')) {
        riskData.riesgos = riskData.riesgos.filter(r => r.id !== id);
        saveData(); mostrarRiesgos();
    }
}

function cargarSelectProcesos() {
    const select = document.getElementById('procesoSelect');
    if (!select) return;
    select.innerHTML = '<option value="">Seleccione un proceso</option>';
    riskData.procesos.forEach(proceso => {
        const option = document.createElement('option');
        option.value = proceso.id;
        option.textContent = proceso.nombre;
        select.appendChild(option);
    });
}

function cargarSelectRiesgos() {
    const select = document.getElementById('riesgoSelect');
    if (!select) return;
    select.innerHTML = '<option value="">Seleccione un riesgo/oportunidad</option>';
    riskData.riesgos.forEach(riesgo => {
        const proceso = riskData.procesos.find(p => p.id === riesgo.procesoId);
        const tipoLabel = riesgo.tipo === 'riesgo' ? '🔴 Riesgo' : '🟢 Oportunidad';
        const option = document.createElement('option');
        option.value = riesgo.id;
        option.textContent = `${tipoLabel} - ${proceso ? proceso.nombre : 'N/A'} - ${riesgo.descripcion.substring(0, 40)}...`;
        select.appendChild(option);
    });
}

function agregarEvaluacion() {
    const riesgoId = document.getElementById('riesgoSelect').value;
    const probabilidadBruta = parseInt(document.getElementById('probabilidadBruta').value);
    const impactoBruto = parseInt(document.getElementById('impactoBruto').value);
    if (!riesgoId || !probabilidadBruta || !impactoBruto) { alert('Complete todos los campos'); return; }
    
    // Obtener el tipo de riesgo/oportunidad
    const riesgo = riskData.riesgos.find(r => r.id === riesgoId);
    const tipoRiesgo = riesgo ? riesgo.tipo : 'riesgo';
    
    const nivelBruto = calcularNivelRiesgo(probabilidadBruta, impactoBruto, tipoRiesgo);
    const evaluacion = { 
        id: generateId(), 
        riesgoId, 
        probabilidadBruta, 
        impactoBruto, 
        nivelBruto: nivelBruto.nivel,
        claseBruto: nivelBruto.clase,
        colorBruto: nivelBruto.color,
        valorBruto: probabilidadBruta * impactoBruto, 
        fecha: new Date().toISOString() 
    };
    const existingIndex = riskData.evaluaciones.findIndex(e => e.riesgoId === riesgoId);
    if (existingIndex >= 0) riskData.evaluaciones[existingIndex] = evaluacion;
    else riskData.evaluaciones.push(evaluacion);
    saveData(); mostrarEvaluaciones();
}

function agregarEvaluacionModal() {
    const riesgoId = document.getElementById('riesgoSelect').value;
    const probabilidadBruta = document.getElementById('probabilidadBruta').value;
    const impactoBruto = document.getElementById('impactoBruto').value;
    
    agregarEvaluacion();
    
    // Si se guardó correctamente, cerrar el modal y resetear campos
    if (riesgoId && probabilidadBruta && impactoBruto) {
        closeModal('modalEvaluacion');
        document.getElementById('riesgoSelect').value = '';
        document.getElementById('probabilidadBruta').value = '';
        document.getElementById('impactoBruto').value = '';
    }
}

function mostrarEvaluaciones() {
    const tbody = document.getElementById('evaluacionesTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    riskData.evaluaciones.forEach((evaluacion, index) => {
        const riesgo = riskData.riesgos.find(r => r.id === evaluacion.riesgoId);
        const proceso = riesgo ? riskData.procesos.find(p => p.id === riesgo.procesoId) : null;
        const tipoLabel = riesgo ? (riesgo.tipo === 'riesgo' ? '🔴 Riesgo' : '🟢 Oportunidad') : 'N/A';
        const tr = document.createElement('tr');
        const nivelCalc = riesgo ? calcularNivelRiesgo(evaluacion.probabilidadBruta, evaluacion.impactoBruto, riesgo.tipo) : {clase:'bajo',nivel:'N/A'};
        tr.innerHTML = `<td>${index + 1}</td><td>${proceso ? proceso.nombre : 'N/A'}</td>
            <td><span class="${riesgo && riesgo.tipo === 'riesgo' ? 'tag-riesgo' : 'tag-oportunidad'}">${tipoLabel}</span></td>
            <td>${riesgo ? riesgo.descripcion : 'N/A'}</td>
            <td>${evaluacion.probabilidadBruta}</td><td>${evaluacion.impactoBruto}</td><td>${evaluacion.valorBruto}</td>
            <td><span class="risk-level-${nivelCalc.clase}">${nivelCalc.nivel}</span></td>
            <td><button class="btn btn-danger" onclick="eliminarEvaluacion('${evaluacion.id}')">Eliminar</button></td>`;
        tbody.appendChild(tr);
    });
}

function eliminarEvaluacion(id) {
    if (confirm('¿Eliminar evaluación?')) {
        riskData.evaluaciones = riskData.evaluaciones.filter(e => e.id !== id);
        saveData(); mostrarEvaluaciones();
    }
}

function agregarControl() {
    const riesgoId = document.getElementById('riesgoSelectControl').value;
    const tipoControl = document.getElementById('tipoControl').value;
    const descripcionControl = document.getElementById('descripcionControl').value.trim();
    const responsable = document.getElementById('responsableControl').value.trim();
    const evidencia = document.getElementById('evidenciaControl').value.trim();
    if (!riesgoId || !descripcionControl || !responsable || !evidencia) { alert('Complete todos los campos'); return; }
    riskData.controles.push({ id: generateId(), riesgoId, tipo: tipoControl, descripcion: descripcionControl, 
        responsable, evidencia, fecha: new Date().toISOString() });
    saveData();
    document.getElementById('descripcionControl').value = '';
    document.getElementById('responsableControl').value = '';
    document.getElementById('evidenciaControl').value = '';
    mostrarControles();
}

function agregarControlModal() {
    agregarControl();
    const descripcionControl = document.getElementById('descripcionControl').value.trim();
    if (descripcionControl === '') { // Si se guardó correctamente, los campos estarán vacíos
        closeModal('modalControl');
    }
}

function mostrarControles() {
    const tbody = document.getElementById('controlesTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    riskData.controles.forEach((control, index) => {
        const riesgo = riskData.riesgos.find(r => r.id === control.riesgoId);
        const proceso = riesgo ? riskData.procesos.find(p => p.id === riesgo.procesoId) : null;
        const tipoRiesgoLabel = riesgo ? (riesgo.tipo === 'riesgo' ? '🔴 Riesgo' : '🟢 Oportunidad') : 'N/A';
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${index + 1}</td><td>${proceso ? proceso.nombre : 'N/A'}</td>
            <td><span class="${riesgo && riesgo.tipo === 'riesgo' ? 'tag-riesgo' : 'tag-oportunidad'}">${tipoRiesgoLabel}</span></td>
            <td>${riesgo ? riesgo.descripcion : 'N/A'}</td>
            <td><span class="risk-level-${control.tipo === 'preventivo' ? 'bajo' : 'medio'}">${control.tipo.toUpperCase()}</span></td>
            <td>${control.descripcion}</td><td>${control.responsable}</td><td>${control.evidencia}</td>
            <td><button class="btn btn-danger" onclick="eliminarControl('${control.id}')">Eliminar</button></td>`;
        tbody.appendChild(tr);
    });
}

function eliminarControl(id) {
    if (confirm('¿Eliminar control?')) {
        riskData.controles = riskData.controles.filter(c => c.id !== id);
        saveData(); mostrarControles();
    }
}

function mostrarCriteriosProbabilidad() {
    const container = document.getElementById('criteriosProbabilidadContainer');
    if (!container) return;
    container.innerHTML = '';
    criteriosProbabilidad.forEach(criterio => {
        const card = document.createElement('div');
        card.className = 'criteria-card';
        card.innerHTML = `<h3>Nivel ${criterio.nivel}: ${criterio.nombre}</h3><p>${criterio.descripcion}</p>`;
        container.appendChild(card);
    });
}

function mostrarCriteriosImpacto() {
    const container = document.getElementById('criteriosImpactoContainer');
    if (!container) return;
    container.innerHTML = '';
    criteriosImpacto.forEach(criterio => {
        const card = document.createElement('div');
        card.className = 'criteria-card';
        card.innerHTML = `<h3>Nivel ${criterio.nivel}: ${criterio.nombre}</h3><p>${criterio.descripcion}</p>`;
        container.appendChild(card);
    });
}

function generarMatrizFinal() {
    const container = document.getElementById('matrizFinalContainer');
    if (!container) return;
    container.innerHTML = '<h2>Matriz de Riesgos y Oportunidades Completa</h2>';
    const table = document.createElement('table');
    table.innerHTML = `<thead><tr><th>#</th><th>Proceso</th><th>Tipo</th><th>Descripción</th><th>Causas</th><th>Consecuencias</th>
        <th>Prob. Bruta</th><th>Imp. Bruto</th><th>Nivel Bruto</th><th>Controles</th><th>Prob. Residual</th>
        <th>Imp. Residual</th><th>Nivel Residual</th><th>Evidencias</th></tr></thead><tbody id="matrizFinalBody"></tbody>`;
    container.appendChild(table);
    const tbody = document.getElementById('matrizFinalBody');
    riskData.riesgos.forEach((riesgo, index) => {
        const proceso = riskData.procesos.find(p => p.id === riesgo.procesoId);
        const evaluacion = riskData.evaluaciones.find(e => e.riesgoId === riesgo.id);
        const controles = riskData.controles.filter(c => c.riesgoId === riesgo.id);
        const tipoLabel = riesgo.tipo === 'riesgo' ? '🔴 Riesgo' : '🟢 Oportunidad';
        let probResidual = 'N/A', impResidual = 'N/A', nivelResidual = 'N/A';
        if (evaluacion && controles.length > 0) {
            const reduccion = controles.length >= 2 ? 2 : 1;
            probResidual = Math.max(1, evaluacion.probabilidadBruta - reduccion);
            impResidual = Math.max(1, evaluacion.impactoBruto - reduccion);
            const nivelCalc = calcularNivelRiesgo(probResidual, impResidual, riesgo.tipo);
            nivelResidual = `<span class="risk-level-${nivelCalc.clase}">${nivelCalc.nivel}</span>`;
        }
        const controlesTexto = controles.map(c => c.descripcion).join('; ') || 'Sin controles';
        const evidenciasTexto = controles.map(c => c.evidencia).join('; ') || 'Sin evidencias';
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${index + 1}</td><td>${proceso ? proceso.nombre : 'N/A'}</td>
            <td><span class="risk-level-${riesgo.tipo === 'riesgo' ? 'alto' : 'bajo'}">${tipoLabel}</span></td>
            <td>${riesgo.descripcion}</td>
            <td>${riesgo.causas}</td><td>${riesgo.consecuencias}</td><td>${evaluacion ? evaluacion.probabilidadBruta : 'N/A'}</td>
            <td>${evaluacion ? evaluacion.impactoBruto : 'N/A'}</td>
            <td>${evaluacion ? `<span class="risk-level-${evaluacion.nivelBruto.toLowerCase()}">${evaluacion.nivelBruto}</span>` : 'N/A'}</td>
            <td>${controlesTexto}</td><td>${probResidual}</td><td>${impResidual}</td><td>${nivelResidual}</td><td>${evidenciasTexto}</td>`;
        tbody.appendChild(tr);
    });
    generarMatrizCalor(container);
}

// Escala de color tipo heatmap (verde -> amarillo -> rojo)
function hslToHex(h, s, l) {
    s /= 100; l /= 100;
    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    const toHex = x => Math.round(255 * x).toString(16).padStart(2, '0');
    return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function getHeatColor(value, min, max) {
    const t = Math.max(0, Math.min(1, (value - min) / (max - min)));
    // Interpolar H de 120 (verde) a 0 (rojo). S y L ajustadas para parecerse a la imagen.
    const h = 120 - 120 * t;
    const s = 85; // saturación alta
    const l = 70 - 25 * t; // más claro en bajo, más oscuro al alto
    return hslToHex(h, s, l);
}

function generarMatrizCalor(container, tipo = 'riesgo', dataset = 'bruto') {
    const matrizDiv = document.createElement('div');
    const tituloBase = tipo === 'oportunidad' ? 'Oportunidades' : 'Riesgos';
    const subtitulo = dataset === 'residual' ? ' Residuales' : ' Brutos';
    const titulo = `Matriz de Calor de ${tituloBase}${subtitulo}`;
    matrizDiv.innerHTML = `<h2 style="margin-top: 40px;">${titulo}</h2>`;
    const matrizGrid = document.createElement('div');
    matrizGrid.className = 'matrix-grid';

    // Construir conteos por celda segun evaluaciones
    const counts = new Map(); // clave `${prob}-${imp}` -> {count}
    const riesgosFiltrados = riskData.riesgos.filter(r => r.tipo === tipo);
    riesgosFiltrados.forEach(r => {
        const ev = riskData.evaluaciones.find(e => e.riesgoId === r.id);
        if (!ev) return;
        let p = ev.probabilidadBruta;
        let i = ev.impactoBruto;
        if (dataset === 'residual') {
            const controles = riskData.controles.filter(c => c.riesgoId === r.id);
            if (controles.length > 0) {
                const reduccion = controles.length >= 2 ? 2 : 1;
                p = Math.max(1, p - reduccion);
                i = Math.max(1, i - reduccion);
            }
        }
        if (tipo === 'oportunidad') {
            p = p <= 3 ? 3 : 5;
            i = i <= 2 ? 1 : 3;
        }
        const key = `${p}-${i}`;
        counts.set(key, (counts.get(key) || 0) + 1);
    });

    if (tipo === 'oportunidad') {
        // Encabezados: Impacto 1 y 3
        matrizGrid.innerHTML = `<div class="matrix-cell matrix-header"></div>
            <div class="matrix-cell matrix-header">1<br>${criteriosImpacto[0].nombre}</div>
            <div class="matrix-cell matrix-header">3<br>${criteriosImpacto[2].nombre}</div>`;
        // Filas: Probabilidad 5 y 3 (de arriba hacia abajo)
        [5,3].forEach(prob => {
            matrizGrid.innerHTML += `<div class="matrix-cell matrix-header">${prob}<br>${criteriosProbabilidad[prob-1].nombre}</div>`;
            [1,3].forEach(imp => {
                const valor = prob * imp;
                const color = getHeatColor(valor, 3, 15);
                const key = `${prob}-${imp}`;
                const count = counts.get(key) || 0;
                const dot = count > 0 ? `<span class=\"heat-dot\" data-tipo=\"${tipo}\">${count}</span>` : '';
                matrizGrid.innerHTML += `<div class=\"matrix-cell\" style=\"background:${color}\">${valor}${dot}</div>`;
            });
        });
    } else {
        // Riesgos 5x5
        matrizGrid.innerHTML = `<div class="matrix-cell matrix-header"></div>
            <div class="matrix-cell matrix-header">1<br>${criteriosImpacto[0].nombre}</div><div class="matrix-cell matrix-header">2<br>${criteriosImpacto[1].nombre}</div>
            <div class="matrix-cell matrix-header">3<br>${criteriosImpacto[2].nombre}</div><div class="matrix-cell matrix-header">4<br>${criteriosImpacto[3].nombre}</div>
            <div class="matrix-cell matrix-header">5<br>${criteriosImpacto[4].nombre}</div>`;
        for (let prob = 5; prob >= 1; prob--) {
            matrizGrid.innerHTML += `<div class="matrix-cell matrix-header">${prob}<br>${criteriosProbabilidad[prob-1].nombre}</div>`;
            for (let imp = 1; imp <= 5; imp++) {
                const valor = prob * imp;
                const color = getHeatColor(valor, 1, 25);
                const key = `${prob}-${imp}`;
                const count = counts.get(key) || 0;
                const dot = count > 0 ? `<span class=\"heat-dot\" data-tipo=\"${tipo}\">${count}</span>` : '';
                matrizGrid.innerHTML += `<div class=\"matrix-cell\" style=\"background:${color}\">${valor}${dot}</div>`;
            }
        }
    }

    matrizDiv.appendChild(matrizGrid);
    container.appendChild(matrizDiv);
}

function exportarPDF() {
    window.print();
}

function limpiarDatos() {
    if (confirm('¿Eliminar todos los datos? Esta acción no se puede deshacer.')) {
        localStorage.removeItem('riskManagementData');
        location.reload();
    }
}

// Función para exportar datos a JSON
function exportarDatosJSON() {
    // Obtener información de organización
    const infoOrg = localStorage.getItem('infoOrganizacion');
    const infoOrganizacion = infoOrg ? JSON.parse(infoOrg) : datosPrecargadosDigoN.infoOrganizacion;
    
    // Crear objeto con todos los datos
    const datosExportar = {
        infoOrganizacion: infoOrganizacion,
        procesos: riskData.procesos,
        riesgos: riskData.riesgos,
        evaluaciones: riskData.evaluaciones,
        controles: riskData.controles
    };
    
    // Convertir a JSON con formato legible
    const jsonString = JSON.stringify(datosExportar, null, 2);
    
    // Crear blob y descargar
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `digon-datos-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('✅ Datos exportados correctamente');
}

// Función para importar datos desde JSON
function importarDatosJSON() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        try {
            const text = await file.text();
            const datosImportados = JSON.parse(text);
            
            // Validar estructura
            if (!datosImportados.procesos || !datosImportados.riesgos) {
                alert('❌ Archivo JSON inválido');
                return;
            }
            
            // Confirmar importación
            if (confirm('¿Desea importar estos datos? Los datos actuales serán reemplazados.')) {
                // Asignar datos
                Object.assign(riskData, {
                    procesos: datosImportados.procesos || [],
                    riesgos: datosImportados.riesgos || [],
                    evaluaciones: datosImportados.evaluaciones || [],
                    controles: datosImportados.controles || []
                });
                
                // Guardar en localStorage
                saveData();
                
                if (datosImportados.infoOrganizacion) {
                    localStorage.setItem('infoOrganizacion', JSON.stringify(datosImportados.infoOrganizacion));
                }
                
                alert('✅ Datos importados correctamente');
                location.reload();
            }
        } catch (error) {
            alert('❌ Error al leer el archivo: ' + error.message);
        }
    };
    
    input.click();
}

function toggleFormSection(sectionId) {
    const content = document.getElementById(sectionId);
    const icon = document.getElementById(sectionId + 'Icon');
    
    if (content && icon) {
        content.classList.toggle('collapsed');
        icon.classList.toggle('collapsed');
    }
}
