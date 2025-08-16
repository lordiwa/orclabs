<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-left">
          <span class="footer-logo">⚔️ OrcLabs</span>
          <p class="footer-motto">Inteligencia sin adornos</p>
        </div>
        <div class="footer-right">
          <p>&copy; 2024 OrcLabs. <span class="orc-accent">Todos los derechos brutalmente reservados.</span></p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #000000 0%, #050505 100%);
  color: #999999;
  padding: 2rem 0;
  margin-top: auto;
  border-top: 2px solid #ff0000;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.8);
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-logo {
  font-family: 'Orbitron', monospace;
  font-size: 1.2rem;
  font-weight: 900;
  color: #ffffff;
  text-transform: uppercase;
}

.footer-motto {
  font-size: 0.9rem;
  color: #999;
  margin-top: 0.5rem;
  font-style: italic;
}

.footer-right p {
  font-weight: 600;
}

.orc-accent {
  color: #ff0000;
  font-weight: 700;
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}
</style>