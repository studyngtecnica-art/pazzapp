const materias = [
    // =======================================================
    // --- MATERIAS DE PRIMER CICLO (Modalidad: comun - 1ro, 2do, 3ro) ---
    // =======================================================

    // --- PRIMER AÑO (1) ---
    {
        id: "mate1",
        year: 1,
        modalidad: "comun", // Materia común a todas las modalidades
        nombre: "Matemática Aplicada I",
        profesor: "Prof. Lopez",
        descripcion: "Introducción a funciones, álgebra y conceptos matemáticos básicos.",
        color: "#e74c3c", 
        temario: [{ id: 1, tema: "Teoría de Conjuntos", recursos: [] }]
    },
    {
        id: "elect_basica",
        year: 1,
        modalidad: "comun",
        nombre: "Introducción a la Tecnología y Electrónica",
        profesor: "Tec. Ruiz",
        descripcion: "Principios básicos de electricidad y componentes.",
        color: "#9b59b6", 
        temario: [{ id: 1, tema: "Leyes de Kirchhoff", recursos: [] }]
    },

    // --- SEGUNDO AÑO (2) ---
    {
        id: "fisica1",
        year: 2,
        modalidad: "comun",
        nombre: "Física y Química Aplicada",
        profesor: "Prof. Díaz",
        descripcion: "Estudio de la mecánica newtoniana y la estructura de la materia.",
        color: "#16a085", 
        temario: [{ id: 1, tema: "Cinemática y Dinámica", recursos: [] }]
    },
    {
        id: "dibujo_tec",
        year: 2,
        modalidad: "comun",
        nombre: "Dibujo Técnico y Geometría",
        profesor: "Prof. Giménez",
        descripcion: "Manejo de instrumentos, proyecciones y normas IRAM.",
        color: "#2980b9", 
        temario: [{ id: 1, tema: "Vistas y Cortes", recursos: [] }]
    },

    // --- TERCER AÑO (3) ---
    {
        id: "prog_estruct",
        year: 3,
        modalidad: "comun",
        nombre: "Introducción a la Programación Estructurada",
        profesor: "Lic. Rivas",
        descripcion: "Lógica de programación, diagramas de flujo y pseudocódigo.",
        color: "#f1c40f", 
        temario: [{ id: 1, tema: "Ciclos y Condicionales", recursos: [] }]
    },
    {
        id: "ing_tec",
        year: 3,
        modalidad: "comun",
        nombre: "Inglés Técnico",
        profesor: "Prof. Smith",
        descripcion: "Lectura e interpretación de manuales y documentación técnica.",
        color: "#e67e22", 
        temario: [{ id: 1, tema: "Vocabulario de Hardware/Software", recursos: [] }]
    },

    // =======================================================
    // --- MATERIAS DE CICLO SUPERIOR (Especializadas: 4to a 6to) ---
    // =======================================================

    // --- CUARTO AÑO (4) - Modalidades ---
    
     {
        id: "Geografia",
        year: 4,
        modalidad: "informatica",
        nombre: "Geografia",
        profesor: "Lic. Rivas",
        descripcion: "Fundamentos de la interfaz web.",
        color: "#1abc9c",
        temario: [{ id: 1, tema: "Estructura Web", recursos: [] }]
    },
    {
        id: "Literatura",
        year: 4,
        modalidad: "informatica",
        nombre: "Literatura",
        profesor: "Ing. Perez",
        descripcion: "Análisis y diseño de código eficiente.",
        color: "#f39c12",
        temario: [{ id: 1, tema: "Conceptos de Algoritmos", recursos: [] }]
    },
    {
        id: "maq_elect",
        year: 4,
        modalidad: "electromecanica",
        nombre: "Máquinas Eléctricas",
        profesor: "Ing. Gómez",
        descripcion: "Estudio de motores y transformadores.",
        color: "#3498db", 
        temario: [{ id: 1, tema: "Principios de Inducción", recursos: [] }]
    },
    {
        id: "estructuras",
        year: 4,
        modalidad: "obra",
        nombre: "Cálculo de Estructuras",
        profesor: "Arq. Torres",
        descripcion: "Análisis de cargas y resistencia.",
        color: "#9b59b6",
        temario: [{ id: 1, tema: "Esfuerzos y Tensiones", recursos: [] }]
    },

    // --- QUINTO AÑO (5) - Modalidades ---
     {
        id: "Geografia",
        year: 5,
        modalidad: "informatica",
        nombre: "Geografia",
        profesor: "Lic. Rivas",
        descripcion: "Fundamentos de la interfaz web.",
        color: "#1abc9c",
        temario: [{ id: 1, tema: "Estructura Web", recursos: [] }]
    },
    {
        id: "Literatura",
        year: 5,
        modalidad: "informatica",
        nombre: "Literatura",
        profesor: "Ing. Perez",
        descripcion: "Análisis y diseño de código eficiente.",
        color: "#f39c12",
        temario: [{ id: 1, tema: "Conceptos de Algoritmos", recursos: [] }]
    },
    {
        id: "Teleinformatica",
        year: 5,
        modalidad: "informatica",
        nombre: "Teleinformatica",
        profesor: "Tec. Soto",
        descripcion: "Modelado de datos relacionales.",
        color: "#1abc9c",
        temario: [{ id: 1, tema: "Modelado Entidad-Relación", recursos: [] }]
    },
     {
        id: "Analisis Matematico",
        year: 5,
        modalidad: "informatica",
        nombre: "Analisis Matematico",
        profesor: "Lic. Rivas",
        descripcion: "Fundamentos de la interfaz web.",
        color: "#1abc9c",
        temario: [{ id: 1, tema: "Estructura Web", recursos: [] }]
    },
    {
        id: "Historia",
        year: 5,
        modalidad: "informatica",
        nombre: "Historia",
        profesor: "Ing. Perez",
        descripcion: "Análisis y diseño de código eficiente.",
        color: "#f39c12",
        temario: [{ id: 1, tema: "Conceptos de Algoritmos", recursos: [] }]
    },
     {
        id: "Ingles",
        year: 5,
        modalidad: "informatica",
        nombre: "Ingles",
        profesor: "Lic. Rivas",
        descripcion: "Fundamentos de la interfaz web.",
        color: "#1abc9c",
        temario: [{ id: 1, tema: "Estructura Web", recursos: [] }]
    },
    {
        id: "Politica y Ciudadania",
        year: 5,
        modalidad: "informatica",
        nombre: "Politica y Ciudadania",
        profesor: "Ing. Perez",
        descripcion: "Análisis y diseño de código eficiente.",
        color: "#f39c12",
        temario: [{ id: 1, tema: "Conceptos de Algoritmos", recursos: [] }]
    },
     {
        id: "Geografia",
        year: 5,
        modalidad: "informatica",
        nombre: "Geografia",
        profesor: "Lic. Rivas",
        descripcion: "Fundamentos de la interfaz web.",
        color: "#1abc9c",
        temario: [{ id: 1, tema: "Estructura Web", recursos: [] }]
    },
    {
        id: "Sistemas Digitales",
        year: 5,
        modalidad: "informatica",
        nombre: "Sistemas Digitales",
        profesor: "Ing. Perez",
        descripcion: "Análisis y diseño de código eficiente.",
        color: "#f39c12",
        temario: [{ id: 1, tema: "Conceptos de Algoritmos", recursos: [] }]
    },
     {
        id: "Hardware",
        year: 5,
        modalidad: "informatica",
        nombre: "Laboratorio de Hardware",
        profesor: "Lic. Rivas",
        descripcion: "Fundamentos de la interfaz web.",
        color: "#1abc9c",
        temario: [{ id: 1, tema: "Estructura Web", recursos: [] }]
    },
    {
        id: "Sistemas Operativos",
        year: 5,
        modalidad: "informatica",
        nombre: "Laboratorio de Sistemas Operativos",
        profesor: "Ing. Perez",
        descripcion: "Análisis y diseño de código eficiente.",
        color: "#f39c12",
        temario: [{ id: 1, tema: "Conceptos de Algoritmos", recursos: [] }]
    },
     {
        id: "Aplicaciones",
        year: 5,
        modalidad: "informatica",
        nombre: "Laboratorio de Aplicaciones",
        profesor: "Lic. Rivas",
        descripcion: "Fundamentos de la interfaz web.",
        color: "#1abc9c",
        temario: [{ id: 1, tema: "Estructura Web", recursos: [] }]
    },
    {
        id: "Programacion",
        year: 5,
        modalidad: "informatica",
        nombre: "Laboratorio de Programacion",
        profesor: "Ing. Perez",
        descripcion: "Análisis y diseño de código eficiente.",
        color: "#f39c12",
        temario: [{ id: 1, tema: "Conceptos de Algoritmos", recursos: [] }]
    },
    {
        id: "automatizacion",
        year: 5,
        modalidad: "electromecanica",
        nombre: "Automatización Industrial (PLC)",
        profesor: "Ing. López",
        descripcion: "Programación y control de procesos.",
        color: "#3498db",
        temario: [{ id: 1, tema: "Introducción a PLC", recursos: [] }]
    },
    {
        id: "instal_sanitarias",
        year: 5,
        modalidad: "obra",
        nombre: "Instalaciones Sanitarias",
        profesor: "Tec. Pérez",
        descripcion: "Diseño de redes de agua y desagüe.",
        color: "#9b59b6",
        temario: [{ id: 1, tema: "Sistemas Cloacales", recursos: [] }]
    },
    
    // --- SEXTO AÑO (6) - Modalidades ---
    {
        id: "proyecto_web",
        year: 6,
        modalidad: "informatica",
        nombre: "Proyecto Final de Desarrollo Web",
        profesor: "Lic. Rivas",
        descripcion: "Integración de Frontend y Backend.",
        color: "#1abc9c",
        temario: [{ id: 1, tema: "Frameworks y Librerías", recursos: [] }]
    },
    {
        id: "robotica",
        year: 6,
        modalidad: "electromecanica",
        nombre: "Robótica y Servomecanismos",
        profesor: "Ing. Gómez",
        descripcion: "Diseño y programación de sistemas robóticos.",
        color: "#3498db",
        temario: [{ id: 1, tema: "Cinemática de Robots", recursos: [] }]
    },
    {
        id: "presupuestos",
        year: 6,
        modalidad: "obra",
        nombre: "Presupuestos y Licitaciones",
        profesor: "Arq. Torres",
        descripcion: "Costos de obra y gestión de contratos.",
        color: "#9b59b6",
        temario: [{ id: 1, tema: "Medición y Cubicaje", recursos: [] }]
    },

    // =======================================================
    // --- MATERIA DE EGRESO (7mo Año) ---
    // =======================================================
    {
        id: "pasantia",
        year: 7,
        modalidad: "todas", // Vuelve a 'todas' para aparecer en las 3 modalidades de egreso
        nombre: "Prácticas Profesionalizantes",
        profesor: "Coord. Gral.",
        descripcion: "Pasantías obligatorias o proyecto de integración final.",
        color: "#e67e22", 
        temario: [{ id: 1, tema: "Informe Final y Presentación", recursos: [] }]
    }
];