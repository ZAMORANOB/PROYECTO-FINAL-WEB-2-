<script setup>
defineProps({
  busqueda: { type: String, default: '' },
  categoria: { type: String, default: '' },
  categorias: { type: Array, default: () => [] },
  orden: { type: String, default: 'relevancia' },
  total: { type: Number, default: 0 },
  totalFiltrados: { type: Number, default: 0 },
})

const emit = defineEmits(['update:busqueda', 'update:categoria', 'update:orden', 'limpiar'])

const onBusqueda = (event) => emit('update:busqueda', event.target.value)
const onCategoria = (event) => emit('update:categoria', event.target.value)
const onOrden = (event) => emit('update:orden', event.target.value)
</script>

<template>
  <div class="filters">
    <div class="filter-group search-group">
      <label class="filter-label" for="busqueda">Buscar repuesto</label>
      <div class="input-wrap">
        <span class="input-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
        </span>
        <input
          id="busqueda"
          class="input"
          type="text"
          :value="busqueda"
          @input="onBusqueda"
          placeholder="Ej: pastillas, Toyota, filtro..."
          autocomplete="off"
        />
      </div>
    </div>

    <div class="filter-group">
      <label class="filter-label" for="categoria">Categoría</label>
      <select id="categoria" class="input" :value="categoria" @change="onCategoria">
        <option value="">Todas las categorías</option>
        <option v-for="cat in categorias" :key="cat" :value="cat">
          {{ cat }}
        </option>
      </select>
    </div>

    <div class="filter-group">
      <label class="filter-label" for="orden">Ordenar por</label>
      <select id="orden" class="input" :value="orden" @change="onOrden">
        <option value="relevancia">Relevancia</option>
        <option value="precio-asc">Precio: menor a mayor</option>
        <option value="precio-desc">Precio: mayor a menor</option>
        <option value="nombre">Nombre (A-Z)</option>
      </select>
    </div>

    <div class="filter-group filter-actions">
      <label class="filter-label">&nbsp;</label>
      <button class="btn btn-outline btn-sm clear-btn" @click="$emit('limpiar')">
        Limpiar filtros
      </button>
    </div>
  </div>

  <p class="results-info">
    Mostrando <strong>{{ totalFiltrados }}</strong> de <strong>{{ total }}</strong> repuestos
    <span v-if="busqueda || categoria" class="active-filters">
      <span v-if="busqueda" class="filter-chip">Búsqueda: "{{ busqueda }}"</span>
      <span v-if="categoria" class="filter-chip">Categoría: {{ categoria }}</span>
    </span>
  </p>
</template>

<style scoped>
.filters {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 1rem;
  align-items: end;
  background: rgba(26, 28, 32, 0.9);
  padding: 1.25rem;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  border: 1px solid rgba(255, 255, 255, 0.06);
  margin-bottom: 1rem;
  backdrop-filter: blur(6px);
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.filter-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #d4d4d8;
}

.input-wrap {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  display: flex;
}

.input {
  width: 100%;
  padding: 0.7rem 0.9rem;
  border: 1px solid #3f3f46;
  border-radius: 6px;
  font-size: 0.95rem;
  color: #f3f4f6;
  background: #141518;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.input::placeholder {
  color: #71717a;
}

.input option {
  background: #1a1c20;
  color: #f3f4f6;
}

.input-wrap .input {
  padding-left: 2.4rem;
}

.input:focus {
  outline: none;
  border-color: #a1a1aa;
  box-shadow: 0 0 0 3px rgba(161, 161, 170, 0.12);
}

.filter-actions {
  justify-content: flex-end;
}

.clear-btn {
  white-space: nowrap;
}

.results-info {
  color: var(--muted);
  font-size: 0.9rem;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.active-filters {
  display: inline-flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.filter-chip {
  background: #27272a;
  color: #e4e4e7;
  border: 1px solid #3f3f46;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  font-size: 0.78rem;
}

@media (max-width: 900px) {
  .filters {
    grid-template-columns: 1fr 1fr;
  }
  .search-group {
    grid-column: span 2;
  }
}

@media (max-width: 560px) {
  .filters {
    grid-template-columns: 1fr;
  }
  .search-group {
    grid-column: span 1;
  }
}
</style>
