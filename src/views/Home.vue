<template>
  <div class="page-content">
    <div class="hero-section">
      <h1 class="page-title">⚡ Cerebro y Músculo en un Solo Golpe</h1>
      <p class="page-subtitle brutal-border">Fuerza bruta, cerebro afilado. <span class="orc-accent">El orco que resuelve lo imposible.</span></p>
      <div class="hero-description">
        <p>Somos <span class="orc-accent">OrcLabs</span> - donde la <span class="tech-text">inteligencia sin adornos</span> se encuentra con la determinación brutal. No perdemos tiempo con lo innecesario. <strong>Hacemos que funcione.</strong></p>
      </div>
      <router-link to="/demo" class="cta-button">🔥 MOSTRAR ARSENAL</router-link>
    </div>

    <div class="content-section">
      <h2 class="section-title">🛠️ Qué Hacemos</h2>
      <p class="section-description">No somos delicados. Somos <span class="orc-accent">efectivos</span>. Construimos, hackeamos y transformamos con la precisión de un sabio y la fuerza de un rebelde.</p>

      <div class="services-grid">
        <ServiceCard
            v-for="service in services"
            :key="service.id"
            :title="service.title"
            :description="service.description"
            :icon="service.icon"
        />
      </div>
    </div>

    <div class="battle-cry">
      <h2 class="cry-title">💀 Modo Orco Activado</h2>
      <p>"<em>Mientras otros hablan, nosotros <span class="orc-accent">construimos</span>. Mientras otros dudan, nosotros <span class="orc-accent">ejecutamos</span>. Sin adornos. Sin excusas. Solo <strong>resultados brutales</strong>.</em>"</p>
    </div>
  </div>
</template>

<script>
import ServiceCard from '../components/ServiceCard.vue'

export default {
  name: 'Home',
  components: {
    ServiceCard
  },
  data() {
    return {
      services: [
        {
          id: 1,
          icon: '🔧',
          title: 'Desarrollo Brutal',
          description: 'Código limpio, funcional y sin tonterías. Si no sirve, no existe.'
        },
        {
          id: 2,
          icon: '⚡',
          title: 'Soluciones Rápidas',
          description: 'Problemas complejos, soluciones directas. El orco encuentra el camino más eficiente.'
        },
        {
          id: 3,
          icon: '🎯',
          title: 'Estrategia Afilada',
          description: 'Cerebro de sabio, ejecución de guerrero. Planeamos, atacamos, ganamos.'
        }
      ]
    }
  }
}
</script>

<style scoped>
.hero-section {
  text-align: center;
  padding: 3rem 0;
  position: relative;
}

.hero-description {
  margin: 2rem 0;
  font-size: 1.2rem;
  line-height: 1.6;
}

.content-section {
  margin-top: 4rem;
}

.section-title {
  font-family: 'Orbitron', monospace;
  color: #ff0000;
  font-size: 2rem;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 900;
}

.section-description {
  font-size: 1.1rem;
  margin-bottom: 2rem;
  color: #cccccc;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.battle-cry {
  margin-top: 4rem;
  padding: 2rem;
  background: rgba(255, 0, 0, 0.05);
  border: 2px solid #ff0000;
  border-radius: 8px;
  text-align: center;
}

.cry-title {
  font-family: 'Orbitron', monospace;
  color: #ff0000;
  font-size: 1.8rem;
  margin-bottom: 1rem;
  font-weight: 900;
  text-transform: uppercase;
}

.battle-cry p {
  font-size: 1.1rem;
  font-style: italic;
  color: #ffffff;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .hero-section {
    padding: 2rem 0;
  }

  .section-title {
    font-size: 1.6rem;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>