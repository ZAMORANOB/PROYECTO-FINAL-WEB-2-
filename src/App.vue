<script setup>
import { computed, onMounted, ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import ProductFilter from './components/ProductFilter.vue'
import ProductList from './components/ProductList.vue'
import QuoteForm from './components/QuoteForm.vue'
import AppFooter from './components/AppFooter.vue'
import { getRepuestos } from './services/api.js'

// --- Estado principal (Composition API) ---
const repuestos = ref([])
const cargando = ref(false)
const error = ref('')

const busqueda = ref('')
const categoriaSeleccionada = ref('')
const orden = ref('relevancia')

const cotizacion = ref([])

// --- Carga de datos con Axios (consumo de API/JSON) ---
const cargarRepuestos = async () => {
  cargando.value = true
  error.value = ''
  try {
    const data = await getRepuestos()
    // Validamos que la respuesta sea un arreglo de objetos.
    repuestos.value = Array.isArray(data) ? data : []
    console.log('✅ AutoRepuestos: todo está funcionando correctamente.')
    console.log(`📦 Catálogo cargado: ${repuestos.value.length} productos | Categorías: ${categorias.value.length}`)
  } catch (err) {
    console.error('Error al cargar repuestos:', err)
    error.value =
      'No se pudo cargar el catálogo de repuestos. Verifica tu conexión o intenta nuevamente.'
  } finally {
    cargando.value = false
  }
}

onMounted(() => {
  cargarRepuestos()
})

// --- Datos derivados (computed) ---
const categorias = computed(() => {
  const set = new Set(repuestos.value.map((r) => r.categoria))
  return Array.from(set).sort((a, b) => a.localeCompare(b))
})

const repuestosFiltrados = computed(() => {
  const termino = busqueda.value.trim().toLowerCase()

  // Filtrado por texto y categoría (uso de filter/includes).
  let resultado = repuestos.value.filter((r) => {
    const coincideTexto =
      !termino ||
      r.nombre.toLowerCase().includes(termino) ||
      r.vehiculo.toLowerCase().includes(termino) ||
      r.marca.toLowerCase().includes(termino) ||
      r.categoria.toLowerCase().includes(termino)

    const coincideCategoria =
      !categoriaSeleccionada.value || r.categoria === categoriaSeleccionada.value

    return coincideTexto && coincideCategoria
  })

  // Ordenamiento (uso de sort / spread para no mutar el original).
  resultado = [...resultado].sort((a, b) => {
    switch (orden.value) {
      case 'precio-asc':
        return a.precio - b.precio
      case 'precio-desc':
        return b.precio - a.precio
      case 'nombre':
        return a.nombre.localeCompare(b.nombre)
      default:
        return a.id - b.id
    }
  })

  return resultado
})

const totalItemsCotizacion = computed(() =>
  cotizacion.value.reduce((acc, item) => acc + item.cantidad, 0)
)

// --- Acciones (eventos) ---
const limpiarFiltros = () => {
  busqueda.value = ''
  categoriaSeleccionada.value = ''
  orden.value = 'relevancia'
}

const agregarACotizacion = (producto) => {
  const existente = cotizacion.value.find((item) => item.id === producto.id)
  if (existente) {
    // Aumenta cantidad sin superar stock.
    if (existente.cantidad < producto.stock) {
      existente.cantidad += 1
    }
  } else {
    cotizacion.value.push({
      id: producto.id,
      nombre: producto.nombre,
      marca: producto.marca,
      precio: producto.precio,
      imagen: producto.imagen,
      stock: producto.stock,
      cantidad: 1,
    })
  }
}

const quitarDeCotizacion = (id) => {
  cotizacion.value = cotizacion.value.filter((item) => item.id !== id)
}

const cambiarCantidad = ({ id, cantidad }) => {
  const item = cotizacion.value.find((i) => i.id === id)
  if (!item) return
  const n = Number(cantidad)
  if (Number.isNaN(n) || n < 1) {
    item.cantidad = 1
    return
  }
  item.cantidad = Math.min(n, item.stock)
}

const limpiarCotizacion = () => {
  cotizacion.value = []
}

const irACotizacion = () => {
  const el = document.getElementById('cotizacion')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div class="app">
    <AppHeader :cart-count="totalItemsCotizacion" @ir-cotizacion="irACotizacion" />

    <main>
      <section class="hero">
        <div class="container hero-inner">
          <div class="hero-copy">
            <p class="hero-kicker">Tu tienda de confianza</p>
            <h1 class="hero-title">Repuestos para tu vehículo, <span class="hero-accent">al mejor precio</span></h1>
            <p class="hero-text">
              Encuentra repuestos originales y alternativos para las principales marcas.
              Cotiza en línea y recibe atención personalizada.
            </p>
            <div class="hero-actions">
              <a href="#catalogo" class="btn btn-primary">Ver catálogo</a>
              <a href="#cotizacion" class="btn btn-hero-outline">Solicitar cotización</a>
            </div>
            <div class="hero-stats">
              <div class="stat">
                <span class="stat-num">{{ repuestos.length }}+</span>
                <span class="stat-label">Repuestos</span>
              </div>
              <div class="stat">
                <span class="stat-num">{{ categorias.length }}</span>
                <span class="stat-label">Categorías</span>
              </div>
              <div class="stat">
                <span class="stat-num">100%</span>
                <span class="stat-label">Garantía</span>
              </div>
            </div>
          </div>
          <div class="hero-visual" aria-hidden="true">
            <div class="hero-card">
              <div class="hero-card-icon">
                <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.2">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
              </div>
              <p class="hero-card-title">Calidad garantizada</p>
              <p class="hero-card-text">Trabajamos con marcas reconocidas para asegurar el rendimiento de tu vehículo.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="catalog" id="catalogo">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="eyebrow">Nuestro catálogo</p>
              <h2 class="section-title">Encuentra el repuesto que necesitas</h2>
              <p class="section-subtitle">Filtra por nombre, marca, vehículo o categoría.</p>
            </div>
            <button class="btn btn-outline btn-sm reload-btn" @click="cargarRepuestos" :disabled="cargando">
              {{ cargando ? 'Cargando...' : 'Recargar catálogo' }}
            </button>
          </div>

          <ProductFilter
            v-model:busqueda="busqueda"
            v-model:categoria="categoriaSeleccionada"
            v-model:orden="orden"
            :categorias="categorias"
            :total="repuestos.length"
            :total-filtrados="repuestosFiltrados.length"
            @limpiar="limpiarFiltros"
          />

          <div v-if="cargando" class="status-msg">
            <div class="spinner" aria-hidden="true"></div>
            <p>Cargando repuestos...</p>
          </div>

          <div v-else-if="error" class="status-msg error">
            <p>{{ error }}</p>
            <button class="btn btn-primary btn-sm retry-btn" @click="cargarRepuestos">Reintentar</button>
          </div>

          <ProductList
            v-else
            :productos="repuestosFiltrados"
            @agregar="agregarACotizacion"
          />
        </div>
      </section>

      <div class="container">
        <QuoteForm
          :items="cotizacion"
          @quitar="quitarDeCotizacion"
          @cambiar-cantidad="cambiarCantidad"
          @limpiar="limpiarCotizacion"
        />
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  color: #fff;
  padding: 4rem 0;
  overflow: hidden;
  background: #0a0a0b;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.hero::before {
  content: '';
  position: absolute;
  inset: -50%;
  background:
    radial-gradient(ellipse 35% 35% at 20% 30%, rgba(255, 255, 255, 0.16), transparent 70%),
    radial-gradient(ellipse 30% 40% at 75% 60%, rgba(245, 158, 11, 0.12), transparent 70%),
    radial-gradient(ellipse 25% 25% at 55% 20%, rgba(255, 255, 255, 0.1), transparent 70%);
  animation: heroFloat 14s ease-in-out infinite alternate;
  pointer-events: none;
}

.hero::after {
  content: '';
  position: absolute;
  top: -40%;
  right: -10%;
  width: 520px;
  height: 520px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50%;
  box-shadow: 0 0 0 40px rgba(255, 255, 255, 0.03), 0 0 0 80px rgba(255, 255, 255, 0.015);
  animation: ringPulse 10s ease-in-out infinite alternate;
  pointer-events: none;
}

@keyframes heroFloat {
  0% {
    transform: translate(0, 0) rotate(0deg) scale(1);
  }
  100% {
    transform: translate(4%, 2%) rotate(8deg) scale(1.08);
  }
}

@keyframes ringPulse {
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 0.7;
  }
  100% {
    transform: translate(-30px, 20px) scale(1.08);
    opacity: 1;
  }
}

.hero-inner {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 2rem;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-kicker {
  color: #fbbf24;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-size: 0.8rem;
  margin-bottom: 0.75rem;
}

.hero-title {
  font-size: clamp(1.8rem, 4vw, 3rem);
  line-height: 1.15;
  margin-bottom: 1rem;
  font-weight: 800;
}

.hero-accent {
  color: #d4d4d8;
  background: linear-gradient(90deg, #f5f5f5, #a1a1aa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-text {
  color: #b4b8c0;
  font-size: 1.05rem;
  max-width: 600px;
  margin-bottom: 1.5rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.btn-hero-outline {
  background: transparent;
  border: 2px solid rgba(255, 255, 255, 0.35);
  color: #f3f4f6;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.7rem 1.2rem;
  border-radius: 6px;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-hero-outline:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: #fff;
}

.hero-stats {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat-num {
  font-size: 1.5rem;
  font-weight: 800;
  color: #f3f4f6;
}

.stat-label {
  font-size: 0.8rem;
  color: #9ca3af;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.hero-visual {
  display: flex;
  justify-content: center;
  position: relative;
  z-index: 1;
}

.hero-card {
  background: linear-gradient(180deg, rgba(55, 55, 60, 0.7), rgba(20, 20, 22, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2.5rem 2rem;
  max-width: 340px;
  text-align: center;
  backdrop-filter: blur(8px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
  animation: cardFloat 6s ease-in-out infinite alternate;
}

@keyframes cardFloat {
  0% {
    transform: translateY(0px);
  }
  100% {
    transform: translateY(-10px);
  }
}

.hero-card-icon {
  color: #d4d4d8;
  margin-bottom: 1rem;
  filter: drop-shadow(0 0 12px rgba(255, 255, 255, 0.12));
}

.hero-card-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.hero-card-text {
  color: #aeb4be;
  font-size: 0.9rem;
  line-height: 1.6;
}

.catalog {
  padding: 2.5rem 0;
  position: relative;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0.5rem;
  flex-wrap: wrap;
}

.eyebrow {
  color: #fbbf24;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  font-size: 0.75rem;
  margin-bottom: 0.35rem;
}

.reload-btn {
  margin-top: 0.5rem;
}

.retry-btn {
  margin-top: 1rem;
}

@media (max-width: 900px) {
  .hero-inner {
    grid-template-columns: 1fr;
  }
  .hero-visual {
    display: none;
  }
}
</style>
