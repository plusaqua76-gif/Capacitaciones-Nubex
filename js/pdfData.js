/**
 * =========================================
 * NUBEX - DATA DE PLANES DE ESTUDIOS (PDF)
 * Contiene el contenido estructurado y detallado para los 4 programas formativos
 * =========================================
 */

export const pdfProgramsData = {
  exploradores: {
    title: "Exploradores Digitales",
    subtitle: "PROGRAMA DE FORMACIÓN TECNOLÓGICA",
    tagline: "Convierte la curiosidad en creatividad",
    age: "7 a 9 años",
    duration: "5 Módulos",
    methodology: "ABP & Gamificación",
    color: "#6366f1", // Indigo
    colorSecondary: "#ebf4ff",
    driveUrl: "https://drive.google.com/file/d/15UnshPr9feUkZpiBuCFKtGYh5JvV63II/view?usp=sharing",
    pages: [
      {
        type: "cover",
        subtitle: "PROGRAMA DE FORMACIÓN TECNOLÓGICA",
        title: "Exploradores Digitales",
        tagline: "Convierte la curiosidad en creatividad",
        badges: [
          { label: "EDAD OBJETIVA", value: "7 a 9 años" },
          { label: "ESTRUCTURA", value: "5 Módulos" },
          { label: "METODOLOGÍA", value: "ABP & Gamificación" }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "vision",
        title: "Visión General del Programa",
        text: "En esta etapa los niños descubren que la tecnología no solo sirve para jugar, sino también para crear. A través de videojuegos, animaciones, diseño 3D y robótica, desarrollan lógica, creatividad y pensamiento computacional mientras se divierten construyendo proyectos propios.",
        objectiveTitle: "Objetivo General",
        objectiveText: "Transformar a los niños de consumidores de tecnología en pequeños creadores digitales.",
        roadmapTitle: "Ruta de Aprendizaje",
        roadmap: [
          { phase: "FASE 1", title: "Módulo 1: Primeros pasos en la programación", desc: "Introducción al pensamiento lógico a través de la programación por bloques visuales." },
          { phase: "FASE 2", title: "Módulos 2 & 3: Creatividad y Reglas de Juego", desc: "Modelado espacial tridimensional y desarrollo sistemático de videojuegos con mecánicas complejas." },
          { phase: "FASE 3", title: "Módulos 4 & 5: Ingeniería Avanzada y Robótica", desc: "Resolución y depuración de código de forma nativa e interacción con hardware del mundo real." }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte I)",
        modules: [
          {
            num: "MÓDULO 1",
            title: "Primeros pasos en la programación",
            desc: "Los estudiantes descubren cómo piensa una computadora utilizando bloques visuales de programación.",
            topics: ["Secuencias y lógica.", "Eventos y acciones.", "Bucles y repeticiones.", "Pensamiento computacional."],
            tools: ["Scratch"],
            project: "Mi primer videojuego interactivo y una historia animada."
          },
          {
            num: "MÓDULO 2",
            title: "Diseño y creatividad digital",
            desc: "La tecnología también se diseña. En este módulo desarrollan creatividad y visión espacial creando personajes y objetos tridimensionales.",
            topics: ["Diseño 3D.", "Figuras y proporciones.", "Colores y composición.", "Creatividad digital."],
            tools: ["Tinkercad", "Canva"],
            project: "Diseño de un personaje 3D y el póster oficial de su videojuego."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte II)",
        modules: [
          {
            num: "MÓDULO 3",
            title: "Desarrollo de videojuegos",
            desc: "Los estudiantes crean videojuegos mucho más completos incorporando reglas, niveles y sistemas de puntuación.",
            topics: ["Variables.", "Condicionales.", "Colisiones.", "Mecánicas de juego."],
            tools: ["Scratch Intermedio"],
            project: "Videojuego tipo laberinto con niveles, enemigos y recompensas."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte III)",
        modules: [
          {
            num: "MÓDULO 4",
            title: "Programación Avanzada",
            desc: "Aprenden a mejorar sus programas, encontrar errores y desarrollar soluciones como verdaderos programadores.",
            topics: ["Mensajes entre objetos.", "Clonación.", "Optimización.", "Depuración (Debugging)."],
            tools: ["Scratch Avanzado"],
            project: "Juego Arcade con múltiples enemigos y desafíos."
          },
          {
            num: "MÓDULO 5",
            title: "Robótica y mundo físico",
            desc: "Descubren que el código puede controlar dispositivos reales de manera directa e intuitiva.",
            topics: ["Sensores.", "Entradas y salidas.", "Electrónica básica.", "Programación física."],
            tools: ["BBC Micro:bit", "MakeCode"],
            project: "Termómetro digital, alarma de movimiento y control físico para videojuegos."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "skills",
        title: "Perfil de Egreso & Cobertura",
        skillsTitle: "Habilidades que desarrollarán",
        skills: ["Pensamiento lógico", "Creatividad", "Resolución de problemas", "Trabajo por proyectos", "Comunicación de ideas", "Pensamiento matemático", "Resiliencia", "Confianza para crear tecnología"],
        includesTitle: "¿Qué incluye el programa?",
        includes: [
          { title: "Metodología Totalmente Activa", text: "Clases 100% prácticas orientadas al desarrollo seguro de proyectos reales desde la primera clase." },
          { title: "Ecosistema & Recursos Académicos", text: "Entrega sistemática de material de apoyo y estructuración de un Portafolio digital unificado con todos los proyectos." },
          { title: "Evaluación & Cierre Institucional", text: "Presentación final estructurada de cara a los padres de familia y expedición de Certificado formal de participación." }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "closing",
        title: "Al finalizar...",
        text: "Cada estudiante contará con un portafolio de proyectos que demostrará todo lo aprendido: videojuegos, animaciones, diseños 3D y proyectos de robótica creados por él mismo. Más que aprender a programar, habrá desarrollado una nueva forma de pensar, crear y resolver problemas.",
        footer: "Exploradores Digitales · Catálogo Institucional"
      }
    ]
  },
  creadores: {
    title: "Creadores de Ideas",
    subtitle: "PROGRAMA DE FORMACIÓN TECNOLÓGICA AVANZADA",
    tagline: "Donde las ideas se convierten en proyectos reales",
    age: "10 a 12 años",
    duration: "5 Módulos",
    methodology: "ABP & Retos Tech",
    color: "#f59e0b", // Amber
    colorSecondary: "#fffbeb",
    driveUrl: "https://drive.google.com/file/d/1iPSHMxkz058gO0PrgzKP0TyodDzv-fcG/view?usp=sharing",
    pages: [
      {
        type: "cover",
        subtitle: "PROGRAMA DE FORMACIÓN TECNOLÓGICA AVANZADA",
        title: "Creadores de Ideas",
        tagline: "Donde las ideas se convierten en proyectos reales",
        badges: [
          { label: "EDAD OBJETIVA", value: "10 a 12 años" },
          { label: "ESTRUCTURA", value: "5 Módulos" },
          { label: "METODOLOGÍA", value: "ABP & Retos Tech" }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "vision",
        title: "Visión General del Programa",
        text: "En esta etapa los estudiantes desarrollan la capacidad de identificar problemas, proponer soluciones y construir tecnología con un propósito. A través del diseño, la programación, la inteligencia artificial y el trabajo en equipo, aprenden a crear proyectos que resuelven desafíos del mundo real.",
        objectiveTitle: "Objetivo Central",
        objectiveText: "Formar jóvenes innovadores capaces de diseñar, desarrollar y presentar sus propias soluciones tecnológicas.",
        roadmapTitle: "Ruta de Aprendizaje",
        roadmap: [
          { phase: "FASE INICIAL", title: "Módulo 1 & 2: Ideación y Diseño de Experiencias", desc: "Pensamiento crítico para mapear necesidades reales y modelado profesional de interfaces con Figma." },
          { phase: "FASE DE DESARROLLO", title: "Módulo 3 & 4: Construcción Funcional y Salto a Python", desc: "Estructuración lógica mediante código visual avanzado y transición directa al lenguaje Python." },
          { phase: "FASE DE INNOVACIÓN", title: "Módulo 5: Inteligencia Artificial e IoT", desc: "Integración de algoritmos de visión artificial, hardware y metodologías ágiles Scrum para un MVP real." }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte I)",
        modules: [
          {
            num: "MÓDULO 1",
            title: "Explorador de Ideas",
            desc: "Los estudiantes aprenden a observar su entorno, comprender las necesidades de las personas y transformar los problemas en oportunidades para crear tecnología.",
            topics: ["Pensamiento crítico.", "Identificación de problemas.", "Empatía y diseño de soluciones.", "Flujos lógicos básicos."],
            tools: ["Mapas de empatía", "Herramientas de prototipado digital"],
            project: "Solución tecnológica documentada y primer prototipo interactivo."
          },
          {
            num: "MÓDULO 2",
            title: "Diseñador Digital",
            desc: "Descubren cómo crear aplicaciones atractivas y fáciles de usar mediante principios de diseño profesional.",
            topics: ["Diseño de interfaces (UI).", "Experiencia de usuario (UX).", "Psicología del color y tipografía.", "Animación en Pixel Art."],
            tools: ["Figma", "Canva"],
            project: "Diseño de app móvil interactiva y assets digitales."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte II)",
        modules: [
          {
            num: "MÓDULO 3",
            title: "Constructor de Proyectos",
            desc: "Transforman sus diseños en experiencias funcionales mediante programación visual avanzada y desarrollo de videojuegos.",
            topics: ["Programación visual avanzada.", "Variables y condicionales.", "Física de videojuegos.", "Automatización de procesos."],
            tools: ["Scratch", "GDevelop"],
            project: "Videojuego completo y un sistema automatizado inteligente."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte III)",
        modules: [
          {
            num: "MÓDULO 4",
            title: "Programador Junior",
            desc: "Dan el salto hacia la programación profesional escribiendo código real con uno de los lenguajes más utilizados en la industria.",
            topics: ["Fundamentos de Python.", "Variables y tipos de datos.", "Condicionales, ciclos y listas.", "Estructuración de funciones."],
            tools: ["Python", "Replit IDE"],
            project: "Desarrollo de una aplicación de consola para la vida cotidiana."
          },
          {
            num: "MÓDULO 5",
            title: "Joven Innovador",
            desc: "Integran todo lo aprendido para desarrollar un proyecto tecnológico utilizando herramientas de última generación.",
            topics: ["Inteligencia Artificial y Visión Artificial.", "Internet de las Cosas (IoT).", "Trabajo en equipo con Scrum.", "Presentación estructurada (Tech Pitch)."],
            tools: ["Teachable Machine", "Microsoft MakeCode", "BBC Micro:bit"],
            project: "Lanzamiento de un Producto Mínimo Viable (MVP) en feria tecnológica."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "skills",
        title: "Perfil de Competencias & Cobertura",
        skillsTitle: "Habilidades que desarrollarán",
        skills: ["Pensamiento crítico", "Creatividad e innovación", "Resolución de problemas", "Programación", "Diseño digital", "Trabajo en equipo", "Comunicación y liderazgo", "Pensamiento emprendedor"],
        includesTitle: "¿Qué incluye el programa?",
        includes: [
          { title: "Metodología Basada en Retos", text: "Clases 100% prácticas enfocadas exclusivamente en la ingeniería y desarrollo de proyectos reales." },
          { title: "Herramientas Profesionales del Sector", text: "Uso guiado de herramientas profesionales y ecosistemas de código abierto totalmente gratuitos." },
          { title: "Ecosistema de Cierre Especializado", text: "Construcción de un portafolio digital, feria de innovación abierta para la comunidad y certificado formal de participación." }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "closing",
        title: "Al finalizar...",
        text: "Cada estudiante contará con un portafolio de proyectos que reflejará su evolución como creador de tecnología: aplicaciones, videojuegos, prototipos, soluciones con inteligencia artificial y proyectos colaborativos. Más que aprender a programar, habrá desarrollado la capacidad de transformar ideas en soluciones reales y de presentar con confianza sus propias innovaciones.",
        footer: "Exploradores Digitales · Catálogo Institucional"
      }
    ]
  },
  developers: {
    title: "Developers",
    subtitle: "PROGRAMA AVANZADO DE DESARROLLO DE SOFTWARE",
    tagline: "Da el salto de aprender tecnología a crearla",
    age: "13 a 15 años",
    duration: "5 Módulos",
    methodology: "ABP & Dev Ecosistemas",
    color: "#3b82f6", // Blue
    colorSecondary: "#eff6ff",
    driveUrl: "https://drive.google.com/file/d/16pscNkMMHOdNeYEUgtxV3AiS-EyZX8jn/view?usp=sharing",
    pages: [
      {
        type: "cover",
        subtitle: "PROGRAMA AVANZADO DE DESARROLLO DE SOFTWARE",
        title: "Developers",
        tagline: "Da el salto de aprender tecnología a crearla",
        badges: [
          { label: "EDAD OBJETIVA", value: "13 a 15 años" },
          { label: "ESTRUCTURA", value: "5 Módulos" },
          { label: "METODOLOGÍA", value: "ABP & Dev Ecosistemas" }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "vision",
        title: "Visión General del Programa",
        text: "En esta etapa los estudiantes comienzan a trabajar como verdaderos desarrolladores de software. Aprenden a diseñar, programar, crear videojuegos, desarrollar aplicaciones y trabajar en equipo utilizando las mismas herramientas que emplean las empresas tecnológicas en su día a día.",
        objectiveTitle: "Objetivo Central",
        objectiveText: "Formar jóvenes desarrolladores capaces de diseñar, construir y publicar proyectos tecnológicos reales.",
        roadmapTitle: "Ruta de Aprendizaje",
        roadmap: [
          { phase: "FASE DE ARQUITECTURA", title: "Módulo 1 & 2: UX/UI y Maquetación Frontend Profesional", desc: "Modelado de interfaces navegables y conversión a código limpio multiplataforma con HTML5, CSS3 y JavaScript." },
          { phase: "FASE DE LÓGICA Y DATOS", title: "Módulo 3 & 4: Motores de Videojuegos e Integración de Datos", desc: "Programación de algoritmos lógicos complejos y persistencia de información en arquitecturas SQL y NoSQL." },
          { phase: "FASE DE PRODUCCIÓN", title: "Módulo 5: Ciclo de Vida del Software y Despliegue", desc: "Uso profesional de Git y GitHub para control de versiones y hosting en entornos Cloud automatizados." }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte I)",
        modules: [
          {
            num: "MÓDULO 1",
            title: "Pensamiento de Desarrollador y Diseño UX/UI",
            desc: "Antes de programar, los estudiantes aprenden a analizar problemas, diseñar soluciones y crear interfaces modernas centradas en la experiencia del usuario.",
            topics: ["Pensamiento de diseño (Design Thinking).", "Resolución estructurada de problemas.", "Diseño de interfaces dinámicas (UI).", "Experiencia de usuario (UX) avanzada.", "Gestión y planificación de proyectos."],
            tools: ["Figma", "Trello"],
            project: "Diseño interactivo de una aplicación completamente navegable."
          },
          {
            num: "MÓDULO 2",
            title: "Desarrollo Web Frontend",
            desc: "Convierten sus diseños en páginas web funcionales utilizando las tecnologías estándar que hacen posible el funcionamiento de Internet.",
            topics: ["Estructuración semántica HTML.", "Estilos y layouts modernos CSS.", "Lógica e interactividad con JavaScript.", "Diseño responsivo y adaptabilidad."],
            tools: ["Visual Studio Code", "Herramientas de desarrollo (Browser DevTools)"],
            project: "Desarrollo de un sitio web profesional responsivo y adaptable."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte II)",
        modules: [
          {
            num: "MÓDULO 3",
            title: "Desarrollo de Videojuegos",
            desc: "Aplican programación pura, matemáticas aplicadas y lógica de código para construir videojuegos independientes completamente funcionales.",
            topics: ["Algoritmia y estructuras de control.", "Motores gráficos y física de videojuegos.", "Control de colisiones y vectores.", "Sistemas dinámicos de puntuación.", "Diseño de mecánicas de juego."],
            tools: ["Phaser.js"],
            project: "Desarrollo de un videojuego 2D completamente programado."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte III)",
        modules: [
          {
            num: "MÓDULO 4",
            title: "Desarrollo de Aplicaciones y Bases de Datos",
            desc: "Aprenden a construir aplicaciones dinámicas capaces de almacenar información persistente y conectarse de manera segura con servicios del mundo real.",
            topics: ["Modelado de bases de datos relacionales y NoSQL.", "Operaciones fundamentales CRUD.", "Consumo e integración de APIs REST.", "Estrategias de gestión de información.", "Arquitectura interna de aplicaciones."],
            tools: ["PostgreSQL", "MongoDB", "Firebase Cloud"],
            project: "Aplicación conectada a base de datos con sincronización en tiempo real."
          },
          {
            num: "MÓDULO 5",
            title: "Desarrollo Profesional y Publicación de Software",
            desc: "Experimentan el flujo de trabajo ágil de una empresa de ingeniería de software, colaborando en equipo y distribuyendo su software en la nube.",
            topics: ["Control de versiones profesional.", "Trabajo colaborativo (Git branching).", "Aseguramiento de calidad y pruebas.", "Despliegue continuo (Deployment Cloud).", "Habilidades de presentación (Tech Pitch)."],
            tools: ["Git", "GitHub", "Vercel / Netlify"],
            project: "Publicación y presentación integral de un producto de software en el Demo Day."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "skills",
        title: "Perfil de Competencias & Cobertura",
        skillsTitle: "Habilidades que desarrollarán",
        skills: ["Programación profesional", "Pensamiento lógico", "Resolución de problemas", "Desarrollo web", "Trabajo en equipo", "Gestión de proyectos", "Comunicación y presentación de ideas", "Autonomía y aprendizaje continuo"],
        includesTitle: "¿Qué incluye el programa?",
        includes: [
          { title: "Entorno Práctico e Ingeniería Temprana", text: "Clases 100% prácticas orientadas al desarrollo de software real desde el primer módulo formativo." },
          { title: "Ecosistema Tecnológico de la Industria", text: "Uso riguroso de herramientas profesionales reales y despliegue de un perfil activo en GitHub con evidencia técnica de su código." },
          { title: "Cierre Institucional", text: "Estructuración de un portafolio digital verificable, participación en el Demo Day familiar y certificado de participación." }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "closing",
        title: "Al finalizar...",
        text: "Cada estudiante contará con un portafolio profesional que incluirá interfaces, páginas web, videojuegos y aplicaciones conectadas a bases de datos, además de un perfil activo en GitHub donde podrá demostrar todo lo aprendido. Más que aprender a programar, habrá adquirido las bases del desarrollo de software moderno y la experiencia de crear, colaborar y publicar proyectos como un verdadero desarrollador.",
        footer: "Exploradores Digitales · Catálogo Institucional"
      }
    ]
  },
  academia: {
    title: "AIS Full Stack",
    subtitle: "PROGRAMA DE FORMACIÓN PROFESIONAL DE ALTA INTENSIDAD",
    tagline: "Conviértete en un desarrollador Full Stack preparado para la industria",
    age: "16 años en adelante",
    duration: "250 Horas",
    methodology: "ABP & Simulación Agile",
    color: "#10b981", // Emerald
    colorSecondary: "#ecfdf5",
    driveUrl: "https://drive.google.com/file/d/1MQkrS95_0TBkRjxxkKndVg-5B1rQa65r/view?usp=sharing",
    pages: [
      {
        type: "cover",
        subtitle: "PROGRAMA DE FORMACIÓN PROFESIONAL DE ALTA INTENSIDAD",
        title: "Academia de Ingeniería de Software Full Stack",
        tagline: "Conviértete en un desarrollador Full Stack preparado para la industria",
        badges: [
          { label: "EDAD OBJETIVA", value: "16 años en adelante" },
          { label: "CARGA HORARIA", value: "250 Horas" },
          { label: "METODOLOGÍA", value: "ABP & Simulación Agile" }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "vision",
        title: "Visión General del Programa",
        text: "Este programa está diseñado para jóvenes y adultos que desean dar el salto hacia el desarrollo de software profesional. A través de proyectos reales, simulación empresarial y herramientas utilizadas por compañías globales, los estudiantes desarrollan las competencias de ingeniería necesarias para integrarse a un equipo de desarrollo ágil desde el primer día.",
        objectiveTitle: "Objetivo Central",
        objectiveText: "Formar desarrolladores Full Stack capaces de diseñar, desarrollar, desplegar y mantener aplicaciones empresariales utilizando tecnologías modernas de arquitectura robusta.",
        roadmapTitle: "Ruta de Aprendizaje",
        roadmap: [
          { phase: "FASE I: FUNDAMENTOS", title: "Módulos 1 al 5: Lógica, Java Orientado a Objetos y SQL Server", desc: "Construcción del pensamiento computacional estructurado, dominio de POO corporativo y diseño relacional." },
          { phase: "FASE II: DESACOPLADO", title: "Módulos 6 al 8: Ecosistema Web, Spring Boot y Angular", desc: "Ingeniería Frontend moderna y desarrollo de servicios REST persistidos bajo arquitectura por capas." },
          { phase: "FASE III: PRODUCCIÓN", title: "Módulo 9: Proyecto Integrador Full Stack Cloud", desc: "Fusión de capas distribuidas, autenticación segura y despliegue continuo para el Demo Day." }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte I)",
        modules: [
          {
            num: "MÓDULO 1",
            title: "Pensamiento Computacional y Lógica de Programación",
            desc: "Construcción de las bases de la ingeniería de software aprendiendo a resolver problemas mediante algoritmos y estructuras lógicas puras.",
            topics: ["Algoritmia y diagramas de flujo.", "Pseudocódigo estructurado.", "Variables y estructuras de control.", "Funciones y modularización."],
            tools: ["PSeInt", "Draw.io"],
            project: "Calculadora científica y agenda de contactos en consola."
          },
          {
            num: "MÓDULO 2",
            title: "Fundamentos de Java",
            desc: "Inmersión en uno de los lenguajes de tipado estricto más robustos y demandados en el desarrollo de software de nivel empresarial.",
            topics: ["Sintaxis nativa y tipos de datos.", "Estructura de colecciones (Collections Framework).", "Manejo robusto de excepciones.", "Buenas prácticas y Clean Code."],
            tools: ["IntelliJ IDEA Professional", "Java JDK"],
            project: "Desarrollo de un sistema de gestión de inventario empresarial en Java."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte II)",
        modules: [
          {
            num: "MÓDULO 3",
            title: "Programación Orientada a Objetos (POO)",
            desc: "Dominio absoluto del paradigma imperante en la arquitectura de software industrial de gran escala.",
            topics: ["Modelado de Clases y Objetos.", "Encapsulamiento y Abstracción.", "Herencia y Polimorfismo.", "Definición de Interfaces y diagramas UML."],
            tools: ["IntelliJ IDEA"],
            project: "Desarrollo estructurado del núcleo de un sistema transaccional de ventas."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte III)",
        modules: [
          {
            num: "MÓDULO 4",
            title: "Control de Versiones y Trabajo Colaborativo",
            desc: "Simulación empresarial para coordinar bases de código distribuidas con flujos de trabajo profesionales de ingeniería.",
            topics: ["Gestión Git distribuida.", "Flujos de Branching avanzados (Gitflow).", "Creación y revisión de Pull Requests.", "Metodologías de Code Review corporativo."],
            tools: ["Git CLI", "GitHub Enterprise"],
            project: "Desarrollo colaborativo multi-rama bajo entornos de integración."
          },
          {
            num: "MÓDULO 5",
            title: "Bases de Datos con SQL Server",
            desc: "Diseño, administración y optimización de bases de datos relacionales empresariales de alto rendimiento.",
            topics: ["Modelado lógico/físico y Normalización (1FN, 2FN, 3FN).", "Consultas SQL complejas, Joins y Subconsultas.", "Procedimientos Almacenados (Stored Procedures).", "Transact-SQL y ACID Transactions."],
            tools: ["Microsoft SQL Server", "SSMS (Management Studio)"],
            project: "Arquitectura, normalización e implementación de base de datos comercial."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte IV)",
        modules: [
          {
            num: "MÓDULO 6",
            title: "Desarrollo Web Moderno",
            desc: "Apropiación de las capacidades nativas del navegador para el desarrollo de experiencias de usuario ricas y adaptables.",
            topics: ["HTML5 Semántico y accesibilidad.", "CSS3 avanzado (Flexbox, Grid Layout).", "JavaScript Asíncrono (ES6+, Promises, Async/Await).", "Consumo asíncronico de APIs REST."],
            tools: ["Visual Studio Code", "Advanced Browser DevTools"],
            project: "Aplicación Web interactiva para la persistencia y gestión de tareas."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte V)",
        modules: [
          {
            num: "MÓDULO 7",
            title: "Backend con Spring Boot",
            desc: "Diseño de servicios y microservicios Backend desacoplados con alta seguridad, escalabilidad y conectividad de datos.",
            topics: ["Arquitectura por capas (Controller, Service, Repository).", "Construcción de APIs REST y codificación de respuestas.", "Mapeo Objeto-Relacional con Hibernate y JPA.", "Autodocumentación técnica con Swagger/OpenAPI."],
            tools: ["Spring Initializr / Maven", "Postman API Client"],
            project: "API REST empresarial de control transaccional de ventas e inventario."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "modules",
        title: "Desglose de Módulos Académicos (Parte VI)",
        modules: [
          {
            num: "MÓDULO 8",
            title: "Frontend con Angular",
            desc: "Ingeniería de Frontend robusta utilizando una de las arquitecturas Single Page Application (SPA) dominantes en el sector corporativo.",
            topics: ["Programación estructurada en TypeScript.", "Arquitectura modular de componentes y servicios.", "Formularios Reactivos y validaciones complejas.", "Programación reactiva con flujos RxJS y HTTPClient."],
            tools: ["Angular CLI", "Visual Studio Code"],
            project: "Dashboard administrativo profesional para analítica de datos."
          },
          {
            num: "MÓDULO 9",
            title: "Proyecto Integrador Full Stack",
            desc: "Consolidación de todo el ecosistema formativo bajo un flujo de desarrollo ágil con simulación corporativa real.",
            topics: ["Integración desacoplada Frontend-Backend.", "Estrategias de autenticación e intercambio seguro.", "Arquitectura de software Full Stack y Patrones de diseño.", "Estrategias de despliegue continuo (Cloud Hosting)."],
            tools: ["Spring Boot & Angular", "SQL Server & GitHub"],
            project: "Producto de software empresarial Full Stack funcional en Demo Day."
          }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "skills",
        title: "Perfil de Competencias & Cobertura",
        skillsTitle: "Habilidades que desarrollarán",
        skills: ["Desarrollo Backend", "Desarrollo Frontend", "Diseño de bases de datos", "Arquitectura de software", "Trabajo colaborativo con Git", "Resolución de problemas", "Código limpio y buenas prácticas", "Metodologías ágiles (Scrum y Kanban)"],
        includesTitle: "¿Qué incluye el programa?",
        includes: [
          { title: "Ecosistema Intensivo Basado en Producción", text: "Formación de alta velocidad práctica con el desarrollo guiado de más de 10 proyectos reales en repositorios corporativos." },
          { title: "Simulación del Sector e Inserción Laboral", text: "Estructuración técnica de escuadrones de trabajo, preparación orientada a entrevistas de código (Technical Interviews) y portafolio profesional en GitHub." },
          { title: "Validación Tecnológica Abierta", text: "Exposición formal en el Demo Day institucional para defensa técnica de soluciones y expedición de certificación formal de participación." }
        ],
        footer: "Exploradores Digitales · Catálogo Institucional"
      },
      {
        type: "closing",
        title: "Al finalizar...",
        text: "Cada estudiante contará con un portafolio profesional compuesto por aplicaciones web, APIs REST, bases de datos, dashboards y un proyecto Full Stack completamente funcional publicado en Internet. Además, habrá adquirido experiencia trabajando con herramientas, metodologías y procesos utilizados en empresas de desarrollo de software, preparándose para dar sus primeros pasos como Desarrollador Full Stack Junior o continuar su crecimiento profesional en la industria tecnológica.",
        footer: "Exploradores Digitales · Catálogo Institucional"
      }
    ]
  }
};
