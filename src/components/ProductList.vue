<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  productos: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['agregar'])
</script>

<template>
  <div v-if="productos.length > 0" class="grid">
    <ProductCard
      v-for="producto in productos"
      :key="producto.id"
      :producto="producto"
      @agregar="$emit('agregar', $event)"
    />
  </div>

  <div v-else class="empty">
    <div class="empty-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
        <path d="M8 11h6" />
      </svg>
    </div>
    <h3>No se encontraron repuestos</h3>
    <p>Intenta con otro término de búsqueda o cambia la categoría.</p>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
}

.empty {
  text-align: center;
  padding: 3.5rem 1rem;
  background: rgba(26, 28, 32, 0.85);
  border-radius: var(--radius);
  border: 1px dashed #3f3f46;
  color: var(--muted);
}

.empty-icon {
  margin-bottom: 0.75rem;
  color: #71717a;
}

.empty h3 {
  color: #f3f4f6;
  margin-bottom: 0.25rem;
}

@media (max-width: 1100px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 800px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 520px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
