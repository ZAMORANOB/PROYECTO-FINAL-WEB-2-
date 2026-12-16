<script setup>
import { computed, reactive } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['quitar', 'cambiar-cantidad', 'limpiar'])

const form = reactive({
  nombre: '',
  telefono: '',
  email: '',
  vehiculo: '',
  mensaje: '',
})

const errors = reactive({
  nombre: '',
  telefono: '',
  email: '',
  items: '',
})

const enviado = reactive({
  ok: false,
  numero: '',
})

const formatPrecio = (valor) =>
  new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency: 'BOB',
    minimumFractionDigits: 0,
  }).format(valor)

const total = computed(() =>
  props.items.reduce((acc, item) => acc + item.precio * item.cantidad, 0)
)

const totalUnidades = computed(() =>
  props.items.reduce((acc, item) => acc + item.cantidad, 0)
)

const validar = () => {
  errors.nombre = ''
  errors.telefono = ''
  errors.email = ''
  errors.items = ''

  let ok = true

  const nombre = form.nombre.trim()
  if (!nombre) {
    errors.nombre = 'El nombre es obligatorio.'
    ok = false
  } else if (nombre.length < 3) {
    errors.nombre = 'El nombre debe tener al menos 3 caracteres.'
    ok = false
  }

  const telefono = form.telefono.trim()
  if (!telefono) {
    errors.telefono = 'El teléfono es obligatorio.'
    ok = false
  } else if (!/^[0-9+\-\s]{7,15}$/.test(telefono)) {
    errors.telefono = 'Ingresa un teléfono válido (7 a 15 dígitos).'
    ok = false
  }

  const email = form.email.trim()
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido.'
    ok = false
  }

  if (props.items.length === 0) {
    errors.items = 'Agrega al menos un repuesto a la cotización.'
    ok = false
  }

  return ok
}

const onCantidad = (id, event) => {
  const valor = Number(event.target.value)
  emit('cambiar-cantidad', { id, cantidad: valor })
}

const generarNumero = () => {
  const fecha = Date.now().toString().slice(-6)
  const rand = Math.floor(100 + Math.random() * 900)
  return `COT-${fecha}-${rand}`
}

const enviar = () => {
  enviado.ok = false
  if (!validar()) return

  // Simula el envío de la cotización (en un proyecto real se enviaría a un backend).
  const numero = generarNumero()
  const payload = {
    numero,
    cliente: { ...form },
    items: props.items.map(({ id, nombre, precio, cantidad }) => ({
      id,
      nombre,
      precio,
      cantidad,
      subtotal: precio * cantidad,
    })),
    total: total.value,
    fecha: new Date().toISOString(),
  }

  // Se registra en consola para evidenciar el objeto JSON construido.
  console.log('Cotización generada:', payload)

  enviado.numero = numero
  enviado.ok = true

  // Limpia el formulario y la cotización.
  form.nombre = ''
  form.telefono = ''
  form.email = ''
  form.vehiculo = ''
  form.mensaje = ''
  emit('limpiar')
}

const resetMensaje = () => {
  enviado.ok = false
}
</script>

<template>
  <section class="quote" id="cotizacion">
    <div class="quote-header">
      <div>
        <h2 class="section-title">Solicitar cotización</h2>
        <p class="section-subtitle">
          Revisa los repuestos seleccionados y completa tus datos para recibir una cotización.
        </p>
      </div>
    </div>

    <div class="quote-layout">
      <div class="quote-cart">
        <div class="panel-title-row">
          <h3 class="panel-title">Repuestos seleccionados</h3>
          <span class="badge">{{ totalUnidades }} unidad(es)</span>
        </div>

        <p v-if="errors.items" class="field-error items-error">{{ errors.items }}</p>

        <div v-if="items.length === 0" class="cart-empty">
          <p>No has agregado repuestos todavía.</p>
          <p class="cart-empty-hint">Explora el catálogo y presiona "Agregar a cotización".</p>
        </div>

        <ul v-else class="cart-list">
          <li v-for="item in items" :key="item.id" class="cart-item">
            <img :src="item.imagen" :alt="item.nombre" class="cart-img" />
            <div class="cart-info">
              <p class="cart-name">{{ item.nombre }}</p>
              <p class="cart-meta">{{ item.marca }} · {{ formatPrecio(item.precio) }}</p>
            </div>
            <div class="cart-qty">
              <label :for="`qty-${item.id}`" class="sr-only">Cantidad</label>
              <input
                :id="`qty-${item.id}`"
                class="qty-input"
                type="number"
                min="1"
                :max="item.stock"
                :value="item.cantidad"
                @input="onCantidad(item.id, $event)"
              />
            </div>
            <p class="cart-subtotal">{{ formatPrecio(item.precio * item.cantidad) }}</p>
            <button class="remove-btn" @click="$emit('quitar', item.id)" aria-label="Quitar repuesto" title="Quitar">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </li>
        </ul>

        <div class="cart-total">
          <span>Total estimado</span>
          <strong class="total-amount">{{ formatPrecio(total) }}</strong>
        </div>
      </div>

      <div class="quote-form-wrap">
        <h3 class="panel-title">Datos del cliente</h3>

        <div v-if="enviado.ok" class="success-box" role="status">
          <h4>¡Cotización enviada!</h4>
          <p>
            Tu número de cotización es <strong>{{ enviado.numero }}</strong>.
            Nos pondremos en contacto contigo pronto.
          </p>
          <button class="btn btn-outline btn-sm" @click="resetMensaje">Nueva cotización</button>
        </div>

        <form class="form" @submit.prevent="enviar" novalidate>
          <div class="field">
            <label class="label" for="nombre">Nombre completo <span class="req">*</span></label>
            <input
              id="nombre"
              v-model="form.nombre"
              class="input"
              :class="{ 'input-error': errors.nombre }"
              type="text"
              placeholder="Ej: Juan Pérez"
              autocomplete="name"
              @input="errors.nombre = ''"
            />
            <p v-if="errors.nombre" class="field-error">{{ errors.nombre }}</p>
          </div>

          <div class="field-row">
            <div class="field">
              <label class="label" for="telefono">Teléfono / WhatsApp <span class="req">*</span></label>
              <input
                id="telefono"
                v-model="form.telefono"
                class="input"
                :class="{ 'input-error': errors.telefono }"
                type="tel"
                placeholder="Ej: 70012345"
                autocomplete="tel"
                @input="errors.telefono = ''"
              />
              <p v-if="errors.telefono" class="field-error">{{ errors.telefono }}</p>
            </div>

            <div class="field">
              <label class="label" for="email">Correo electrónico <span class="optional">(opcional)</span></label>
              <input
                id="email"
                v-model="form.email"
                class="input"
                :class="{ 'input-error': errors.email }"
                type="email"
                placeholder="Ej: juan@correo.com"
                autocomplete="email"
                @input="errors.email = ''"
              />
              <p v-if="errors.email" class="field-error">{{ errors.email }}</p>
            </div>
          </div>

          <div class="field">
            <label class="label" for="vehiculo">Vehículo (marca, modelo, año)</label>
            <input
              id="vehiculo"
              v-model="form.vehiculo"
              class="input"
              type="text"
              placeholder="Ej: Toyota Corolla 2020"
            />
          </div>

          <div class="field">
            <label class="label" for="mensaje">Mensaje o detalle adicional</label>
            <textarea
              id="mensaje"
              v-model="form.mensaje"
              class="input textarea"
              rows="3"
              placeholder="Indica detalles como número de chasis, urgencia, etc."
            ></textarea>
          </div>

          <button type="submit" class="btn btn-primary submit-btn">
            Enviar solicitud de cotización
          </button>
          <p class="form-note"><span class="req">*</span> Campos obligatorios. La cotización es referencial.</p>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.quote {
  padding: 2rem 0 1rem;
}

.quote-layout {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

.quote-cart,
.quote-form-wrap {
  background: rgba(26, 28, 32, 0.92);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(6px);
}

.panel-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
}

.panel-title {
  font-size: 1.1rem;
  color: #f3f4f6;
  margin-bottom: 1rem;
}

.panel-title-row .panel-title {
  margin-bottom: 0;
}

.cart-empty {
  padding: 2rem 1rem;
  text-align: center;
  color: var(--muted);
  background: #141518;
  border: 1px dashed #3f3f46;
  border-radius: 8px;
}

.cart-empty-hint {
  font-size: 0.85rem;
  margin-top: 0.25rem;
}

.cart-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 420px;
  overflow-y: auto;
  padding-right: 4px;
}

.cart-item {
  display: grid;
  grid-template-columns: 56px 1fr 70px 90px 32px;
  gap: 0.75rem;
  align-items: center;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #33363d;
}

.cart-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.cart-img {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 6px;
  background: #2a2d33;
  filter: saturate(0.7) brightness(0.9);
}

.cart-name {
  font-weight: 600;
  font-size: 0.9rem;
  line-height: 1.3;
  color: #f3f4f6;
}

.cart-meta {
  font-size: 0.75rem;
  color: #a1a1aa;
  margin-top: 2px;
}

.qty-input {
  width: 100%;
  padding: 0.45rem;
  border: 1px solid #3f3f46;
  border-radius: 6px;
  text-align: center;
  background: #141518;
  color: #f3f4f6;
}

.cart-subtotal {
  font-weight: 700;
  color: #f3f4f6;
  text-align: right;
  font-size: 0.9rem;
}

.remove-btn {
  background: none;
  border: none;
  color: #71717a;
  padding: 4px;
  border-radius: 4px;
  display: inline-flex;
}

.remove-btn:hover {
  color: #f87171;
  background: rgba(248, 113, 113, 0.1);
}

.cart-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 2px solid #3f3f46;
  font-size: 1rem;
  color: #d4d4d8;
}

.total-amount {
  font-size: 1.4rem;
  color: #f3f4f6;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #d4d4d8;
}

.req {
  color: #f87171;
}

.optional {
  color: var(--muted);
  font-weight: 400;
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

.input:focus {
  outline: none;
  border-color: #a1a1aa;
  box-shadow: 0 0 0 3px rgba(161, 161, 170, 0.12);
}

.input-error {
  border-color: #f87171;
  background: rgba(127, 29, 29, 0.15);
}

.textarea {
  resize: vertical;
  min-height: 80px;
}

.field-error {
  color: var(--danger);
  font-size: 0.78rem;
}

.items-error {
  margin-bottom: 0.75rem;
}

.submit-btn {
  width: 100%;
  padding: 0.85rem;
  font-size: 1rem;
  margin-top: 0.25rem;
}

.form-note {
  font-size: 0.75rem;
  color: var(--muted);
}

.success-box {
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(74, 222, 128, 0.3);
  color: #bbf7d0;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.success-box h4 {
  margin-bottom: 0.25rem;
  color: #4ade80;
}

.success-box p {
  font-size: 0.9rem;
  margin-bottom: 0.75rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(1px, 1px, 1px, 1px);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 980px) {
  .quote-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .field-row {
    grid-template-columns: 1fr;
  }
  .cart-item {
    grid-template-columns: 50px 1fr 32px;
    grid-template-areas:
      'img info remove'
      'img qty subtotal';
    gap: 0.4rem 0.75rem;
  }
  .cart-img {
    grid-area: img;
  }
  .cart-info {
    grid-area: info;
  }
  .cart-qty {
    grid-area: qty;
  }
  .cart-subtotal {
    grid-area: subtotal;
  }
  .remove-btn {
    grid-area: remove;
    justify-self: end;
  }
}
</style>
