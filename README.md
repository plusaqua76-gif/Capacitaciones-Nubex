# 🚀 Capacitaciones Nubex

<div align="center">

  <p align="center">
    <strong>Plataforma integral de formación tecnológica y desarrollo de software para niños, jóvenes y adultos.</strong>
  </p>

  <p align="center">
    <a href="https://nubex.dev" target="_blank">
      <img src="https://img.shields.io/badge/Sitio_Oficial-nubex.dev-0284c7?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Sitio Oficial Nubex" />
    </a>
    <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/CSS3-Modern_Glassmorphism-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="License" />
  </p>

  <p align="center">
    <a href="#-descripción">Descripción</a> •
    <a href="#-características-principales">Características</a> •
    <a href="#-programas-académicos">Programas</a> •
    <a href="#-stack-tecnológico">Tecnologías</a> •
    <a href="#-instalación-y-desarrollo">Instalación</a> •
    <a href="#-estructura-del-proyecto">Estructura</a> •
    <a href="#-contacto-y-redes">Contacto</a>
  </p>
</div>

---

## 📖 Descripción

**Capacitaciones Nubex** es una plataforma educativa de alto impacto diseñada bajo estándares de estudio digital de clase mundial (*$10k Studio Standard*). Su misión es democratizar la enseñanza de ciencias de la computación, inteligencia artificial y desarrollo de software desde edades tempranas (a partir de los 7 años) hasta la inserción laboral profesional en la industria tech.

La plataforma implementa una metodología pedagógica 100% práctica basada en **Proyectos Reales (PBL - Project-Based Learning)**, guiando a los estudiantes desde la lógica algorítmica y el pensamiento computacional hasta la creación de aplicaciones web escalables, arquitecturas de software modernas e integración de modelos de IA.

---

## ✨ Características Principales

- 🖥️ **Hero Showcase Interactivo de IDE**:
  - Simulación de entorno de desarrollo en tiempo real con efecto 3D Tilt y soporte multi-lenguaje (Python, JavaScript, React e Inteligencia Artificial).
  - Terminal con ejecución interactiva y animación de trazas de compilación.
- 🎓 **Rutas de Aprendizaje por Edades y Niveles**:
  - Módulos organizados con objetivos formativos, tecnologías clave, proyectos entregables y perfil de egreso.
- 📄 **Generador y Visor Dinámico de Planes de Estudio (PDF Engine)**:
  - Visor interactivo en modal con navegación de páginas y zoom.
  - Exportación y descarga directa en formato PDF vectorial de alta fidelidad generado en el navegador con `jsPDF`.
- 🧮 **Calculadora Interactiva de Inversión y Matrícula**:
  - Selector en tiempo real de programas, modalidades (Personalizada vs. Grupal), periodicidad de pago y cálculo automático de descuentos.
- 🧪 **Test Vocacional Interactivo**:
  - Evaluación diagnóstica guiada con algoritmo de recomendación del programa tecnológico ideal según intereses, edad y experiencia previa.
- 📱 **Enrutamiento Directo a WhatsApp**:
  - Formularios y botones de acción que formatean automáticamente mensajes pre-llenados para atención y matrícula inmediata.
- 🎨 **Diseño UI/UX de Alta Fidelidad**:
  - Paleta Obsidian (`#060913`), contrastes accesibles WCAG AA, tipografías con escala armónica, microinteracciones fluidas y 100% responsive (Mobile First & Desktop Precision).

---

## 📚 Programas Académicos

| Nivel | Rango de Edad | Enfoque Principal | Tecnologías y Herramientas |
| :--- | :--- | :--- | :--- |
| **1. Exploradores Digitales** | 7 - 10 años | Lógica algorítmica, creatividad, videojuegos 2D y fundamentos de código. | Scratch, MakeCode, Blockly, Arcade 2D |
| **2. Creadores de Ideas** | 11 - 14 años | Desarrollo web interactivo, diseño UI/UX y scripts dinámicos. | HTML5, CSS3, JavaScript Moderno, Figma |
| **3. Desarrolladores** | 15 - 18 años | Programación orientada a objetos, bases de datos y algoritmos avanzados. | Python, Algoritmos, Git/GitHub, SQL |
| **4. Formación Técnica** | 19+ años (Adultos) | Full-Stack Moderno, arquitecturas backend, APIs REST e integración de IA. | React, Node.js, Express, PostgreSQL, AI APIs |

---

## 🛠️ Stack Tecnológico

### Frontend & Core
- **Lenguajes**: HTML5 Semántico, JavaScript Moderno (ES6+ Modules), TypeScript.
- **Estilos**: CSS3 Moderno con variables personalizadas (`CSS Custom Properties`), Glassmorphism translúcido con `backdrop-filter`, CSS Grid y Flexbox.
- **Motor de Animaciones**: Transiciones nativas con aceleración por hardware y micro-interacciones CSS.

### Librerías y Herramientas
- **[jsPDF](https://github.com/parallax/jsPDF)**: Generación y formateo vectorial de documentos PDF en el cliente.
- **[Vite](https://vitejs.dev/)**: Entorno de desarrollo de ultra-rápida compilación y empaquetado de producción.
- **[TypeScript](https://www.typescriptlang.org/)**: Verificación estática de tipos para robustez y mantenimiento.
- **[Express](https://expressjs.com/)**: Capacidad full-stack para enrutamiento y servicios API complementarios.

---

## 📁 Estructura del Proyecto

```text
capacitaciones-nubex/
├── assets/                  # Recursos gráficos y multimedia
├── css/
│   └── style.css            # Hoja de estilos principal (Diseño Studio, temas, layout)
├── js/
│   └── script.js            # Lógica interactiva (IDE, Calculadora, Test, PDF, Modales)
├── public/
│   └── images/              # Iconos e imágenes públicas optimizadas
├── index.html               # Documento principal de la plataforma
├── metadata.json            # Metadatos de la aplicación
├── package.json             # Dependencias del proyecto y scripts
├── tsconfig.json            # Configuración de TypeScript
├── vite.config.ts           # Configuración del empaquetador Vite
└── README.md                # Documentación técnica oficial
```

---

## 💻 Instalación y Desarrollo Local

### Prerrequisitos

- **Node.js**: Versión 18.0 o superior recomendada.
- **npm** (o **bun** / **yarn** / **pnpm**).

### Pasos de Configuración

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/tu-usuario/capacitaciones-nubex.git
   cd capacitaciones-nubex
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   El entorno se abrirá en `http://localhost:3000`.

4. **Compilar para producción:**
   ```bash
   npm run build
   ```

5. **Verificar tipos y sintaxis (Linter):**
   ```bash
   npm run lint
   ```

---

## 🌐 Enlaces Oficiales y Redes Sociales

- 🌍 **Sitio Web Oficial**: [nubex.dev](https://nubex.dev)
- 👤 **Director de Admisiones**: José Chavarro
- 📘 **Facebook**: [facebook.com/joselito.chavarro](https://www.facebook.com/joselito.chavarro)
- 📸 **Instagram**: [@chavarrojoselito](https://www.instagram.com/chavarrojoselito)
- 🎵 **TikTok**: [@joselitochavarro](https://www.tiktok.com/@joselitochavarro)
- 💬 **WhatsApp Oficial**: [+57 (312) 596-4567](https://wa.me/573125964567)

---

## 📄 Licencia

Este proyecto está bajo la Licencia **MIT**. Consulta el archivo de licencia para más detalles.

<div align="center">
  <sub>Desarrollado con excelencia técnica por <strong>Nubex</strong> • Construyendo el futuro tecnológico hoy.</sub>
</div>
