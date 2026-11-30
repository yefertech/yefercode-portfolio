// Editorial walkthroughs derived from the project READMEs and portfolio catalogue.
export type Entry=[string,string,string,string,string];
export type Workflow={kind:'hub'|'linear'|'branch'|'cycle';scenario:[string,string];value:[string,string];steps:Entry[];modules:Entry[]};
export const workflows:Record<string,Workflow>={
  "Gobernux": {
    "kind": "hub",
    "scenario": [
      "Un supervisor necesita revisar el cumplimiento de un contrato y preparar el informe de pago.",
      "A supervisor needs to review contract compliance and prepare a payment report."
    ],
    "value": [
      "Expediente organizado, obligaciones vinculadas y documentación de soporte para el seguimiento.",
      "An organized file, linked obligations and supporting documentation for monitoring."
    ],
    "steps": [
      [
        "Contrato",
        "Contract",
        "Registrar contratista, supervisor, objeto y estado del contrato.",
        "Record the contractor, supervisor, scope and contract status.",
        "file"
      ],
      [
        "Presupuesto",
        "Budget",
        "Relacionar disponibilidades, rubros y fuentes con la gestión contractual.",
        "Relate budget availability, line items and funding sources to contracting.",
        "database"
      ],
      [
        "Ejecución",
        "Execution",
        "Consultar obligaciones, modificaciones, actividades y evidencias de cumplimiento.",
        "Review obligations, amendments, activities and evidence of compliance.",
        "check"
      ],
      [
        "Pago",
        "Payment",
        "Preparar informes de gestión y supervisión, facturas y retenciones.",
        "Prepare activity and supervision reports, invoices and withholdings.",
        "money"
      ],
      [
        "Reporte",
        "Reporting",
        "Exportar documentos PDF o Excel; aplicar firmas autorizadas según permisos.",
        "Export PDF or Excel documents; apply authorized signatures according to permissions.",
        "chart"
      ]
    ],
    "modules": [
      [
        "Contratación",
        "Contract management",
        "Creación, edición, consulta y seguimiento de contratos, prórrogas, suspensiones y terminaciones.",
        "Create, edit, search and track contracts, extensions, suspensions and terminations.",
        "file"
      ],
      [
        "Presupuesto y CDP",
        "Budget and CDP",
        "Organizar disponibilidades presupuestales, rubros, fuentes y metas para contextualizar compromisos.",
        "Organize budget availability, line items, sources and targets to contextualize commitments.",
        "database"
      ],
      [
        "Supervisión",
        "Supervision",
        "Relacionar obligaciones, actividades y soportes con informes de gestión y cumplimiento.",
        "Link obligations, activities and supporting evidence to management and compliance reports.",
        "check"
      ],
      [
        "Pagos y retenciones",
        "Payments and withholding",
        "Gestionar facturas, reportes por periodo y declaraciones de retención en la fuente.",
        "Manage invoices, periodic reports and withholding declarations.",
        "money"
      ],
      [
        "Documentos y firmas",
        "Documents and signatures",
        "Generar documentos y controlar la aplicación de firmas de usuarios autorizados.",
        "Generate documents and control the application of authorized user signatures.",
        "file"
      ],
      [
        "Usuarios y agenda",
        "Users and agenda",
        "Administrar roles y dependencias, consultar pendientes y configurar resúmenes de alertas.",
        "Manage roles and departments, review pending items and configure alert summaries.",
        "shield"
      ]
    ]
  },
  "Ventanix": {
    "kind": "linear",
    "scenario": [
      "Una dependencia recibe una solicitud ciudadana y necesita organizar su trámite desde la recepción hasta la respuesta.",
      "A department receives a citizen request and needs to organize its handling from receipt to response."
    ],
    "value": [
      "Un recorrido de radicación, asignación y seguimiento con estados y términos identificables; prototipo en desarrollo.",
      "A registration, assignment and tracking workflow with identifiable statuses and deadlines; prototype in development."
    ],
    "steps": [
      [
        "Recepción",
        "Receipt",
        "Identificar una comunicación efectivamente recibida y registrar sus datos.",
        "Identify actual incoming correspondence and record its details.",
        "file"
      ],
      [
        "Clasificación",
        "Classification",
        "Determinar el tipo de solicitud o comunicación para orientar el trámite.",
        "Determine the request or correspondence type to guide processing.",
        "folder"
      ],
      [
        "Asignación",
        "Assignment",
        "Relacionar la solicitud con la dependencia responsable de gestionarla.",
        "Associate the request with the responsible department.",
        "users"
      ],
      [
        "Seguimiento",
        "Tracking",
        "Consultar estado y término aplicable, distinguiendo pendientes y respuestas.",
        "Review status and applicable deadline, distinguishing pending and answered items.",
        "clock"
      ],
      [
        "Cierre",
        "Closure",
        "Registrar la respuesta y conservar la trazabilidad del trámite.",
        "Record the response and retain the processing history.",
        "check"
      ]
    ],
    "modules": [
      [
        "Radicación",
        "Registration",
        "Organizar registros de entrada y consulta de comunicaciones, diferenciando datos reales de filas vacías.",
        "Organize incoming records and correspondence retrieval, distinguishing actual records from empty rows.",
        "file"
      ],
      [
        "Tipologías PQRSD",
        "Request categories",
        "Clasificar peticiones, quejas, reclamos, sugerencias y otras comunicaciones según su naturaleza.",
        "Classify petitions, complaints, claims, suggestions and other correspondence according to type.",
        "folder"
      ],
      [
        "Dependencias",
        "Departments",
        "Configurar unidades responsables y orientar la distribución del trabajo.",
        "Configure responsible units and guide work distribution.",
        "users"
      ],
      [
        "Términos y estados",
        "Deadlines and statuses",
        "Controlar el recorrido de atención mediante estados y fechas de seguimiento.",
        "Track handling through statuses and follow-up dates.",
        "clock"
      ],
      [
        "Indicadores",
        "Indicators",
        "Visualizar la información de correspondencia para facilitar el seguimiento de pendientes.",
        "Visualize correspondence data to support monitoring of pending items.",
        "chart"
      ],
      [
        "Integraciones previstas",
        "Planned integrations",
        "Google Sheets, Drive, Supabase e identidad Google forman parte del diseño de integración del prototipo.",
        "Google Sheets, Drive, Supabase and Google identity are part of the prototype integration design.",
        "database"
      ]
    ]
  },
  "TerrUX": {
    "kind": "branch",
    "scenario": [
      "Un equipo de planeación necesita relacionar una meta del Plan de Desarrollo con su programación anual y los proyectos BPIN asociados.",
      "A planning team needs to relate a Development Plan target to its annual schedule and associated BPIN projects."
    ],
    "value": [
      "Una lectura trazable del compromiso, las fuentes y la ejecución financiera, sin duplicar montos ni confundir avance físico con presupuesto.",
      "A traceable view of commitments, sources and financial execution without duplicating amounts or confusing physical progress with budget."
    ],
    "steps": [
      [
        "Fuentes",
        "Sources",
        "Importar Plan Indicativo y POAI con versiones identificables.",
        "Import the Indicative Plan and annual investment plan with identifiable versions.",
        "file"
      ],
      [
        "Plan Maestro",
        "Master plan",
        "Relacionar metas, programación y proyectos BPIN mediante el modelo maestro.",
        "Relate targets, schedules and BPIN projects through the master model.",
        "folder"
      ],
      [
        "Conciliación",
        "Reconciliation",
        "Contrastar fuentes con evidencia presupuestal y gestionar conflictos.",
        "Compare sources with budget evidence and manage conflicts.",
        "check"
      ],
      [
        "Presupuesto",
        "Budget",
        "Integrar la Pasiva seleccionada y consultar indicadores con fórmulas visibles.",
        "Integrate the selected budget execution source and review indicators with visible formulas.",
        "money"
      ],
      [
        "Análisis",
        "Analysis",
        "Consultar fichas, alertas, calidad y trazabilidad del corte.",
        "Review records, alerts, quality and source traceability.",
        "chart"
      ]
    ],
    "modules": [
      [
        "Planeación",
        "Planning",
        "Modelo de Plan de Desarrollo, metas producto y programación anual física y financiera.",
        "Development Plan, product targets and annual physical and financial scheduling model.",
        "folder"
      ],
      [
        "Plan Maestro",
        "Master plan",
        "Ficha integral con estructura MGA, indicador, fuentes, programación, conciliaciones e historial.",
        "Comprehensive target record with MGA structure, indicator, sources, schedule, reconciliation and history.",
        "file"
      ],
      [
        "Proyectos BPIN",
        "BPIN projects",
        "Banco de proyectos con documentación, responsables y relaciones muchos-a-muchos con metas.",
        "Project bank with documentation, responsible parties and many-to-many target relationships.",
        "database"
      ],
      [
        "Conciliación de fuentes",
        "Source reconciliation",
        "Importadores versionados, conflictos, resoluciones e historial inmutable.",
        "Versioned importers, conflicts, resolutions and immutable history.",
        "check"
      ],
      [
        "Ejecución presupuestal",
        "Budget execution",
        "Motor Pasivas, control de integridad financiera y alertas parametrizables.",
        "Budget execution engine, financial integrity checks and configurable alerts.",
        "money"
      ],
      [
        "Calidad y permisos",
        "Quality and permissions",
        "Calidad separada del cumplimiento, autorización por capacidades y manual integrado.",
        "Quality separated from compliance, capability-based authorization and integrated manual.",
        "shield"
      ]
    ]
  },
  "Nexus": {
    "kind": "hub",
    "scenario": [
      "Un profesional TIC revisa un instrumento de Gobierno Digital, identifica su estado y adjunta evidencia de trabajo.",
      "An ICT professional reviews a digital-government instrument, identifies its status and attaches work evidence."
    ],
    "value": [
      "Gestión TIC organizada en una base local-first con seguimiento, documentación y respaldo.",
      "Organized ICT management in a local-first workspace with tracking, documentation and backup."
    ],
    "steps": [
      [
        "Catálogo TIC",
        "ICT catalogue",
        "Seleccionar el instrumento o control institucional aplicable.",
        "Select the applicable institutional instrument or control.",
        "folder"
      ],
      [
        "Verificación",
        "Verification",
        "Revisar acciones esperadas, periodicidad, responsables y checklist.",
        "Review expected actions, frequency, responsibilities and checklist.",
        "check"
      ],
      [
        "Evidencias",
        "Evidence",
        "Registrar estados, fechas, enlaces, observaciones y adjuntos.",
        "Record statuses, dates, links, observations and attachments.",
        "file"
      ],
      [
        "Diagnóstico",
        "Assessment",
        "Consultar autodiagnóstico y herramientas de seguimiento como ITA e ISO 27001.",
        "Review self-assessment and tracking tools such as ITA and ISO 27001.",
        "shield"
      ],
      [
        "Respaldo",
        "Backup",
        "Exportar reportes y respaldar datos y adjuntos locales.",
        "Export reports and back up local data and attachments.",
        "database"
      ]
    ],
    "modules": [
      [
        "Gobierno Digital",
        "Digital government",
        "Catálogo de instrumentos, políticas, planes y verificaciones de implementación.",
        "Catalogue of instruments, policies, plans and implementation checks.",
        "folder"
      ],
      [
        "Seguridad y MSPI",
        "Security and MSPI",
        "Seguimiento de controles, riesgos, privacidad, SoA y auditoría ISO/IEC 27001.",
        "Track controls, risks, privacy, SoA and ISO/IEC 27001 auditing.",
        "shield"
      ],
      [
        "Transparencia e ITA",
        "Transparency and ITA",
        "Organizar evidencias por criterio y consultar progreso interno del indicador.",
        "Organize evidence by criterion and review internal indicator progress.",
        "chart"
      ],
      [
        "Datos y SGDEA",
        "Data and digital records",
        "Rutas complementarias para datos abiertos y gestión documental digital.",
        "Complementary implementation paths for open data and digital records.",
        "database"
      ],
      [
        "Operación TI",
        "IT operations",
        "Guías Zentyal, migración de perfiles a Active Directory, bitácoras y Plan Maestro.",
        "Zentyal guides, Active Directory profile migration, logs and master plan.",
        "monitor"
      ],
      [
        "Reportes y respaldo",
        "Reports and backup",
        "Persistencia local, adjuntos IndexedDB, impresión y respaldo completo.",
        "Local persistence, IndexedDB attachments, printing and full backup.",
        "file"
      ]
    ]
  },
  "IRIS": {
    "kind": "linear",
    "scenario": [
      "Un participante consulta un escenario didáctico de ciberseguridad y revisa una demostración sintética de respuesta.",
      "A participant reviews an educational cybersecurity scenario and a synthetic response demonstration."
    ],
    "value": [
      "Preparación mediante escenarios controlados; el motor de ejecución y evaluación pedagógica continúa en desarrollo.",
      "Preparedness through controlled scenarios; the training execution and assessment engine remains under development."
    ],
    "steps": [
      [
        "Acceso",
        "Access",
        "Ingresar mediante la configuración de administrador e identidad de la aplicación.",
        "Enter through administrator setup and application identity.",
        "shield"
      ],
      [
        "Catálogo",
        "Catalogue",
        "Consultar las versiones publicadas de escenarios.",
        "Browse published scenario versions.",
        "folder"
      ],
      [
        "Escenario",
        "Scenario",
        "Revisar el contexto y el detalle del ejercicio.",
        "Review the context and exercise details.",
        "file"
      ],
      [
        "Demostración",
        "Demonstration",
        "Explorar la respuesta sintética disponible en el panel protegido.",
        "Explore the synthetic response available in the protected dashboard.",
        "monitor"
      ],
      [
        "Evaluación prevista",
        "Planned assessment",
        "El modelo prepara decisiones, evidencias y evaluaciones por criterio para una futura ejecución funcional.",
        "The model prepares decisions, evidence and criterion-based assessments for future functional execution.",
        "chart"
      ]
    ],
    "modules": [
      [
        "Identidad",
        "Identity",
        "Alta inicial del administrador, inicio de sesión y acceso protegido.",
        "Initial administrator setup, sign-in and protected access.",
        "shield"
      ],
      [
        "Escenarios y versiones",
        "Scenarios and versions",
        "Catálogo de versiones publicadas y detalle de escenarios didácticos.",
        "Catalogue of published versions and educational scenario details.",
        "folder"
      ],
      [
        "Demostración sintética",
        "Synthetic demonstration",
        "Panel de respuesta con información sintética para explicar la preparación ante incidentes.",
        "Response dashboard with synthetic information to explain incident preparedness.",
        "monitor"
      ],
      [
        "Modelo pedagógico en desarrollo",
        "Training model in development",
        "Persistencia de asignaciones, sesiones, etapas y decisiones como base del futuro motor.",
        "Persistence for assignments, sessions, stages and decisions as a foundation for the future engine.",
        "check"
      ],
      [
        "Evidencia y evaluación previstas",
        "Planned evidence and assessment",
        "Esquema de eventos, reportes, alertas y evaluaciones; todavía sin recorrido de ejecución funcional.",
        "Event, report, alert and assessment schema; no functional execution workflow yet.",
        "chart"
      ]
    ]
  },
  "Inventux": {
    "kind": "cycle",
    "scenario": [
      "Un custodio recibe un equipo institucional, consulta su identificación y registra una entrega o devolución.",
      "A custodian receives institutional equipment, checks its identifier and records a handover or return."
    ],
    "value": [
      "Información de activos y movimientos organizada para mantener control y trazabilidad.",
      "Organized asset and movement information to support control and traceability."
    ],
    "steps": [
      [
        "Registro",
        "Registration",
        "Incorporar el activo al inventario y sus catálogos asociados.",
        "Add the asset to inventory and related catalogues.",
        "database"
      ],
      [
        "Identificación",
        "Identification",
        "Localizar el activo mediante consulta o identificación QR.",
        "Locate the asset through search or QR identification.",
        "search"
      ],
      [
        "Custodia",
        "Custody",
        "Registrar la entrega o asignación al responsable.",
        "Record handover or assignment to the custodian.",
        "users"
      ],
      [
        "Movimiento",
        "Movement",
        "Gestionar préstamos, devoluciones y cambios de custodia.",
        "Manage loans, returns and custody changes.",
        "check"
      ],
      [
        "Control",
        "Control",
        "Consultar mantenimiento, auditoría física, reportes y respaldos.",
        "Review maintenance, physical audit, reports and backups.",
        "chart"
      ]
    ],
    "modules": [
      [
        "Inventario",
        "Inventory",
        "Administrar activos, catálogos y consultas de identificación.",
        "Manage assets, catalogues and identification searches.",
        "database"
      ],
      [
        "Custodia y préstamos",
        "Custody and loans",
        "Registrar entregas, devoluciones y responsables para seguir los movimientos.",
        "Record handovers, returns and custodians to track movements.",
        "users"
      ],
      [
        "Consumibles y licencias",
        "Consumables and licenses",
        "Organizar accesorios, componentes, consumibles y licencias de software.",
        "Organize accessories, components, consumables and software licenses.",
        "folder"
      ],
      [
        "Mantenimiento",
        "Maintenance",
        "Consultar registros de mantenimiento y necesidades de soporte.",
        "Review maintenance records and support needs.",
        "monitor"
      ],
      [
        "Auditoría física",
        "Physical audit",
        "Facilitar verificaciones de activos y contraste con registros de inventario.",
        "Support asset checks against inventory records.",
        "check"
      ],
      [
        "Administración y respaldo",
        "Administration and backup",
        "Controlar permisos, reportes y respaldos; la recuperación requiere prueba real.",
        "Manage permissions, reporting and backups; recovery requires a real test.",
        "shield"
      ]
    ]
  },
  "SedeUX": {
    "kind": "linear",
    "scenario": [
      "Un editor necesita preparar un documento institucional para publicarlo en una sección del portal.",
      "An editor needs to prepare an institutional document for publication in a portal section."
    ],
    "value": [
      "Borrador editorial revisado y destino organizado; la publicación final y su confirmación permanecen manuales.",
      "Reviewed editorial draft and organized destination; final publication and confirmation remain manual."
    ],
    "steps": [
      [
        "Importación",
        "Import",
        "Seleccionar archivos y detectar duplicados mediante SHA-256.",
        "Select files and detect duplicates using SHA-256.",
        "file"
      ],
      [
        "Extracción",
        "Extraction",
        "Leer texto documental y aplicar OCR local cuando corresponde.",
        "Extract document text and apply local OCR when appropriate.",
        "search"
      ],
      [
        "Clasificación",
        "Classification",
        "Proponer destino mediante reglas locales o IA con consentimiento por documento.",
        "Suggest a destination using local rules or AI with per-document consent.",
        "folder"
      ],
      [
        "Revisión",
        "Review",
        "Editar título, fecha, descripción y ruta editorial antes de aprobar la preparación.",
        "Edit title, date, description and editorial route before approving preparation.",
        "check"
      ],
      [
        "Publicación manual",
        "Manual publication",
        "Abrir el panel, publicar manualmente y registrar la URL comprobada.",
        "Open the panel, publish manually and record the verified URL.",
        "globe"
      ]
    ],
    "modules": [
      [
        "Biblioteca y duplicados",
        "Library and duplicates",
        "Importación múltiple y hashes SHA-256, conservando los originales en su ubicación.",
        "Multiple-file import and SHA-256 hashes, retaining originals in their location.",
        "file"
      ],
      [
        "Catálogo de destinos",
        "Destination catalogue",
        "Organizar secciones del CMS y revisar candidatos de enlaces públicos.",
        "Organize CMS sections and review public link candidates.",
        "folder"
      ],
      [
        "Motor documental",
        "Document engine",
        "Extraer texto PDF, DOCX y XLSX y aplicar OCR local en español.",
        "Extract PDF, DOCX and XLSX text and apply local Spanish OCR.",
        "search"
      ],
      [
        "Clasificación asistida",
        "Assisted classification",
        "Reglas locales o OpenRouter con consentimiento explícito y revisión humana.",
        "Local rules or OpenRouter with explicit consent and human review.",
        "monitor"
      ],
      [
        "Preparación editorial",
        "Editorial preparation",
        "Validar ruta, título, fecha y descripción antes de aprobar el borrador.",
        "Validate route, title, date and description before approving the draft.",
        "check"
      ],
      [
        "Navegación e historial",
        "Navigation and history",
        "Perfil Chrome separado, apertura del panel, bitácora y exportación CSV; publicación manual.",
        "Separate Chrome profile, panel access, logs and CSV export; manual publishing.",
        "globe"
      ]
    ]
  },
  "Don Cívico Digital": {
    "kind": "branch",
    "scenario": [
      "Una persona responsable de sensibilización elige una temática y prepara una actividad con material interactivo reutilizable.",
      "An awareness facilitator selects a topic and prepares an activity with reusable interactive material."
    ],
    "value": [
      "Recursos de aprendizaje y sensibilización reutilizables, con balance alimentado por datos reales.",
      "Reusable learning and awareness resources with reporting based on actual supplied data."
    ],
    "steps": [
      [
        "Explorar",
        "Explore",
        "Recorrer el mapa pixel art o la biblioteca de temáticas.",
        "Explore the pixel-art map or thematic library.",
        "globe"
      ],
      [
        "Seleccionar",
        "Select",
        "Elegir una misión, presentación, infografía o ejercicio disponible.",
        "Choose an available mission, presentation, infographic or exercise.",
        "folder"
      ],
      [
        "Interactuar",
        "Interact",
        "Avanzar por episodios y responder actividades cuando estén disponibles.",
        "Progress through episodes and answer activities where available.",
        "monitor"
      ],
      [
        "Reutilizar",
        "Reuse",
        "Editar y exportar los materiales compatibles para sensibilización.",
        "Edit and export supported awareness materials.",
        "file"
      ],
      [
        "Balance",
        "Reporting",
        "Completar el balance con datos aportados de las actividades y cuestionarios.",
        "Fill in the report with supplied activity and quiz data.",
        "chart"
      ]
    ],
    "modules": [
      [
        "Mapa pixel art",
        "Pixel-art map",
        "Explorar un entorno visual de Gachetá y sus recursos educativos.",
        "Explore a visual environment of Gachetá and its educational resources.",
        "globe"
      ],
      [
        "Biblioteca temática",
        "Thematic library",
        "Consultar 48 temáticas habilitadas y sus misiones.",
        "Browse 48 enabled topics and their missions.",
        "folder"
      ],
      [
        "Presentaciones",
        "Presentations",
        "Recorrer escenas educativas en HTML/React con opción Don Cívico ON/OFF.",
        "Explore HTML/React educational scenes with Don Cívico ON/OFF.",
        "monitor"
      ],
      [
        "Infografías editables",
        "Editable infographics",
        "Personalizar materiales construidos en React, CSS y SVG y exportarlos cuando corresponda.",
        "Customize React, CSS and SVG materials and export them when supported.",
        "file"
      ],
      [
        "Retos y cuestionarios",
        "Challenges and quizzes",
        "Participar en ejercicios prácticos y preguntas interactivas disponibles.",
        "Participate in available practical exercises and interactive questions.",
        "check"
      ],
      [
        "Balance de sensibilización",
        "Awareness reporting",
        "Registrar periodo, actividades, participantes y resultados sin inventar indicadores.",
        "Record period, activities, participants and results without inventing indicators.",
        "chart"
      ]
    ]
  },
  "Umbral": {
    "kind": "cycle",
    "scenario": [
      "Una persona selecciona su convocatoria, estudia una lección y practica antes de revisar sus errores.",
      "A learner selects a recruitment course, studies a lesson and practices before reviewing mistakes."
    ],
    "value": [
      "Aprendizaje progresivo con práctica, retroalimentación y progreso independiente por curso.",
      "Progressive learning with practice, feedback and independent progress per course."
    ],
    "steps": [
      [
        "Curso",
        "Course",
        "Elegir DIAN o Procuraduría y conservar el progreso separado.",
        "Choose DIAN or Procuraduría and keep progress separate.",
        "folder"
      ],
      [
        "Lección",
        "Lesson",
        "Recorrer unidades, módulos, contenidos y actividades de recuperación.",
        "Explore units, modules, content and retrieval activities.",
        "book"
      ],
      [
        "Práctica",
        "Practice",
        "Resolver preguntas, ejercicios adaptativos y laboratorios de casos.",
        "Answer questions, adaptive exercises and case laboratories.",
        "check"
      ],
      [
        "Simulacro",
        "Mock exam",
        "Realizar sesiones de evaluación con preguntas funcionales y revisar resultados.",
        "Complete assessment sessions with functional questions and review results.",
        "clock"
      ],
      [
        "Progreso",
        "Progress",
        "Consultar dominio, errores y avance; orientar el siguiente ciclo de estudio.",
        "Review mastery, mistakes and progress to guide the next study cycle.",
        "chart"
      ]
    ],
    "modules": [
      [
        "Biblioteca multi-curso",
        "Multi-course library",
        "DIAN Gestor II y Procuraduría Profesional Universitario con rutas independientes.",
        "DIAN Gestor II and Procuraduría Professional University-level role with independent learning paths.",
        "folder"
      ],
      [
        "Ruta de aprendizaje",
        "Learning path",
        "Unidades, módulos, lecciones y actividades de aprendizaje activo.",
        "Units, modules, lessons and active learning activities.",
        "book"
      ],
      [
        "Diagnóstico y práctica",
        "Diagnosis and practice",
        "Preguntas por habilidad, práctica adaptativa, errores y preguntas guardadas.",
        "Skill-based questions, adaptive practice, mistakes and saved questions.",
        "check"
      ],
      [
        "Casos integradores",
        "Integrated cases",
        "Expedientes didácticos que mantienen contexto durante decisiones encadenadas.",
        "Educational case files that preserve context across linked decisions.",
        "file"
      ],
      [
        "Simulacros",
        "Mock exams",
        "Sesiones de evaluación, revisión posterior, explicaciones y fuentes.",
        "Assessment sessions, post-review, explanations and sources.",
        "clock"
      ],
      [
        "Progreso y PWA",
        "Progress and PWA",
        "Estado local separado por curso, respaldo exportable y acceso offline instalable.",
        "Separate local state per course, exportable backup and installable offline access.",
        "database"
      ]
    ]
  }
};
