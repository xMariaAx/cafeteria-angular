# ☕ Cafetería La Esquina · Proyecto Angular

Aplicación web desarrollada con **Angular 17** como práctica de alternancia para el módulo de Desarrollo Web Entorno Cliente.

🔗 **Demo en Vercel:** *(pega aquí tu URL después del despliegue)*
🔗 **Demo en InfinityFree:** *(pega aquí tu URL después del despliegue)*

---

## 📋 Ejercicios implementados

| # | Ejercicio | Ubicación en la app |
|---|-----------|---------------------|
| 1 | Navegación con Angular Router | Toda la app (Inicio / Servicios / Contacto) |
| 2 | Formulario reactivo con validaciones | Sección Contacto |
| 3 | Galería de imágenes interactiva | Sección Servicios |
| 4 | Sistema de posts dinámicos (blog) | Sección Servicios |
| 5 | Modo claro/oscuro con variables CSS | Botón en el navbar (🌙 / ☀️) |

---

## 🚀 Cómo ejecutar el proyecto en local

### Requisitos previos

- Node.js 18 o superior ([descargar](https://nodejs.org/))
- Angular CLI (se instala con `npm install -g @angular/cli`)

### Pasos

```bash
# 1. Clona el repositorio
git clone https://github.com/TU-USUARIO/cafeteria-angular.git
cd cafeteria-angular

# 2. Instala las dependencias
npm install

# 3. Arranca el servidor de desarrollo
npm start
```

Abre tu navegador en **http://localhost:4200/** y verás la aplicación funcionando.

---

## 🏗️ Construir para producción

```bash
npm run build
```

El resultado se genera en la carpeta `dist/cafeteria-angular/browser/`.

Estos son los archivos que hay que subir por FTP a InfinityFree.

---

## 📁 Estructura del proyecto

```
cafeteria-angular/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── navbar/        ← Barra de navegación + botón de tema
│   │   │   ├── inicio/        ← Pantalla de bienvenida
│   │   │   ├── servicios/     ← Página que contiene galería y blog
│   │   │   ├── galeria/       ← Ejercicio 3: galería interactiva
│   │   │   ├── blog/          ← Ejercicio 4: posts dinámicos
│   │   │   └── contacto/      ← Ejercicio 2: formulario reactivo
│   │   ├── services/
│   │   │   ├── theme.service.ts  ← Gestiona modo claro/oscuro
│   │   │   └── post.service.ts   ← Gestiona la lista de posts
│   │   ├── app.component.ts      ← Componente raíz
│   │   └── app.routes.ts         ← Definición de las rutas
│   ├── styles.css                ← Variables CSS y estilos globales
│   ├── index.html                ← HTML principal
│   └── main.ts                   ← Arranque de la app
├── angular.json                  ← Configuración de Angular
├── package.json                  ← Dependencias del proyecto
└── README.md                     ← Este archivo
```

---

## 🎨 Variables CSS principales

Definidas en `src/styles.css`, se cambian dinámicamente al alternar tema:

| Variable | Modo claro | Modo oscuro |
|----------|-----------|-------------|
| `--color-fondo` | `#FFF8F0` | `#1A1410` |
| `--color-primario` | `#8B4513` | `#D4A574` |
| `--color-texto` | `#2C1810` | `#F5E6D3` |

---

## 🛠️ Tecnologías utilizadas

- **Angular 17** (componentes standalone, sin AppModule)
- **TypeScript**
- **Reactive Forms** (formularios reactivos)
- **Angular Router**
- **Angular Animations**
- **CSS personalizado** (sin frameworks)

---

## 👤 Autora

**María**
Práctica de alternancia · Curso 2025/2026
