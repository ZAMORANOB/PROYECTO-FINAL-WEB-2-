<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <p class="footer-name">Auto<span class="accent">Repuestos</span></p>
        <p class="footer-desc">
          Venta de repuestos y accesorios para vehículos. Calidad, garantía y atención personalizada.
        </p>
      </div>

      <div class="footer-col">
        <h4 class="footer-title">Contacto</h4>
        <ul class="footer-list">
          <li>Santa Cruz de la Sierra, Bolivia</li>
          <li>Tel: +591 700-00000</li>
          <li>ventas@autorepuestos.com</li>
          <li>Lun - Sáb: 8:00 - 18:00</li>
        </ul>
      </div>

      <div class="footer-col">
        <h4 class="footer-title">Categorías</h4>
        <ul class="footer-list">
          <li><a href="#catalogo">Frenos</a></li>
          <li><a href="#catalogo">Motor</a></li>
          <li><a href="#catalogo">Suspensión</a></li>
          <li><a href="#catalogo">Eléctrico</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <p>© {{ new Date().getFullYear() }} AutoRepuestos. Proyecto académico - Diseño Web II (UPDS).</p>
        <p class="footer-tech">Hecho con Vue 3 + Vite + Axios</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #0a0a0a;
  color: #c4c8cf;
  margin-top: 3rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.footer-inner {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 2rem;
  padding: 2.5rem 0 2rem;
}

.footer-name {
  font-size: 1.5rem;
  font-weight: 800;
  color: #fff;
  margin-bottom: 0.5rem;
}

.accent {
  color: var(--accent);
}

.footer-desc {
  font-size: 0.9rem;
  line-height: 1.7;
  max-width: 340px;
  color: #9ca3af;
}

.footer-title {
  color: #f3f4f6;
  font-size: 0.95rem;
  margin-bottom: 0.75rem;
}

.footer-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.88rem;
  color: #a1a1aa;
}

.footer-list a:hover {
  color: #f3f4f6;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 1rem 0;
  font-size: 0.8rem;
  color: #71717a;
}

.footer-bottom-inner {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.footer-tech {
  color: #c7d7ea;
}

@media (max-width: 800px) {
  .footer-inner {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>
