/* ==========================================================================
   Hospital Veterinario San Lucas — Configuración Marca Blanca (White-Label)
   Edite este archivo para personalizar nombre, teléfonos, horarios,
   dirección, especialidades, equipo médico, planes y herramientas clínicas.
   ========================================================================== */

window.CLINIC_CONFIG = {
  brand: {
    name: 'Hospital Veterinario San Lucas',
    shortName: 'San Lucas',
    subtitle: 'Hospital Veterinario 24h',
    tagline: 'Atención veterinaria integral para perros y gatos: consulta general, odontología, diagnóstico digital y urgencias 24 horas.',
    foundedYear: 2016,
    sanitaryLicense: 'Licencia Sanitaria Veterinaria · Folio SLV-0482-2026',
    address: 'Av. de los Fresnos 248, Local 4',
    neighborhood: 'Col. Jardines del Parque',
    city: 'Ciudad de México',
    postalCode: '03100',
    phoneDisplay: '+52 55 4160 8820',
    phoneHref: 'tel:+525541608820',
    emergencyPhoneDisplay: '+52 55 4160 9911',
    emergencyPhoneHref: 'tel:+525541609911',
    whatsappNumber: '525541608820',
    email: 'citas@sanlucasvet.example',
    instagramHandle: '@sanlucasvet',
    mapUrl: 'https://www.openstreetmap.org/?mlat=19.3834&mlon=-99.1665#map=16/19.3834/-99.1665',
    currency: { symbol: '$', code: 'MXN' },
    hours: {
      regularShort: 'Lun a Vie 8:30–20:00 · Sáb 9:00–17:00',
      sundayShort: 'Dom 10:00–14:00 (con cita)',
      emergency: 'Urgencias y hospitalización 24 horas, los 365 días'
    },
    // Horario de consulta programada para el indicador en vivo (hora local)
    schedule: {
      0: [10, 14],     // Domingo
      1: [8.5, 20],    // Lunes
      2: [8.5, 20],    // Martes
      3: [8.5, 20],    // Miércoles
      4: [8.5, 20],    // Jueves
      5: [8.5, 20],    // Viernes
      6: [9, 17]       // Sábado
    }
  },

  services: [
    {
      id: 'medicina-interna',
      category: 'prevencion',
      categoryLabel: 'Prevención',
      title: 'Consulta y Medicina Interna',
      shortDesc: 'Valoración física completa de 30 minutos sin prisas, revisión de peso, piel, oídos, auscultación y plan claro por escrito.',
      duration: '30 min',
      price: '$650 MXN',
      idealFor: 'Perros y gatos de todas las edades',
      summary: 'Cada consulta incluye exploración por sistemas, revisión del carnet preventivo y un resumen digital con indicaciones comprensibles para continuar el cuidado en casa.',
      includes: [
        'Historia clínica detallada y revisión de hábitos alimenticios',
        'Auscultación cardiopulmonar, palpación abdominal y control de temperatura',
        'Otoscopía y revisión básica de piezas dentales y encías',
        'Resumen médico enviado por correo o WhatsApp con dosis exactas'
      ],
      preparation: [
        'Traer carnet de vacunación y recetas previas si las tiene',
        'En caso de vómito o diarrea, registrar cuántas veces ocurrió en las últimas 24 h',
        'Si toma medicamentos diarios, traer foto de la caja o etiqueta'
      ],
      icon: 'stethoscope'
    },
    {
      id: 'odontologia',
      category: 'especialidades',
      categoryLabel: 'Odontología',
      title: 'Odontología Veterinaria',
      shortDesc: 'Profilaxis ultrasónica, radiografía dental intraoral, tratamiento periodontal y extracciones complejas bajo anestesia monitoreada.',
      duration: '60–120 min',
      price: 'Desde $2,400 MXN',
      idealFor: 'Mascotas con sarro, mal aliento o encías rojas',
      summary: 'Más del 70 % de los perros y gatos mayores de 3 años presentan enfermedad periodontal silenciosa. Tratamos cada pieza con tecnología de odontología moderna y analgesia multimodal.',
      includes: [
        'Valoración dental previa y radiografías intraorales digitales',
        'Limpieza por ultrasonido subgingival y pulido del esmalte',
        'Anestesia inhalatoria con monitoreo multiparámetro continuo',
        'Plan de higiene domiciliaria adaptado al tamaño y temperamento'
      ],
      preparation: [
        'Ayuno de alimento sólido de 8 horas (agua disponible hasta 2 horas antes)',
        'Química sanguínea y hemograma previos para confirmar seguridad anestésica',
        'Avisar si ha presentado dificultad para masticar o sangrado en encías'
      ],
      icon: 'tooth'
    },
    {
      id: 'medicina-felina',
      category: 'prevencion',
      categoryLabel: 'Prevención',
      title: 'Medicina Felina (Área Silenciosa)',
      shortDesc: 'Consultorio exclusivo para gatos con feromonas calmantes, mantas térmicas, cero contacto con perros y manejo respetuoso.',
      duration: '35 min',
      price: '$700 MXN',
      idealFor: 'Gatos nerviosos, indoor o pacientes renales',
      summary: 'Entendemos que la visita al veterinario suele generar estrés en los felinos. Por eso separamos horarios, aromas, básculas y áreas de espera.',
      includes: [
        'Sala de espera diferenciada con cubiertas para transportadoras',
        'Manejo de bajo estrés sin sujeciones bruscas',
        'Evaluación renal, tiroidea y de salud urinaria en gatos adultos y senior',
        'Asesoría de enriquecimiento ambiental y manejo de areneros'
      ],
      preparation: [
        'Colocar una manta con olor de casa dentro de la transportadora',
        'Dejar la transportadora abierta en casa dos días antes de la visita',
        'Rociar feromonas sintéticas 15 minutos antes de salir si suele maullar en el auto'
      ],
      icon: 'heart'
    },
    {
      id: 'cirugia',
      category: 'cirugia',
      categoryLabel: 'Cirugía',
      title: 'Cirugía de Tejidos Blandos',
      shortDesc: 'Esterilizaciones, retiro de masas, biopsias y procedimientos abdominales con quirófano presurizado y control estricto del dolor.',
      duration: 'Según protocolo',
      price: 'Valoración previa',
      idealFor: 'Procedimientos programados y curativos',
      summary: 'Antes de entrar a quirófano cada paciente cuenta con perfil prequirúrgico, acceso venoso seguro, ventilación asistida y recuperación supervisada en cabina tibia.',
      includes: [
        'Protocolo anestésico individualizado por especie, raza y edad',
        'Monitoreo de ECG, capnografía, oximetría y presión arterial',
        'Analgesia preventiva antes, durante y después de la intervención',
        'Reporte telefónico al salir de quirófano y seguimiento a las 48 horas'
      ],
      preparation: [
        'Ayuno sólido de 8 horas previo al ingreso matutino',
        'Informar cualquier alergia medicamentosa o reacción previa a sedación',
        'Traer faja o collar isabelino si ya cuenta con uno en casa'
      ],
      icon: 'shield'
    },
    {
      id: 'diagnostico',
      category: 'diagnostico',
      categoryLabel: 'Diagnóstico',
      title: 'Imagenología Digital',
      shortDesc: 'Rayos X digitales de baja radiación, ecografía abdominal Doppler y ecocardiografía con entrega de informe el mismo día.',
      duration: '40 min',
      price: 'Desde $950 MXN',
      idealFor: 'Estudios de tórax, abdomen, articulaciones y gestación',
      summary: 'Equipamiento de alta definición que nos permite confirmar diagnósticos con rapidez y sin traslados innecesarios a centros externos.',
      includes: [
        'Radiografía digital directa con vista comparativa para el tutor',
        'Ecografía abdominal guiada para riñón, hígado, vejiga y tracto digestivo',
        'Evaluación cardíaca de soporte para pacientes mayores',
        'Archivos DICOM/PDF enviados directamente a su correo'
      ],
      preparation: [
        'Para ecografía abdominal se sugiere ayuno de 6 horas y no orinar 2 h antes',
        'En estudios ortopédicos podemos coordinar sedación ligera si hay dolor',
        'Anotar desde cuándo inició la cojera, tos o cambio de apetito'
      ],
      icon: 'scan'
    },
    {
      id: 'laboratorio',
      category: 'diagnostico',
      categoryLabel: 'Diagnóstico',
      title: 'Laboratorio Clínico Propio',
      shortDesc: 'Hemograma completo, química sanguínea, citología en microscopio, urianálisis y pruebas rápidas en 25 a 40 minutos.',
      duration: '30 min',
      price: 'Desde $480 MXN',
      idealFor: 'Perfiles prequirúrgicos, chequeos anuales y urgencias',
      summary: 'Contar con analizadores calibrados dentro de la clínica reduce tiempos críticos en urgencias y permite ajustar tratamientos en la misma consulta.',
      includes: [
        'Biometría hemática y panel renal, hepático y electrolitos',
        'Coproparasitoscópico y urianálisis completo con sedimento',
        'Citologías de piel, oídos y nódulos observadas al momento',
        'Pruebas PCR y serologías de referencia cuando el caso lo requiere'
      ],
      preparation: [
        'Ayuno de 6 a 8 horas para química sanguínea más precisa',
        'Para copro, traer muestra fresca en recipiente limpio',
        'Permitir acceso a agua natural en todo momento'
      ],
      icon: 'microscope'
    },
    {
      id: 'dermatologia',
      category: 'especialidades',
      categoryLabel: 'Especialidades',
      title: 'Dermatología y Alergias',
      shortDesc: 'Diagnóstico de comezón persistente, otitis recurrente, caída de pelo y alergias alimentarias o ambientales.',
      duration: '40 min',
      price: '$750 MXN',
      idealFor: 'Mascotas con rascado frecuente u oídos inflamados',
      summary: 'Evitamos tratamientos repetitivos sin causa identificada. Realizamos raspados, tricogramas y protocolos de exclusión alimentaria guiados paso a paso.',
      includes: [
        'Citología cutánea y ótica evaluada en consulta',
        'Identificación de parásitos, hongos y sobrecrecimiento bacteriano',
        'Diseño de dieta de eliminación y control ambiental en casa',
        'Seguimiento fotográfico para medir la evolución real de la piel'
      ],
      preparation: [
        'No bañar a la mascota 48 horas antes de la cita dermatológica',
        'No aplicar cremas o gotas óticas la mañana de la consulta',
        'Traer la lista de marcas de alimento, premios y shampoo que utiliza'
      ],
      icon: 'leaf'
    },
    {
      id: 'urgencias-uci',
      category: 'urgencias',
      categoryLabel: 'Urgencias 24/7',
      title: 'Urgencias y Hospitalización 24/7',
      shortDesc: 'Atención continua con médico de guardia presencial, oxigenoterapia, fluidoterapia controlada y áreas separadas perro/gato.',
      duration: 'Inmediata',
      price: 'Triaje desde $850 MXN',
      idealFor: 'Traumatismos, intoxicaciones, dificultad respiratoria o convulsiones',
      summary: 'En situaciones críticas cada minuto cuenta. Nuestro equipo recibe avisos previos por teléfono o WhatsApp para preparar oxígeno y monitores antes de su llegada.',
      includes: [
        'Estabilización inmediata con oxigenoterapia y acceso venoso',
        'Jaulas climatizadas separadas para caninos, felinos y casos infecciosos',
        'Dos partes médicos diarios con actualización fotográfica',
        'Visitas programadas tranquilas para acompañar la recuperación'
      ],
      preparation: [
        'Llamar antes de salir si es posible para activar al equipo de guardia',
        'En caso de sospecha de intoxicación, traer envase o foto del producto/planta',
        'Trasladar en manta firme o transportadora rígida evitando movimientos bruscos'
      ],
      icon: 'pulse'
    }
  ],

  clinicalCases: [
    {
      id: 'caso-milo',
      tabLabel: 'Odontología · Milo',
      tag: 'Odontología veterinaria',
      outcome: 'Recuperación completa',
      title: 'Rehabilitación dental y retiro de foco infeccioso',
      patient: 'Milo · Pomerania macho, 8 años',
      image: 'assets/img/case-dental.jpg',
      alt: 'Médico veterinario escuchando el corazón de un perro Pomerania durante su control dental en consulta',
      summary: 'Milo acudió por mal aliento persistente y rechazo al alimento seco. La revisión bajo sedación reveló enfermedad periodontal grado III oculta en molares posteriores.',
      ingreso: 'Mal aliento intenso, encía inflamada en premolares superiores y pérdida de apetito desde hacía dos semanas.',
      procedimiento: 'Perfil sanguíneo preanestésico normal, radiografía intraoral completa, profilaxis ultrasónica subgingival y extracción de 3 piezas móviles con sutura reabsorbible.',
      evolucion: 'Alta el mismo día con analgesia oral. A las 72 horas comía normalmente y a las 2 semanas retomó sus paseos con ánimo y encías rosadas.',
      doctor: 'Dra. Elena Morales Ríos'
    },
    {
      id: 'caso-nala',
      tabLabel: 'Medicina felina · Nala',
      tag: 'Cirugía y manejo felino',
      outcome: 'Sin estrés postoperatorio',
      title: 'Cirugía abdominal programada con recuperación en casa',
      patient: 'Nala · Gata Carey hembra, 4 años',
      image: 'assets/img/case-feline.jpg',
      alt: 'Gata Carey con faja protectora postquirúrgica en consulta de revisión con personal veterinario',
      summary: 'Nala es una gata muy sensible a los ruidos. Se coordinó su ingreso en el ala felina silenciosa, anestesia inhalatoria suave y alta con faja textil en lugar de collar rígido.',
      ingreso: 'Cirugía preventiva y control de masa benigna subcutánea en abdomen; la tutora buscaba minimizar el estrés y evitar hospitalización prolongada.',
      procedimiento: 'Premedicación calmante antes de salir de su transportadora, incisión mínima, analgesia multimodal y revisión de herida en su segunda cita.',
      evolucion: 'Nala se adaptó de inmediato a la faja de algodón, mantuvo apetito estable esa misma noche y la cicatriz cerró por completo en 10 días.',
      doctor: 'Dra. Sofía Benítez'
    },
    {
      id: 'caso-rex',
      tabLabel: 'Diagnóstico · Rex',
      tag: 'Medicina interna y control',
      outcome: 'Estable en seguimiento',
      title: 'Detección temprana de soplo cardíaco leve en chequeo',
      patient: 'Rex · Pastor Alemán macho, 5 años',
      image: 'assets/img/hero-vet-dog.jpg',
      alt: 'Médico veterinario en uniforme azul realizando exploración cuidadosa a un Pastor Alemán sobre la mesa clínica',
      summary: 'Durante su vacunación anual de rutina detectamos un soplo grado II/VI sin síntomas visibles todavía, lo que permitió actuar antes de que hubiera fatiga o tos.',
      ingreso: 'Asintomático en casa; acudió únicamente a refuerzo anual y revisión de peso.',
      procedimiento: 'Auscultación detallada, placa torácica digital, control de presión arterial y panel bioquímico completo para establecer su línea base.',
      evolucion: 'Ajuste de plan de ejercicio, dieta controlada en sodio y monitoreo semestral. Hoy Rex mantiene vida completamente normal y activa.',
      doctor: 'Dr. Andrés Villalobos'
    }
  ],

  facilities: [
    {
      id: 'consultorios',
      num: '01',
      label: 'Consultorios diferenciados',
      title: 'Salas tranquilas separadas para perros y gatos',
      desc: 'Diseñamos recorridos distintos desde recepción para reducir olores, ladridos y tensión antes de la revisión. Cada consultorio cuenta con báscula de piso antideslizante, iluminación cálida y espacio cómodo para los tutores.',
      image: 'assets/img/facility-consult.jpg',
      alt: 'Dos veterinarios revisando con calma a un perro Shiba Inu en consultorio luminoso',
      specs: [
        'Área felina con difusores de feromonas y mantas térmicas',
        'Consultas programadas de 30 a 35 minutos sin sobreventa de agenda',
        'Básculas digitales integradas al ras del suelo para perros grandes',
        'Protocolos de desinfección clínica entre cada paciente'
      ]
    },
    {
      id: 'imagen',
      num: '02',
      label: 'Diagnóstico por imagen',
      title: 'Ecografía y radiografía digital en el momento',
      desc: 'No enviamos a las familias a recorrer la ciudad con una mascota adolorida. Contamos con sala de ultrasonido Doppler y radiografía digital para orientar el diagnóstico en una sola visita.',
      image: 'assets/img/facility-ultrasound.jpg',
      alt: 'Médico veterinario y asistente junto a un perro Pomerania y equipo moderno de ultrasonido diagnóstico',
      specs: [
        'Ultrasonido abdominal y ecocardiografía con sondas de alta frecuencia',
        'Radiografía digital directa con mínima exposición de radiación',
        'Entrega de archivos digitales en alta resolución por correo',
        'Mesa ergonómica con soporte acolchado para pacientes mayores'
      ]
    },
    {
      id: 'quirofano',
      num: '03',
      label: 'Quirófano y recuperación',
      title: 'Unidad quirúrgica, dental y curaciones avanzadas',
      desc: 'Separamos el área estéril de tejidos blandos de la mesa de odontología. Cada procedimiento sigue listas de verificación similares a las de un hospital humano, con foco en temperatura y alivio del dolor.',
      image: 'assets/img/facility-surgery.jpg',
      alt: 'Personal veterinario colocando vendaje protector cuidadoso a un gato con faja quirúrgica tras su operación',
      specs: [
        'Anestesia inhalatoria con isoflurano y monitor multiparámetro',
        'Cunas térmicas para evitar hipotermia durante la recuperación',
        'Equipo dental ultrasónico y radiografía intraoral dedicada',
        'Seguimiento postquirúrgico directo con el cirujano responsable'
      ]
    },
    {
      id: 'laboratorio',
      num: '04',
      label: 'Laboratorio propio',
      title: 'Resultados confiables en menos de 40 minutos',
      desc: 'Nuestro laboratorio interno acelera decisiones en urgencias y nos permite validar la seguridad de cualquier anestesia el mismo día, evitando esperas de varios días para estudios básicos.',
      image: 'assets/img/facility-lab.jpg',
      alt: 'Laboratorio clínico veterinario equipado con microscopio óptico y material de análisis diagnóstico',
      specs: [
        'Analizador de hematología y química sanguínea en 20 minutos',
        'Microscopía digital para citologías de piel, oídos y tumores',
        'Control diario de calidad y cadena fría monitoreada para vacunas',
        'Conservación de historial de resultados para comparar tendencias'
      ]
    }
  ],

  team: [
    {
      id: 'dra-elena',
      name: 'Dra. Elena Morales Ríos',
      role: 'Directora Médica · Odontología',
      license: 'Céd. Prof. 7482910 · UNAM',
      image: 'assets/img/team-elena.jpg',
      alt: 'Retrato de la Dra. Elena Morales Ríos sonriendo con bata blanca y estetoscopio en consultorio',
      quote: 'Explicar cada hallazgo con claridad quita la mitad del miedo en una consulta veterinaria.'
    },
    {
      id: 'dr-andres',
      name: 'Dr. Andrés Villalobos',
      role: 'Cirugía y Diagnóstico por Imagen',
      license: 'Céd. Prof. 6910425 · Especialidad en Cirugía',
      image: 'assets/img/team-andres.jpg',
      alt: 'Retrato del Dr. Andrés Villalobos revisando expedientes digitales en bata médica con estetoscopio',
      quote: 'Una buena cirugía empieza en el preoperatorio y termina cuando el paciente come en casa.'
    },
    {
      id: 'dra-sofia',
      name: 'Dra. Sofía Benítez',
      role: 'Medicina Felina y Preventiva',
      license: 'Céd. Prof. 8124056 · Certificación Cat Friendly',
      image: 'assets/img/team-sofia.jpg',
      alt: 'Retrato de la Dra. Sofía Benítez con gafas, bata blanca, estetoscopio y expediente clínico',
      quote: 'Cuando respetamos el ritmo de un gato, se deja examinar mucho mejor y sufre menos.'
    },
    {
      id: 'dr-mateo',
      name: 'Dr. Mateo Castañeda',
      role: 'Urgencias y Cuidados Críticos',
      license: 'Céd. Prof. 9045128 · Medicina Interna',
      image: 'assets/img/team-mateo.jpg',
      alt: 'Retrato del Dr. Mateo Castañeda sonriendo con uniforme médico y estetoscopio',
      quote: 'En urgencias mantenemos la calma para tomar decisiones precisas y acompañar a la familia.'
    }
  ],

  plans: [
    {
      id: 'plan-cachorro',
      name: 'Plan Primer Año',
      forWho: 'Cachorros y gatitos de 2 a 12 meses que inician su protección.',
      monthly: 490,
      annual: 4900,
      featured: false,
      features: [
        '4 consultas pediátricas de seguimiento y crecimiento',
        'Esquema básico de vacunación (según especie)',
        'Desparasitación interna y externa del primer año',
        'Revisión de dentición y asesoría nutricional',
        '10 % de descuento en esterilización programada'
      ]
    },
    {
      id: 'plan-integral',
      name: 'Plan Bienestar Integral',
      forWho: 'Perros y gatos adultos (1 a 7 años) con medicina preventiva completa.',
      monthly: 640,
      annual: 6400,
      featured: true,
      badge: 'Más elegido',
      features: [
        'Consultas de medicina general ilimitadas con cita',
        'Vacunas anuales de refuerzo incluidas',
        'Desparasitación trimestral interna y externa',
        '1 biometría hemática y química básica al año',
        '15 % de descuento en profilaxis dental e imagenología'
      ]
    },
    {
      id: 'plan-senior',
      name: 'Plan Cuidado Senior',
      forWho: 'Compañeros de 7 años o más que requieren vigilancia cercana.',
      monthly: 820,
      annual: 8200,
      featured: false,
      features: [
        'Consultas geriátricas ilimitadas y control de dolor',
        '2 perfiles sanguíneos completos (renal y hepático) al año',
        '1 ecografía abdominal o control de presión arterial anual',
        'Evaluación dental y nutricional semestral',
        'Prioridad en atención telefónica y laboratorio interno'
      ]
    }
  ],

  triage: {
    perro: {
      rojo: [
        { id: 'd-resp', label: 'Dificultad para respirar, encías azules o pálidas' },
        { id: 'd-conv', label: 'Convulsiones o pérdida de conciencia' },
        { id: 'd-abd', label: 'Abdomen muy inflamado, duro o arcadas sin vómito' },
        { id: 'd-tox', label: 'Ingestión de chocolate, medicamentos, uvas o veneno' },
        { id: 'd-trauma', label: 'Atropello, caída fuerte o sangrado que no cede' }
      ],
      amarillo: [
        { id: 'd-vom', label: 'Vómitos o diarrea repetidos (más de 3 veces en 12 h)' },
        { id: 'd-dec', label: 'Decaimiento marcado o fiebre evidente' },
        { id: 'd-coj', label: 'Cojera repentina sin poder apoyar la pata' },
        { id: 'd-ojo', label: 'Ojo muy cerrado, rojo o con secreción espesa' }
      ],
      verde: [
        { id: 'd-sarro', label: 'Mal aliento o sarro dental visible sin sangrado' },
        { id: 'd-rasca', label: 'Comezón ligera o caída de pelo gradual' },
        { id: 'd-prev', label: 'Vacunas pendientes, control de peso o chequeo anual' }
      ]
    },
    gato: {
      rojo: [
        { id: 'c-orina', label: 'Intenta orinar varias veces sin lograrlo o maúlla en el arenero' },
        { id: 'c-resp', label: 'Respira con la boca abierta o jadea en reposo' },
        { id: 'c-tox', label: 'Contacto con lirios, medicamentos humanos o pipetas para perro' },
        { id: 'c-par', label: 'Pérdida súbita de fuerza en patas traseras' },
        { id: 'c-trauma', label: 'Caída de altura o sangrado activo' }
      ],
      amarillo: [
        { id: 'c-comida', label: 'Más de 24 horas sin comer nada' },
        { id: 'c-vom', label: 'Vómitos frecuentes o diarrea con sangre' },
        { id: 'c-esconde', label: 'Se esconde de forma inusual y evita el contacto' },
        { id: 'c-ojo', label: 'Ojo entreabierto, lagrimeo intenso o secreción nasal' }
      ],
      verde: [
        { id: 'c-boca', label: 'Molestia leve al comer croquetas o sarro acumulado' },
        { id: 'c-pelo', label: 'Bolas de pelo ocasionales o revisión de pelaje' },
        { id: 'c-prev', label: 'Control renal preventivo o refuerzo anual de vacunas' }
      ]
    },
    verdicts: {
      none: {
        badge: 'Evaluación inicial',
        title: 'Marca uno o varios síntomas para orientarte',
        text: 'Esta guía rápida ayuda a distinguir si tu mascota necesita acudir de inmediato a urgencias 24/7, ser revisada hoy mismo o agendar una consulta programada.',
        dos: [
          'Observa si respira con normalidad y responde a tu voz.',
          'Ten a la mano la edad, peso aproximado y medicamentos actuales.',
          'Ante la duda, nuestro equipo puede orientarte por teléfono.'
        ]
      },
      rojo: {
        badge: 'Prioridad roja · Emergencia inmediata',
        title: 'Acude de inmediato a Urgencias 24/7',
        text: 'Los signos marcados pueden poner en riesgo la vida en pocas horas. Avísanos en camino para preparar oxígeno, equipo de estabilización y espacio libre al llegar.',
        dos: [
          'No administres medicamentos humanos ni remedios caseros.',
          'No fuerces agua ni alimento si hay vómitos, jadeo o somnolencia.',
          'Si sospechas intoxicación, trae el envase, planta o fotografía exacta.',
          'Trasládalo en transportadora firme o envuelto suavemente en una manta.'
        ]
      },
      amarillo: {
        badge: 'Prioridad ámbar · Valoración hoy',
        title: 'Conviene revisarlo dentro de las próximas horas',
        text: 'No parece un colapso inmediato, pero esperar días puede agravar el cuadro o generar deshidratación. Te recomendamos un espacio prioritario hoy mismo.',
        dos: [
          'Ofrece agua fresca en pequeñas cantidades si no está vomitando seguido.',
          'Vigila si aparecen nuevos signos de dolor, jadeo o letargo.',
          'Anota a qué hora empezó el malestar y envía foto si ayuda (ej. ojo o herida).'
        ]
      },
      verde: {
        badge: 'Prioridad verde · Consulta programable',
        title: 'Puedes agendar una cita regular sin prisa',
        text: 'Los signos seleccionados suelen resolverse con una revisión programada completa en consultorio, donde podremos revisar antecedentes y darte un plan preventivo claro.',
        dos: [
          'Mantén su rutina habitual de alimentación e hidratación.',
          'Trae su carnet de vacunación o estudios anteriores si los tienes.',
          'Si el síntoma empeora antes de la cita, vuelve a revisar este triaje.'
        ]
      }
    }
  },

  reviews: [
    {
      author: 'Mariana Delgado',
      pet: 'Tutora de Bruno · Beagle, 6 años',
      category: 'perros',
      categoryLabel: 'Perros',
      date: 'Hace 2 semanas',
      rating: 5,
      text: 'Llegamos de madrugada porque Bruno había masticado un blister de pastillas. Desde la llamada ya tenían todo listo y nos explicaron cada paso con mucha calma sin alarmarnos de más. Se recuperó por completo.'
    },
    {
      author: 'Jorge y Valeria Tello',
      pet: 'Tutores de Mía · Gata Europea, 9 años',
      category: 'gatos',
      categoryLabel: 'Gatos',
      date: 'Hace 1 mes',
      rating: 5,
      text: 'Mía siempre vomitaba del puro estrés al salir de casa. Aquí la pasaron directo al consultorio de gatos, sin perros cerca y con mantas tibias. Es la primera vez que regresa tranquila después de sacarle sangre.'
    },
    {
      author: 'Claudia Navarro',
      pet: 'Tutora de Tango · Dachshund, 10 años',
      category: 'odonto',
      categoryLabel: 'Odontología y Cirugía',
      date: 'Hace 1 mes',
      rating: 5,
      text: 'Me daba mucho miedo la anestesia por su edad, pero la Dra. Elena nos mostró sus estudios, las radiografías de sus muelas y nos mandó mensaje apenas despertó. Ahora come feliz y ya no tiene mal aliento.'
    },
    {
      author: 'Ricardo Fuentes',
      pet: 'Tutor de Canela · Mestiza, 3 años',
      category: 'perros',
      categoryLabel: 'Perros',
      date: 'Hace 2 meses',
      rating: 5,
      text: 'Lo que más valoro es la honestidad. En otra clínica me querían hacer tres estudios innecesarios; aquí revisaron sus oídos al microscopio en 20 minutos, dieron con la causa exacta y en una semana ya estaba bien.'
    },
    {
      author: 'Fernanda Quiroz',
      pet: 'Tutora de Simón · Gato Siamés, 2 años',
      category: 'gatos',
      categoryLabel: 'Gatos',
      date: 'Hace 2 meses',
      rating: 5,
      text: 'Lo esterilizamos con ellos y todo impecable: presupuesto claro desde antes, faja cómoda en lugar de cono y revisión a los 10 días incluida. Se nota que no trabajan con prisas.'
    },
    {
      author: 'Héctor Salgado',
      pet: 'Tutor de Rocco · Bulldog Francés, 5 años',
      category: 'odonto',
      categoryLabel: 'Odontología y Cirugía',
      date: 'Hace 3 meses',
      rating: 5,
      text: 'Tienen un equipo muy cuidadoso con razas braquicéfalas. Le hicieron su limpieza dental con monitoreo completo y nos entregaron todo el resumen por escrito para cuidar sus encías en casa.'
    }
  ],

  articles: [
    {
      id: 'art-dental',
      category: 'Odontología',
      readTime: '4 min de lectura',
      title: '5 señales silenciosas de que tu perro o gato tiene dolor dental',
      excerpt: 'Rara vez dejan de comer de golpe. Aprende a detectar cambios sutiles antes de que aparezca una infección.',
      image: 'assets/img/dental-exam.jpg',
      alt: 'Especialista revisando con cepillo y guantes las piezas dentales de un perro pequeño',
      paragraphs: [
        'Muchas familias piensan que si su mascota sigue comiendo croquetas significa que su boca está sana. En realidad, perros y gatos suelen disimular el dolor oral por instinto hasta que el problema está muy avanzado.',
        'La enfermedad periodontal comienza debajo de la encía, donde el cepillado ocasional no alcanza. Detectarla a tiempo evita extracciones extensas y protege órganos vitales como riñones y corazón de bacterias circulantes.'
      ],
      heading: '¿En qué detalles conviene fijarse en casa?',
      bullets: [
        'Mal aliento persistente que no mejora aunque cambies de alimento.',
        'Masticar únicamente de un lado o dejar caer croquetas mientras come.',
        'Encías muy rojas o una pequeña línea sanguinolenta en el borde del diente.',
        'Frotarse el hocico con la pata o evitar que le toquen las mejillas.',
        'Aumento de babeo, especialmente en gatos mayores.'
      ],
      closing: 'En consulta revisamos la boca sin molestia y, si hay sarro moderado o avanzado, recomendamos una radiografía intraoral para valorar la raíz real de cada pieza.'
    },
    {
      id: 'art-felino',
      category: 'Bienestar Felino',
      readTime: '3 min de lectura',
      title: 'Cómo preparar la transportadora para reducir el estrés de tu gato',
      excerpt: 'Pequeños hábitos dos días antes de la consulta hacen una diferencia enorme en su tranquilidad.',
      image: 'assets/img/facility-feline.jpg',
      alt: 'Gatito tricolor siendo examinado y pesado delicadamente sobre báscula clínica con guantes',
      paragraphs: [
        'Si la transportadora sólo aparece el día de la visita al veterinario, tu gato la asociará de inmediato con el coche y los olores desconocidos de una clínica.',
        'Prepararla con calma evita forcejeos al salir de casa y nos permite realizar una revisión mucho más precisa, ya que el estrés eleva artificialmente la frecuencia cardíaca y algunos valores de glucosa.'
      ],
      heading: 'Tres pasos sencillos que funcionan',
      bullets: [
        'Déjala abierta en un cuarto tranquilo con una manta que tenga su propio olor y algunos premios.',
        'Elige una transportadora de apertura superior: facilita revisarlo dentro de la base sin jalarlo.',
        'Durante el trayecto cúbrela parcialmente con una tela ligera para reducir estímulos visuales y viento.'
      ],
      closing: 'En nuestra clínica te esperamos en el área silenciosa exclusiva para gatos, sin contacto con perros en recepción.'
    },
    {
      id: 'art-toxicos',
      category: 'Prevención en casa',
      readTime: '4 min de lectura',
      title: 'Alimentos y plantas frecuentes en casa que pueden resultar tóxicos',
      excerpt: 'Una lista práctica para consultar rápido y saber cuándo acudir de inmediato a revisión.',
      image: 'assets/img/article-exam.jpg',
      alt: 'Veterinario revisando con delicadeza los ojos y hocico de un perro durante consulta clínica',
      paragraphs: [
        'Más de la mitad de las urgencias por intoxicación que atendemos ocurren con productos cotidianos de cocina, botiquín o floreros que parecen inofensivos.',
        'Saber qué elementos mantener fuera de alcance —y jamás inducir el vómito sin indicación médica— marca una diferencia crucial en el pronóstico.'
      ],
      heading: 'Elementos de alto riesgo más comunes',
      bullets: [
        'Lirios y azucenas en gatos: incluso el polen en las patas puede provocar falla renal grave.',
        'Chocolate oscuro, uvas, pasas, cebolla, ajo y goma de mascar con xilitol en perros.',
        'Ibuprofeno, paracetamol y naproxeno humanos: altamente tóxicos incluso en dosis pequeñas.',
        'Pipetas antipulgas formuladas para perro aplicadas por error en gatos.'
      ],
      closing: 'Si sospechas que ingirió alguno de estos productos, llámanos de inmediato y guarda la etiqueta o toma una foto para calcular la dosis con precisión.'
    }
  ],

  faqs: [
    {
      q: '¿Atienden urgencias sin cita previa durante la madrugada?',
      a: 'Sí. Contamos con médico veterinario de guardia presencial las 24 horas, los 365 días del año. Si te es posible, llámanos al salir de casa para tener listo el box de atención y el oxígeno.'
    },
    {
      q: '¿Cuánto dura una consulta general y qué incluye?',
      a: 'Reservamos 30 minutos para perros y 35 minutos para gatos. Incluye revisión física completa por sistemas, toma de constantes, orientación nutricional o preventiva y resumen digital por escrito.'
    },
    {
      q: '¿Qué estudios piden antes de una limpieza dental o cirugía?',
      a: 'Para mayor seguridad realizamos biometría hemática y química sanguínea básica, además de una auscultación cuidadosa. Si el paciente es mayor o presenta antecedentes cardíacos, sugerimos placa torácica o valoración adicional.'
    },
    {
      q: '¿Puedo permanecer con mi mascota durante la consulta y el ultrasonido?',
      a: 'En consulta general y vacunación sí, siempre recomendamos que nos acompañes porque tu presencia los tranquiliza. En algunos estudios de imagen o laboratorio te pediremos unos minutos dependiendo del temperamento del paciente.'
    },
    {
      q: '¿Entregan presupuestos antes de realizar estudios o internamientos?',
      a: 'Siempre. Salvo maniobras inmediatas para salvar la vida en un ingreso crítico, te explicamos cada concepto y te entregamos el desglose por escrito antes de autorizar cualquier procedimiento.'
    },
    {
      q: '¿Aceptan seguros médicos para mascotas y tarjetas a meses?',
      a: 'Sí, emitimos factura fiscal y los formatos clínicos necesarios para reembolso con aseguradoras veterinarias. Aceptamos efectivo, transferencia, débito, crédito y 3 meses sin intereses en cirugías programadas.'
    }
  ]
};
