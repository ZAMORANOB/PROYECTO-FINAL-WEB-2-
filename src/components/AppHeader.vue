<script setup>
defineProps({
  cartCount: {
    type: Number,
    default: 0,
  },
})

defineEmits(['ir-cotizacion'])
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <div class="brand">
        <span class="brand-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M5 17h14l-2-6H7l-2 6z" />
            <circle cx="8.5" cy="17.5" r="1.8" />
            <circle cx="15.5" cy="17.5" r="1.8" />
            <path d="M7 11l1.5-4h7L17 11" />
          </svg>
        </span>
        <div>
          <p class="brand-name">Auto<span class="accent">Repuestos</span></p>
          <p class="brand-tag">Repuestos confiables para tu vehículo</p>
        </div>
      </div>

      <nav class="nav">
        <a href="#catalogo" class="nav-link">Catálogo</a>
        <a href="#cotizacion" class="nav-link">Cotización</a>
        <button class="cart-btn" @click="$emit('ir-cotizacion')" aria-label="Ver cotización">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M6 6h15l-1.5 9h-13z" />
            <circle cx="9" cy="19" r="1.5" />
            <circle cx="17" cy="19" r="1.5" />
            <path d="M6 6L5 3H2" />
          </svg>
          <span class="cart-label">Cotización</span>
          <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: rgba(10, 10, 10, 0.88);
  color: #fff;
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  background: linear-gradient(180deg, #2a2a2e, #141416);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  color: #e4e4e7;
}

.brand-name {
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: 0.5px;
}

.accent {
  color: #a1a1aa;
}

.brand-tag {
  font-size: 0.78rem;
  color: #9ca3af;
  margin-top: 2px;
}

.nav {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
}

.nav-link {
  color: #d4d4d8;
  font-weight: 500;
  font-size: 0.95rem;
  transition: color 0.2s;
}

.nav-link:hover {
  color: #ffffff;
}

.cart-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.18);
  padding: 0.55rem 1rem;
  border-radius: 6px;
  font-weight: 600;
  position: relative;
  transition: background 0.2s, border-color 0.2s;
}

.cart-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.35);
}

.cart-badge {
  background: #e4e4e7;
  color: #111;
  font-size: 0.72rem;
  font-weight: 800;
  min-width: 20px;
  height: 20px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 5px;
}

@media (max-width: 700px) {
  .brand-tag {
    display: none;
  }
  .nav-link {
    display: none;
  }
}
</style>
