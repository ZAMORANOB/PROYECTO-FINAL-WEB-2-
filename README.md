# AutoRepuestos

Proyecto final de **Diseño Web II**: aplicación web para catálogo y cotización de repuestos de vehículos.

## Descripción

**AutoRepuestos** es una SPA (Single Page Application) que simula el negocio real de venta de repuestos vehiculares. Permite:

- Ver un catálogo de repuestos (datos en JSON).
- Buscar y filtrar por nombre, marca, vehículo o categoría.
- Ordenar por precio o nombre.
- Agregar productos a una cotización.
- Completar un formulario con validaciones para solicitar la cotización.
- Ver estados de carga y error al consumir los datos.

## Tecnologías usadas

- **JavaScript moderno (ES6+)**: módulos, arrow functions, `const/let`, template strings, destructuring, métodos de arrays (`map`, `filter`, `reduce`, `find`, `sort`).
- **Vue.js 3** (Composition API) + **Vite**.
- **Axios** para consumo HTTP del catálogo (`public/data/repuestos.json`).
- **HTML5 / CSS3** responsive.
- **GitHub Pages** para el despliegue.

## Estructura del proyecto

```text
autorepuestos/
├─ public/
│  └─ data/
│     └─ repuestos.json        # Catálogo (JSON) consumido con Axios
├─ src/
│  ├─ components/
│  │  ├─ AppHeader.vue         # Encabezado y acceso a cotización
│  │  ├─ ProductFilter.vue     # Búsqueda, filtros y orden
│  │  ├─ ProductList.vue       # Listado de productos
│  │  ├─ ProductCard.vue       # Tarjeta de repuesto
│  │  ├─ QuoteForm.vue         # Formulario de cotización + validación
│  │  └─ AppFooter.vue         # Pie de página
│  ├─ services/
│  │  └─ api.js                # Cliente Axios (GET repuestos)
│  ├─ App.vue                  # Componente raíz (estado y lógica)
│  ├─ main.js                  # Punto de entrada
│  └─ style.css                # Estilos globales
├─ index.html
├─ vite.config.js              # Configuración Vite (base para GitHub Pages)
└─ package.json
```

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior (recomendado 20+)
- npm

## Ejecución local

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar servidor de desarrollo
npm run dev
```

Luego abre la URL que muestra Vite (por defecto `http://localhost:5173`).

## Build de producción

```bash
npm run build
npm run preview
```

## Despliegue en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `autorepuestos`).
2. En `vite.config.js`, ajusta `base` con el nombre de tu repo:
   ```js
   base: '/autorepuestos/'
   ```
3. Sube el proyecto al repositorio:
   ```bash
   git init
   git add .
   git commit -m "Proyecto final AutoRepuestos"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/autorepuestos.git
   git push -u origin main
   ```
4. En GitHub: **Settings → Pages → Source: GitHub Actions**.
5. El workflow incluido en `.github/workflows/deploy.yml` construye y publica automáticamente al hacer push a `main`.
6. La URL quedará como: `https://TU_USUARIO.github.io/autorepuestos/`

## Funcionalidades (cumplimiento de consignas)

- **JS ES6+**: módulos, arrow functions, destructuring, template literals, `const/let`, array methods.
- **Objetos, arrays y JSON**: catálogo en `public/data/repuestos.json` (array de objetos).
- **DOM, eventos y formularios**: búsqueda/filtros, agregar/quitar cotización, formulario con validación y mensajes.
- **API con Axios**: `src/services/api.js` realiza `GET` al JSON; la UI maneja estados de carga/error.
- **Vue.js + Vite**: componentes reutilizables y proyecto con Vite.

## Autor

- Estudiante: _(completar)_
- Asignatura: Diseño Web II
- Universidad: UPDS
- Gestión: 2026
