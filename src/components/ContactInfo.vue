<template>
  <div class="contact-info">
    <h2 class="info-title">🏰 Coordenadas del Cuartel General</h2>
    <p class="info-subtitle">Múltiples canales de ataque disponibles. <span class="orc-accent">Elige tu arma.</span></p>

    <div class="info-grid">
      <div class="info-card email-card">
        <div class="icon">📧</div>
        <h3>Canal Digital</h3>
        <p class="contact-detail">info@orclabs.com</p>
        <p class="contact-note">Respuesta en &lt; 2 horas</p>
      </div>

      <div class="info-card phone-card">
        <div class="icon">📞</div>
        <h3>Línea Directa</h3>
        <p class="contact-detail">+1 (555) ORC-LABS</p>
        <p class="contact-note">Solo emergencias brutales</p>
      </div>

      <div class="info-card location-card">
        <div class="icon">📍</div>
        <h3>Fortaleza Principal</h3>
        <p class="contact-detail">123 Hack Street<br>Tech Valley, CA 94000</p>
        <p class="contact-note">Visitas solo con cita previa</p>
      </div>

      <div class="info-card discord-card">
        <div class="icon">💬</div>
        <h3>Guerra Digital</h3>
        <p class="contact-detail">Discord: OrcLabs#1337</p>
        <p class="contact-note">Chat en tiempo real</p>
      </div>

      <div class="info-card github-card">
        <div class="icon">⚡</div>
        <h3>Arsenal Público</h3>
        <p class="contact-detail">github.com/orclabs</p>
        <p class="contact-note">Código abierto y brutal</p>
      </div>

      <div class="info-card emergency-card">
        <div class="icon">🚨</div>
        <h3>Emergencias</h3>
        <p class="contact-detail">emergency@orclabs.com</p>
        <p class="contact-note">Respuesta inmediata 24/7</p>
      </div>
    </div>

    <div class="battle-hours">
      <h3>⏰ Horarios de Batalla</h3>
      <div class="hours-grid">
        <div class="hours-item">
          <span class="day">Lun - Vie:</span>
          <span class="time">24/7 (Modo Orco Activado)</span>
        </div>
        <div class="hours-item">
          <span class="day">Fines de Semana:</span>
          <span class="time">Solo emergencias épicas</span>
        </div>
        <div class="hours-item">
          <span class="day">Zona Horaria:</span>
          <span class="time">UTC-8 (Pacific Time)</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactInfo'
}
</script>

<style scoped>
.contact-info {
  text-align: center;
  margin-top: 3rem;
}

.info-title {
  font-family: 'Orbitron', monospace;
  color: #ff0000;
  font-size: 2rem;
  margin-bottom: 1rem;
  font-weight: 900;
  text-transform: uppercase;
}

.info-subtitle {
  color: #cccccc;
  margin-bottom: 3rem;
  font-size: 1.1rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.info-card {
  background: rgba(26, 26, 26, 0.8);
  padding: 2rem;
  border-radius: 8px;
  border: 2px solid #333;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.info-card:hover {
  transform: translateY(-5px);
  border-color: #ff0000;
  box-shadow: 0 10px 30px rgba(255, 0, 0, 0.3);
}

.info-card:before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #ff0000, transparent);
  transform: translateX(-100%);
  transition: transform 0.3s ease;
}

.info-card:hover:before {
  transform: translateX(0);
}

.icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.info-card h3 {
  font-family: 'Orbitron', monospace;
  color: #ff0000;
  margin-bottom: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.contact-detail {
  color: #ffffff;
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.contact-note {
  color: #999;
  font-size: 0.9rem;
  font-style: italic;
}

.battle-hours {
  background: rgba(255, 0, 0, 0.1);
  border: 2px solid #ff0000;
  border-radius: 8px;
  padding: 2rem;
  margin-top: 3rem;
}

.battle-hours h3 {
  font-family: 'Orbitron', monospace;
  color: #ff0000;
  margin-bottom: 1.5rem;
  font-weight: 700;
  text-transform: uppercase;
}

.hours-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.hours-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 4px;
}

.day {
  font-weight: 700;
  color: #ff0000;
  text-transform: uppercase;
}

.time {
  color: #ffffff;
  font-weight: 600;
}

@media (max-width: 768px) {
  .info-grid {
    grid-template-columns: 1fr;
  }

  .hours-item {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }

  .info-title {
    font-size: 1.6rem;
  }
}
</style>