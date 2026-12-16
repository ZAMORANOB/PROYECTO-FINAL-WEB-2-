<script setup>
const props = defineProps({
  producto: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['agregar'])

const formatPrecio = (valor) => {
  return new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency: 'BOB',
    minimumFractionDigits: 0,
  }).format(valor)
}

const stockLabel = () => {
  if (props.producto.stock === 0) return { text: 'Agotado', cls: 'out' }
  if (props.producto.stock <= 5) return { text: `Últimas ${props.producto.stock} uds.`, cls: 'low' }
  return { text: `En stock (${props.producto.stock})`, cls: 'ok' }
}

const agregar = () => {
  if (props.producto.stock > 0) {
    emit('agregar', props.producto)
  }
}
</script>

<template>
  <article class="card">
    <div class="card-img-wrap">
      <img :src="producto.imagen" :alt="producto.nombre" class="card-img" loading="lazy" />
      <span class="badge card-category">{{ producto.categoria }}</span>
    </div>

    <div class="card-body">
      <p class="card-brand">{{ producto.marca }}</p>
      <h3 class="card-title">{{ producto.nombre }}</h3>
      <p class="card-vehicle">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="M5 17h14l-2-6H7l-2 6z" />
          <circle cx="8.5" cy="17.5" r="1.5" />
          <circle cx="15.5" cy="17.5" r="1.5" />
        </svg>
        {{ producto.vehiculo }}
      </p>
      <p class="card-desc">{{ producto.descripcion }}</p>

      <div class="card-meta">
        <p class="card-price">{{ formatPrecio(producto.precio) }}</p>
        <span class="stock" :class="stockLabel().cls">{{ stockLabel().text }}</span>
      </div>

      <button
        class="btn btn-primary card-btn"
        :disabled="producto.stock === 0"
        @click="agregar"
      >
        {{ producto.stock === 0 ? 'No disponible' : 'Agregar a cotización' }}
      </button>
    </div>
  </article>
</template>

<style scoped>
.card {
  background: linear-gradient(180deg, #202226 0%, #17181b 100%);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45);
  border-color: rgba(255, 255, 255, 0.16);
}

.card-img-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  background: #2a2d33;
  overflow: hidden;
}

.card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.72) brightness(0.88);
  transition: transform 0.45s ease, filter 0.45s ease;
}

.card:hover .card-img {
  transform: scale(1.04);
  filter: saturate(0.95) brightness(1);
}

.card-category {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(20, 20, 22, 0.82);
  color: #f3f4f6;
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(4px);
}

.card-body {
  padding: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  flex: 1;
}

.card-brand {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #9ca3af;
}

.card-title {
  font-size: 1.05rem;
  color: #f3f4f6;
  line-height: 1.3;
}

.card-vehicle {
  font-size: 0.82rem;
  color: #a1a1aa;
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.card-desc {
  font-size: 0.85rem;
  color: #9ca3af;
  margin-top: 0.25rem;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.75rem;
}

.card-price {
  font-size: 1.3rem;
  font-weight: 800;
  color: #f3f4f6;
}

.stock {
  font-size: 0.75rem;
  font-weight: 600;
}

.stock.ok {
  color: #4ade80;
}

.stock.low {
  color: #fbbf24;
}

.stock.out {
  color: #f87171;
}

.card-btn {
  width: 100%;
  margin-top: 0.75rem;
}

.card-btn:disabled {
  background: #3f3f46;
  color: #71717a;
  cursor: not-allowed;
  box-shadow: none;
}
</style>
