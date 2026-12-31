/* ==========================================================================
   Hospital Veterinario San Lucas — Configuración Central
   Sede Cabecera del Llano, Bucaramanga, Santander, Colombia.
   ========================================================================== */

window.CLINIC_CONFIG = {
  brand: {
    name: 'Hospital Veterinario San Lucas',
    shortName: 'San Lucas',
    subtitle: 'Hospital Veterinario 24h',
    tagline: 'Atención veterinaria para perros y gatos en Bucaramanga: consulta general, odontología, diagnóstico digital y urgencias las 24 horas.',
    foundedYear: 2016,
    sanitaryLicense: 'Registro Sanitario ICA · Hab. VET-68001-2026',
    address: 'Carrera 35A #46-28',
    neighborhood: 'Cabecera del Llano',
    city: 'Bucaramanga, Santander',
    postalCode: '680003',
    country: 'Colombia',
    phoneDisplay: '+57 315 482 9100',
    phoneHref: 'tel:+573154829100',
    emergencyPhoneDisplay: '+57 607 645 9911',
    emergencyPhoneHref: 'tel:+576076459911',
    whatsappNumber: '573154829100',
    email: 'citas@sanlucasvet.co',
    instagramHandle: '@sanlucasvet',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=7.1193,-73.1128',
    currency: { symbol: '$', code: 'COP' },
    hours: {
      regularShort: 'Lun a Vie 8:30–20:00 · Sáb 9:00–17:00',
      sundayShort: 'Dom 10:00–14:00 (con cita)',
      emergency: 'Urgencias y hospitalización 24 horas, los 365 días'
    },
    schedule: {
      0: [10, 14],
      1: [8.5, 20],
      2: [8.5, 20],
      3: [8.5, 20],
      4: [8.5, 20],
      5: [8.5, 20],
      6: [9, 17]
    }
  },

  services: [
    {
      id: 'medicina-interna',
      category: 'prevencion',
      categoryLabel: 'Prevención',
      title: 'Consulta y Medicina Interna',
      shortDesc: 'Revisión física de 30 minutos con calma: peso, piel, oídos, auscultación y fórmula escrita con indicaciones claras.',
      duration: '30 min',
      price: '$85.000 COP',
      idealFor: 'Perros y gatos de todas las edades',
      summary: 'En cada consulta evaluamos el estado general de tu mascota, revisamos el carnet de vacunas y te enviamos por WhatsApp o correo el resumen con dosis y controles.',
      includes: [
        'Historia clínica detallada y revisión de alimentación',
        'Auscultación cardiopulmonar, palpación abdominal y temperatura',
        'Otoscopía y revisión básica de dientes y encías',
        'Fórmula médica enviada al correo o WhatsApp con dosis exactas'
      ],
      preparation: [
        'Traer carnet de vacunación y exámenes previos si los tienes',
        'Si presentó vómito o diarrea, anota cuántas veces en las últimas 24 horas',
        'Si toma algún medicamento diario, trae foto de la caja o etiqueta'
      ],
      icon: 'stethoscope'
    },
    {
      id: 'odontologia',
      category: 'especialidades',
      categoryLabel: 'Odontología',
      title: 'Odontología Veterinaria',
      shortDesc: 'Profilaxis con ultrasonido, radiografía intraoral, manejo periodontal y extracciones bajo anestesia inhalatoria monitoreada.',
      duration: '60–120 min',
      price: 'Desde $380.000 COP',
      idealFor: 'Mascotas con sarro, mal aliento o encías inflamadas',
      summary: 'Buena parte de los perros y gatos mayores de 3 años tienen enfermedad periodontal sin mostrar dolor evidente. Revisamos cada pieza con radiografía intraoral antes de decidir cualquier extracción.',
      includes: [
        'Valoración odontológica previa y radiografías intraorales',
        'Limpieza con ultrasonido subgingival y pulido del esmalte',
        'Anestesia inhalatoria con monitoreo multiparámetro continuo',
        'Guía práctica de cepillado en casa según tamaño y carácter'
      ],
      preparation: [
        'Ayuno de alimento sólido de 8 horas (agua hasta 2 horas antes)',
        'Cuadro hemático y química sanguínea previos para evaluar anestesia',
        'Avísanos si ha dejado caer concentrado o si le sangran las encías'
      ],
      icon: 'tooth'
    },
    {
      id: 'medicina-felina',
      category: 'prevencion',
      categoryLabel: 'Prevención',
      title: 'Medicina Felina (Área Silenciosa)',
      shortDesc: 'Consultorio exclusivo para gatos, libre de perros, con feromonas calmantes, mantas tibias y manejo respetuoso.',
      duration: '35 min',
      price: '$95.000 COP',
      idealFor: 'Gatos nerviosos, de interior o en control renal',
      summary: 'Muchos gatos se alteran apenas escuchan ladridos. Separamos sala de espera, báscula y consultorio para examinarlos sin afán y con menos estrés.',
      includes: [
        'Espera diferenciada con cobertores para guacales',
        'Manejo de bajo estrés sin sujeciones forzadas',
        'Control renal, tiroideo y urinario para gatos adultos y mayores',
        'Orientación sobre areneros, hidratación y ambiente en casa'
      ],
      preparation: [
        'Pon una cobija con olor de casa dentro del guacal',
        'Deja el guacal abierto en el cuarto dos días antes de la cita',
        'Puedes rociar feromonas sintéticas 15 minutos antes de salir en carro'
      ],
      icon: 'heart'
    },
    {
      id: 'cirugia',
      category: 'cirugia',
      categoryLabel: 'Cirugía',
      title: 'Cirugía de Tejidos Blandos',
      shortDesc: 'Esterilizaciones, retiro de masas, biopsias y cirugías abdominales en quirófano equipado y con control estricto del dolor.',
      duration: 'Según caso',
      price: 'Valoración previa',
      idealFor: 'Cirugías programadas y curativas',
      summary: 'Antes de ingresar a quirófano realizamos exámenes prequirúrgicos, canalización venosa, ventilación asistida y recuperación vigilada en cabina térmica.',
      includes: [
        'Anestesia ajustada a especie, raza y edad',
        'Monitoreo de ECG, capnografía, oximetría y presión arterial',
        'Manejo del dolor antes, durante y después de la cirugía',
        'Llamada al salir de quirófano y control de cicatriz a los 10 días'
      ],
      preparation: [
        'Ayuno sólido de 8 horas previo al ingreso de la mañana',
        'Informa si ha tenido alergias o reacciones previas a sedantes',
        'Si ya tienes faja posquirúrgica o cono en casa, puedes traerlo'
      ],
      icon: 'shield'
    },
    {
      id: 'diagnostico',
      category: 'diagnostico',
      categoryLabel: 'Diagnóstico',
      title: 'Imagenología Digital',
      shortDesc: 'Rayos X digitales, ecografía abdominal Doppler y ecocardiografía con informe entregado el mismo día.',
      duration: '40 min',
      price: 'Desde $140.000 COP',
      idealFor: 'Estudios de tórax, abdomen, articulaciones y gestación',
      summary: 'Hacemos las placas y ecografías aquí mismo en el hospital, evitando traslados innecesarios cuando tu mascota está adolorida.',
      includes: [
        'Radiografía digital directa explicada en pantalla al tutor',
        'Ecografía abdominal para riñón, hígado, vejiga y tracto digestivo',
        'Soporte ecocardiográfico para pacientes con soplo o mayores',
        'Envío del informe e imágenes en PDF a tu correo'
      ],
      preparation: [
        'Para ecografía abdominal recomendamos 6 horas de ayuno y no orinar 2 horas antes',
        'Si hay mucho dolor ortopédico coordinamos sedación suave',
        'Anota desde cuándo empezó la tos, cojera o falta de apetito'
      ],
      icon: 'scan'
    },
    {
      id: 'laboratorio',
      category: 'diagnostico',
      categoryLabel: 'Diagnóstico',
      title: 'Laboratorio Clínico Propio',
      shortDesc: 'Cuadro hemático, química sanguínea, citología en microscopio, parcial de orina y pruebas rápidas en menos de 40 minutos.',
      duration: '30 min',
      price: 'Desde $75.000 COP',
      idealFor: 'Exámenes prequirúrgicos, controles anuales y urgencias',
      summary: 'Procesar las muestras dentro de la sede acorta los tiempos de decisión en urgencias y permite definir el tratamiento en la misma visita.',
      includes: [
        'Cuadro hemático y perfil renal, hepático y electrolitos',
        'Coprológico y parcial de orina completo con sedimento',
        'Citologías de piel, oídos y nódulos revisadas al momento',
        'Pruebas PCR y perfiles externos cuando el caso lo amerita'
      ],
      preparation: [
        'Ayuno de 6 a 8 horas para química sanguínea más confiable',
        'Para coprológico, trae muestra reciente en frasco limpio',
        'Mantén agua fresca disponible en casa'
      ],
      icon: 'microscope'
    },
    {
      id: 'dermatologia',
      category: 'especialidades',
      categoryLabel: 'Especialidades',
      title: 'Dermatología y Alergias',
      shortDesc: 'Estudio de rasquiña persistente, otitis repetitivas, caída de pelo y alergias alimentarias o ambientales.',
      duration: '40 min',
      price: '$105.000 COP',
      idealFor: 'Mascotas con rascado frecuente u oídos inflamados',
      summary: 'Buscamos la causa antes de recetar cremas o corticoides. Hacemos raspados, citologías y dietas de descarte con seguimiento cercano.',
      includes: [
        'Citología de piel y oídos evaluada durante la consulta',
        'Descarte de ácaros, hongos y sobrecrecimiento bacteriano',
        'Plan de alimentación de eliminación y control en casa',
        'Registro fotográfico para ver la mejoría real de la piel'
      ],
      preparation: [
        'No bañes a tu mascota 48 horas antes de la cita',
        'No apliques gotas ni cremas esa mañana en la zona afectada',
        'Trae el nombre del concentrado, premios y champú que usas'
      ],
      icon: 'leaf'
    },
    {
      id: 'urgencias-uci',
      category: 'urgencias',
      categoryLabel: 'Urgencias 24/7',
      title: 'Urgencias y Hospitalización 24/7',
      shortDesc: 'Médico veterinario de turno presencial todo el año, oxígeno, fluidoterapia y hospitalización separada para perros y gatos.',
      duration: 'Inmediata',
      price: 'Triaje desde $110.000 COP',
      idealFor: 'Golpes, intoxicaciones, dificultad para respirar o convulsiones',
      summary: 'Cuando hay una emergencia, llámanos mientras vienes en camino. Así preparamos oxígeno, vía venosa y el equipo antes de que llegues.',
      includes: [
        'Estabilización inmediata con oxigenoterapia y monitores',
        'Módulos separados y climatizados para perros, gatos e infecciosos',
        'Dos reportes médicos al día con foto y estado de evolución',
        'Horarios tranquilos de visita para acompañar a tu mascota'
      ],
      preparation: [
        'Llama al 607 645 9911 antes de salir si te es posible',
        'Ante sospecha de intoxicación, trae el empaque o foto del producto',
        'Traslada en guacal rígido o manta firme evitando movimientos bruscos'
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
      title: 'Limpieza dental y retiro de muelas con infección',
      patient: 'Milo · Pomerania macho, 8 años',
      image: 'assets/img/case-dental.jpg',
      alt: 'Médica veterinaria con uniforme azul verdoso y guantes revisando suavemente los dientes de un perro Pomerania en consulta',
      summary: 'Milo llegó por mal aliento fuerte y porque dejaba el concentrado a medio comer. Al revisarlo bajo sedación encontramos enfermedad periodontal grado III en molares posteriores.',
      ingreso: 'Mal aliento persistente, encías enrojecidas en premolares superiores y poco apetito desde hacía dos semanas.',
      procedimiento: 'Exámenes de sangre en rango normal, radiografías intraorales, ultrasonido subgingival y extracción de 3 piezas móviles con sutura reabsorbible.',
      evolucion: 'Regresó a casa el mismo día con medicación para el dolor. A los tres días comía normal y a las dos semanas las encías estaban rosadas y sanas.',
      doctor: 'Dra. Carolina Mendoza Pardo'
    },
    {
      id: 'caso-nala',
      tabLabel: 'Medicina felina · Nala',
      tag: 'Cirugía y manejo felino',
      outcome: 'Recuperación tranquila',
      title: 'Cirugía programada con manejo felino de bajo estrés',
      patient: 'Nala · Gata Carey hembra, 4 años',
      image: 'assets/img/case-feline.jpg',
      alt: 'Gata Carey con faja protectora posquirúrgica durante su revisión en el área felina',
      summary: 'Nala se asusta mucho con los ruidos. Coordinamos su ingreso en el consultorio felino silencioso, anestesia suave y salida con faja de algodón en vez de collar rígido.',
      ingreso: 'Esterilización programada y retiro de pequeño nódulo benigno en abdomen; su tutora quería evitar hospitalización innecesaria.',
      procedimiento: 'Premedicación relajante dentro de su guacal, incisión pequeña, analgesia combinada y control de herida a los diez días.',
      evolucion: 'Se adaptó rápido a la faja textil, comió esa misma noche y la cicatriz cerró por completo en 10 días sin complicaciones.',
      doctor: 'Dra. Laura Patricia Gómez'
    },
    {
      id: 'caso-rex',
      tabLabel: 'Diagnóstico · Rex',
      tag: 'Medicina interna y control',
      outcome: 'Estable en seguimiento',
      title: 'Detección temprana de soplo cardíaco en chequeo anual',
      patient: 'Rex · Pastor Alemán macho, 5 años',
      image: 'assets/img/hero-vet-dog.jpg',
      alt: 'Médico veterinario auscultando y revisando con calma a un Pastor Alemán sobre la mesa clínica',
      summary: 'Durante la vacunación anual escuchamos un soplo leve grado II/VI antes de que aparecieran tos o cansancio al caminar.',
      ingreso: 'Sin síntomas en casa; acudió únicamente a refuerzo anual y control de peso.',
      procedimiento: 'Auscultación detallada, placa de tórax digital, toma de presión arterial y perfil sanguíneo completo de base.',
      evolucion: 'Ajustamos rutina de ejercicio, dieta moderada en sodio y revisión cada seis meses. Hoy Rex sigue haciendo sus paseos con total normalidad.',
      doctor: 'Dr. Julián Rueda Castro'
    }
  ],

  facilities: [
    {
      id: 'consultorios',
      num: '01',
      label: 'Consultorios separados',
      title: 'Salas tranquilas distintas para perros y gatos',
      desc: 'Separamos los recorridos desde la entrada para evitar ladridos, olores cruzados y tensión antes de la cita. Cada consultorio tiene báscula antideslizante, buena luz natural y silla cómoda para acompañantes.',
      image: 'assets/img/facility-consult.jpg',
      alt: 'Dos veterinarios revisando con calma a un perro Shiba Inu en consultorio luminoso',
      specs: [
        'Área felina con feromonas sintéticas y mantas térmicas',
        'Turnos de 30 a 35 minutos para explicar cada detalle con calma',
        'Básculas digitales a ras de piso para perros grandes o mayores',
        'Desinfección estricta de mesa e instrumental entre pacientes'
      ]
    },
    {
      id: 'imagen',
      num: '02',
      label: 'Diagnóstico por imagen',
      title: 'Ecografía y radiografía digital en la misma sede',
      desc: 'Cuando un paciente tiene dolor o una urgencia, no tiene sentido mandarte a otro lugar de la ciudad. Contamos con equipo de ecografía y rayos X digitales con lectura el mismo día.',
      image: 'assets/img/facility-ultrasound.jpg',
      alt: 'Médico veterinario realizando una ecografía abdominal a un perro tranquilo frente al monitor de ecografía en sala de diagnóstico',
      specs: [
        'Ecografía abdominal y ecocardiografía con sondas de alta definición',
        'Radiografía digital directa con baja exposición a radiación',
        'Envío del informe e imágenes en PDF a tu correo',
        'Mesa acolchada pensada para perros y gatos senior'
      ]
    },
    {
      id: 'quirofano',
      num: '03',
      label: 'Quirófano y recuperación',
      title: 'Unidad quirúrgica, dental y curaciones',
      desc: 'Mantenemos separada la sala estéril de cirugía de tejidos blandos de la mesa de odontología. Priorizamos el control de temperatura y el manejo del dolor en todo momento.',
      image: 'assets/img/facility-surgery.jpg',
      alt: 'Personal veterinario colocando un vendaje protector a una gata con faja posquirúrgica',
      specs: [
        'Anestesia inhalatoria con isoflurano y monitor multiparámetro',
        'Cunas térmicas para una recuperación estable y sin frío',
        'Equipo dental ultrasónico y radiografía intraoral propia',
        'Seguimiento posoperatorio directo con el médico cirujano'
      ]
    },
    {
      id: 'laboratorio',
      num: '04',
      label: 'Laboratorio propio',
      title: 'Resultados confiables en menos de 40 minutos',
      desc: 'Tener laboratorio interno nos permite actuar rápido en urgencias y confirmar que tu mascota está lista para anestesia el mismo día del procedimiento.',
      image: 'assets/img/facility-lab.jpg',
      alt: 'Laboratorio clínico veterinario equipado con microscopio óptico y material de análisis diagnóstico',
      specs: [
        'Cuadro hemático y química sanguínea en cerca de 20 minutos',
        'Microscopio óptico para citologías de piel, oídos y nódulos',
        'Cadena de frío controlada diariamente para biológicos y vacunas',
        'Historial digital de exámenes para comparar evolución en el tiempo'
      ]
    }
  ],

  team: [
    {
      id: 'dra-carolina',
      name: 'Dra. Carolina Mendoza Pardo',
      role: 'Directora Médica · Odontología',
      license: 'T.P. COMVEZCOL 18429 · Univ. Nacional',
      image: 'assets/img/team-elena.jpg',
      alt: 'Retrato de la Dra. Carolina Mendoza Pardo con bata médica blanca y estetoscopio sonriendo en consultorio',
      quote: 'Explicar las cosas claro y sin rodeos le quita gran parte de la angustia a cualquier consulta.'
    },
    {
      id: 'dr-julian',
      name: 'Dr. Julián Rueda Castro',
      role: 'Cirugía y Diagnóstico por Imagen',
      license: 'T.P. COMVEZCOL 16204 · Univ. de Antioquia',
      image: 'assets/img/team-andres.jpg',
      alt: 'Retrato del Dr. Julián Rueda Castro revisando exámenes digitales en bata blanca con estetoscopio',
      quote: 'Una buena cirugía empieza con exámenes completos y termina cuando el paciente come tranquilo en casa.'
    },
    {
      id: 'dra-laura',
      name: 'Dra. Laura Patricia Gómez',
      role: 'Medicina Felina y Preventiva',
      license: 'T.P. COMVEZCOL 21950 · Cat Friendly',
      image: 'assets/img/team-sofia.jpg',
      alt: 'Retrato de la Dra. Laura Patricia Gómez con gafas, bata blanca, estetoscopio y carpeta clínica',
      quote: 'Cuando respetamos el tiempo de un gato, se deja revisar mucho mejor y no sufre.'
    },
    {
      id: 'dr-felipe',
      name: 'Dr. Felipe Mantilla Ortiz',
      role: 'Urgencias y Hospitalización 24/7',
      license: 'T.P. COMVEZCOL 19380 · UDES',
      image: 'assets/img/team-mateo.jpg',
      alt: 'Retrato del Dr. Felipe Mantilla Ortiz con bata blanca y estetoscopio en consultorio hospitalario luminoso',
      quote: 'En una urgencia mantenemos la cabeza fría para actuar a tiempo y mantener informada a la familia.'
    }
  ],

  plans: [
    {
      id: 'plan-cachorro',
      name: 'Plan Primer Año',
      forWho: 'Cachorros y gatitos de 2 a 12 meses que inician su esquema de vacunas.',
      monthly: 79000,
      annual: 790000,
      featured: false,
      features: [
        '4 consultas pediátricas de control y crecimiento',
        'Esquema básico de vacunación (según especie)',
        'Desparasitación interna y externa del primer año',
        'Revisión de dientes y guía de alimentación',
        '10 % de descuento en esterilización programada'
      ]
    },
    {
      id: 'plan-integral',
      name: 'Plan Bienestar Integral',
      forWho: 'Perros y gatos adultos (1 a 7 años) con prevención médica completa.',
      monthly: 109000,
      annual: 1090000,
      featured: true,
      badge: 'Más elegido',
      features: [
        'Consultas de medicina general ilimitadas con cita',
        'Vacunas anuales de refuerzo incluidas',
        'Desparasitación trimestral interna y externa',
        '1 cuadro hemático y química básica al año',
        '15 % de descuento en profilaxis dental e imagenología'
      ]
    },
    {
      id: 'plan-senior',
      name: 'Plan Senior 7+',
      forWho: 'Mascotas de 7 años o más que necesitan controles semestrales.',
      monthly: 139000,
      annual: 1390000,
      featured: false,
      features: [
        'Consultas geriátricas ilimitadas y manejo del dolor',
        '2 perfiles sanguíneos completos (renal y hepático) al año',
        '1 ecografía abdominal o control de presión arterial anual',
        'Evaluación dental y nutricional cada 6 meses',
        'Prioridad en atención telefónica y laboratorio interno'
      ]
    }
  ],

  triage: {
    perro: {
      rojo: [
        { id: 'd-resp', label: 'Dificultad para respirar, encías moradas o muy pálidas' },
        { id: 'd-conv', label: 'Convulsiones o pérdida de conocimiento' },
        { id: 'd-abd', label: 'Abdomen muy hinchado, duro o arcadas sin vómito' },
        { id: 'd-tox', label: 'Comió chocolate, medicamentos humanos, uvas o veneno' },
        { id: 'd-trauma', label: 'Atropello, caída fuerte o sangrado que no se detiene' }
      ],
      amarillo: [
        { id: 'd-vom', label: 'Vómito o diarrea repetidos (más de 3 veces en 12 horas)' },
        { id: 'd-dec', label: 'Decaimiento marcado o fiebre evidente' },
        { id: 'd-coj', label: 'Cojera repentina sin poder apoyar la pata' },
        { id: 'd-ojo', label: 'Ojo muy cerrado, rojo o con secreción espesa' }
      ],
      verde: [
        { id: 'd-sarro', label: 'Mal aliento o sarro visible sin sangrado' },
        { id: 'd-rasca', label: 'Rasquiña leve o caída gradual de pelo' },
        { id: 'd-prev', label: 'Vacunas pendientes, control de peso o chequeo anual' }
      ]
    },
    gato: {
      rojo: [
        { id: 'c-orina', label: 'Va varias veces al arenero sin poder orinar o maúlla de dolor' },
        { id: 'c-resp', label: 'Respira con la boca abierta o jadea estando quieto' },
        { id: 'c-tox', label: 'Contacto con lirios, medicamentos humanos o pipetas para perro' },
        { id: 'c-par', label: 'Pérdida repentina de fuerza en las patas traseras' },
        { id: 'c-trauma', label: 'Caída de altura o sangrado activo' }
      ],
      amarillo: [
        { id: 'c-comida', label: 'Más de 24 horas sin probar alimento' },
        { id: 'c-vom', label: 'Vómitos frecuentes o diarrea con sangre' },
        { id: 'c-esconde', label: 'Se esconde de forma inusual y evita que lo toquen' },
        { id: 'c-ojo', label: 'Ojo entreabierto, lagrimeo fuerte o secreción nasal' }
      ],
      verde: [
        { id: 'c-boca', label: 'Molestia leve al comer concentrado o sarro acumulado' },
        { id: 'c-pelo', label: 'Bolas de pelo ocasionales o revisión de pelaje' },
        { id: 'c-prev', label: 'Control renal preventivo o refuerzo anual de vacunas' }
      ]
    },
    verdicts: {
      none: {
        badge: 'Evaluación inicial',
        title: 'Marca uno o varios síntomas para orientarte',
        text: 'Esta guía te ayuda a saber si conviene venir de inmediato a urgencias 24/7, pedir cita prioritaria hoy o agendar una consulta normal.',
        dos: [
          'Fíjate si respira con calma y responde a tu voz.',
          'Ten presente su edad, peso aproximado y medicamentos actuales.',
          'Si tienes dudas, llámanos y un médico te orienta.'
        ]
      },
      rojo: {
        badge: 'Prioridad roja · Emergencia inmediata',
        title: 'Ven de inmediato a Urgencias 24/7',
        text: 'Estos signos pueden agravarse en poco tiempo. Avísanos en camino para tener oxígeno y el box listos cuando llegues a Cabecera.',
        dos: [
          'No le des medicamentos humanos ni remedios caseros.',
          'No fuerces agua ni comida si hay vómito, jadeo o somnolencia.',
          'Si sospechas intoxicación, trae el empaque, planta o foto exacta.',
          'Trasládalo en guacal firme o envuelto en una cobija sin movimientos bruscos.'
        ]
      },
      amarillo: {
        badge: 'Prioridad ámbar · Atención hoy',
        title: 'Conviene revisarlo en las próximas horas',
        text: 'No parece un cuadro de riesgo vital inmediato, pero dejar pasar días puede empeorarlo o deshidratarlo. Pide turno prioritario hoy.',
        dos: [
          'Ofrece agua fresca en pequeñas tomas si no está vomitando seguido.',
          'Vigila si aparecen nuevos signos de dolor, jadeo o decaimiento.',
          'Anota a qué hora empezó el malestar y toma foto si ayuda (ej. ojo o herida).'
        ]
      },
      verde: {
        badge: 'Prioridad verde · Consulta programable',
        title: 'Puedes agendar una cita normal con calma',
        text: 'Por lo que marcas, se puede resolver en una consulta programada en el consultorio correspondiente, con revisión completa y plan claro.',
        dos: [
          'Sigue su rutina normal de comida e hidratación.',
          'Trae el carnet de vacunación o exámenes anteriores si los tienes.',
          'Si el síntoma empeora antes de la fecha, vuelve a hacer este triaje.'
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
      text: 'Llegamos de madrugada porque Bruno se comió unas pastillas de la mesa de noche. Cuando llamamos ya tenían todo listo, nos explicaron bien qué seguía y no nos cobraron cosas de más. Ya está perfecto.'
    },
    {
      author: 'Jorge y Valeria Tello',
      pet: 'Tutores de Mía · Gata Europea, 9 años',
      category: 'gatos',
      categoryLabel: 'Gatos',
      date: 'Hace 1 mes',
      rating: 5,
      text: 'Mía siempre vomitaba de los nervios al bajarla del carro. Acá la pasaron directo al cuarto de gatos, sin perros cerca y con mantas tibias. Por primera vez regresó tranquila después de tomarle muestras.'
    },
    {
      author: 'Claudia Navarro',
      pet: 'Tutora de Tango · Salchicha, 10 años',
      category: 'odonto',
      categoryLabel: 'Odontología y Cirugía',
      date: 'Hace 1 mes',
      rating: 5,
      text: 'Me daba miedo la anestesia por la edad de Tango, pero la Dra. Carolina me mostró los resultados de sangre y las radiografías de sus muelas. Apenas despertó me enviaron foto. Ahora come feliz.'
    },
    {
      author: 'Ricardo Fuentes',
      pet: 'Tutor de Canela · Criolla, 3 años',
      category: 'perros',
      categoryLabel: 'Perros',
      date: 'Hace 2 meses',
      rating: 5,
      text: 'En otra parte me pidieron un montón de exámenes antes de mirarle bien el oído. Aquí revisaron la muestra en microscopio en media hora, dieron con la bacteria y a la semana Canela ya no se rascaba.'
    },
    {
      author: 'Fernanda Quiroz',
      pet: 'Tutora de Simón · Gato Siamés, 2 años',
      category: 'gatos',
      categoryLabel: 'Gatos',
      date: 'Hace 2 meses',
      rating: 5,
      text: 'Lo esterilizamos en San Lucas y todo salió muy bien: presupuesto claro desde antes, faja cómoda en lugar de cono y revisión a los 10 días incluida. Se nota el buen trato.'
    },
    {
      author: 'Héctor Salgado',
      pet: 'Tutor de Rocco · Bulldog Francés, 5 años',
      category: 'odonto',
      categoryLabel: 'Odontología y Cirugía',
      date: 'Hace 3 meses',
      rating: 5,
      text: 'Tienen mucho cuidado con los Bulldogs. Le hicieron la limpieza dental con monitoreo todo el tiempo y me entregaron por escrito cómo cuidarle los dientes en casa.'
    }
  ],

  articles: [
    {
      id: 'art-dental',
      category: 'Odontología',
      readTime: '4 min de lectura',
      title: '5 señales de que tu perro o gato puede tener dolor dental',
      excerpt: 'Casi nunca dejan de comer de un día para otro. Mira qué cambios pequeños conviene vigilar en casa.',
      image: 'assets/img/article-dental.jpg',
      alt: 'Perro saludable sonriendo en consulta veterinaria mostrando dientes blancos y encías rosadas',
      paragraphs: [
        'Muchas personas creen que si su perro o gato sigue comiendo concentrado es porque la boca está sana. En realidad, por instinto disimulan el dolor dental hasta que el problema está bastante avanzado.',
        'La enfermedad periodontal empieza debajo de la encía, donde el cepillo no llega. Atenderla a tiempo evita extracciones grandes y ayuda a proteger riñones y corazón.'
      ],
      heading: 'Detalles a los que vale la pena poner atención',
      bullets: [
        'Mal aliento persistente que no mejora al cambiar de alimento.',
        'Masticar solo de un lado o dejar caer bolitas de concentrado.',
        'Encías muy rojas o una línea fina de sangre en el borde del diente.',
        'Frotarse la cara con la pata o evitar que le toquen el hocico.',
        'Babeo más frecuente, sobre todo en gatos adultos y mayores.'
      ],
      closing: 'En consulta revisamos dientes y encías con calma; si hay sarro moderado o avanzado, recomendamos radiografía intraoral para ver el estado real de las raíces.'
    },
    {
      id: 'art-felino',
      category: 'Bienestar Felino',
      readTime: '3 min de lectura',
      title: 'Cómo acostumbrar al gato al guacal antes de la cita',
      excerpt: 'Un par de ajustes dos días antes evitan peleas en casa y hacen la consulta mucho más tranquila.',
      image: 'assets/img/facility-feline.jpg',
      alt: 'Gatica tricolor siendo pesada y revisada suavemente con guantes en consulta felina',
      paragraphs: [
        'Si el guacal solo sale del clóset cuando toca ir al veterinario, tu gato lo va a asociar enseguida con el carro y los olores raros de la calle.',
        'Prepararlo con tiempo baja el estrés y permite tomar exámenes más exactos, porque el miedo suele alterar el pulso y subir la glucosa temporalmente.'
      ],
      heading: 'Tres pasos sencillos que ayudan bastante',
      bullets: [
        'Déjalo abierto en una esquina tranquila con una cobija con su olor y unos premios.',
        'Si vas a comprar uno, prefiere los de tapa desmontable para revisarlo sin sacarlo a la fuerza.',
        'Durante el viaje en carro tápalo con una tela delgada para reducir ruidos y estímulos.'
      ],
      closing: 'En nuestra sede de Cabecera te esperamos en el área exclusiva para gatos, separada del ingreso de perros.'
    },
    {
      id: 'art-toxicos',
      category: 'Prevención en casa',
      readTime: '4 min de lectura',
      title: 'Alimentos y plantas comunes en casa que pueden intoxicarlos',
      excerpt: 'Lista rápida para tener a mano y saber cuándo ir directo a urgencias.',
      image: 'assets/img/article-exam.jpg',
      alt: 'Médico veterinario revisando con cuidado los ojos y el hocico de un perro en consulta',
      paragraphs: [
        'Muchas de las intoxicaciones que llegan en la noche ocurren con cosas cotidianas de la cocina, el botiquín o un ramo de flores en la sala.',
        'Saber qué alejar de su alcance, y nunca provocar el vómito sin indicación médica, puede cambiar por completo la evolución.'
      ],
      heading: 'Elementos de mayor riesgo en casa',
      bullets: [
        'Lirios y azucenas en gatos: incluso el polen en las patas puede causar falla renal grave.',
        'Chocolate oscuro, uvas, pasas, cebolla, ajo y chicles con xilitol en perros.',
        'Ibuprofeno, acetaminofén y naproxeno de uso humano.',
        'Pipetas antipulgas de perro aplicadas por error en gatos.'
      ],
      closing: 'Ante cualquier sospecha llámanos al 607 645 9911 y trae el empaque o una foto clara de la etiqueta.'
    }
  ],

  faqs: [
    {
      q: '¿Atienden urgencias sin cita en la madrugada o festivos?',
      a: 'Sí. Tenemos médico veterinario de turno presencial las 24 horas en Cabecera del Llano, incluidos domingos y festivos. Si puedes, llámanos al salir para tener el box listo.'
    },
    {
      q: '¿Cuánto dura una consulta general y qué incluye?',
      a: 'Agendamos 30 minutos para perros y 35 minutos para gatos. Incluye examen físico completo, toma de constantes, recomendación preventiva y fórmula por escrito enviada al correo o WhatsApp.'
    },
    {
      q: '¿Qué exámenes solicitan antes de una limpieza dental o cirugía?',
      a: 'Por seguridad pedimos cuadro hemático y química sanguínea básica. En pacientes senior o con soplo cardíaco podemos sugerir radiografía de tórax o valoración previa.'
    },
    {
      q: '¿Puedo estar con mi mascota durante la consulta?',
      a: 'Claro que sí, en consulta general y vacunas tu compañía ayuda a tranquilizarlos. Para rayos X o ciertos procedimientos te pediremos esperar unos minutos en sala.'
    },
    {
      q: '¿Me dan presupuesto antes de hacer exámenes u hospitalizar?',
      a: 'Siempre. Salvo maniobras inmediatas para estabilizar una emergencia vital, te explicamos cada concepto y te entregamos el valor estimado antes de realizar cualquier cobro.'
    },
    {
      q: '¿Qué medios de pago aceptan y emiten factura electrónica?',
      a: 'Recibimos efectivo, datáfono (débito y crédito), transferencia bancaria, Nequi y Daviplata. También expedimos factura electrónica y soportes clínicos para reembolso de seguros de mascotas.'
    }
  ]
};
