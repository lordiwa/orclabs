<template>
  <div class="page-content">
    <h1 class="page-title">🔥 Arsenal de Guerra</h1>
    <p class="page-subtitle brutal-border">Herramientas que <span class="orc-accent">rompen límites</span> y destrozan la competencia</p>

    <div class="demo-tabs">
      <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="['tab-button', { active: activeTab === tab.id }]"
      >
        {{ tab.icon }} {{ tab.name }}
      </button>
    </div>

    <div class="demo-content">
      <transition name="slide-fade" mode="out-in">
        <DemoTab
            :key="activeTab"
            :tab-data="getCurrentTab()"
        />
      </transition>
    </div>

    <div class="war-stats">
      <h2 class="stats-title">📊 Estadísticas de Batalla</h2>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-number">99.9%</div>
          <div class="stat-label">Uptime Brutal</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">&lt;0.1s</div>
          <div class="stat-label">Tiempo de Respuesta</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">0</div>
          <div class="stat-label">Tonterías Toleradas</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DemoTab from '../components/DemoTab.vue'

export default {
  name: 'Demo',
  components: {
    DemoTab
  },
  data() {
    return {
      activeTab: 'power',
      tabs: [
        {
          id: 'power',
          icon: '💀',
          name: 'Fuerza Bruta',
          title: '💀 Poder de Procesamiento Extremo',
          content: 'Cuando otros fallan por complejidad, nosotros atacamos con fuerza bruta inteligente. Optimización brutal que hace que el hardware llore de felicidad.',
          features: [
            'Algoritmos que no conocen límites',
            'Paralelización salvaje',
            'Optimización hasta el último byte',
            'Performance que rompe expectativas'
          ],
          techSpecs: 'Escalabilidad horizontal infinita | Multi-threading agresivo | Cache inteligente'
        },
        {
          id: 'intelligence',
          icon: '🧠',
          name: 'Cerebro Afilado',
          title: '🧠 Inteligencia Artificial Sin Piedad',
          content: 'IA que piensa como orco: directa, eficiente y letal. Machine Learning que aprende rápido y ejecuta sin dudar.',
          features: [
            'ML que converge en tiempo récord',
            'Predicciones brutalmente precisas',
            'Auto-optimización constante',
            'Decisiones instantáneas basadas en datos'
          ],
          techSpecs: 'Neural Networks agresivos | Deep Learning optimizado | Inferencia en tiempo real'
        },
        {
          id: 'hack',
          icon: '⚡',
          name: 'Hack Mode',
          title: '⚡ Modo Hackeo Activado',
          content: 'Cuando el camino normal no existe, creamos uno nuevo. Ingeniería inversa, exploración de sistemas y soluciones que nadie más ve.',
          features: [
            'Pentesting sin límites éticos (con permiso)',
            'Exploración de vulnerabilidades',
            'Automatización de exploits',
            'Red teaming que enseña lecciones'
          ],
          techSpecs: 'Custom exploits | Automated reconnaissance | Zero-day research | Ethical hacking'
        }
      ]
    }
  },
  methods: {
    getCurrentTab() {
      return this.tabs.find(tab => tab.id === this.activeTab)
    }
  }
}
</script>

<style scoped>
.demo-tabs {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.tab-button {
  background: rgba(0, 0, 0, 0.9);
  color: #cccccc;
  border: 2px solid #1a1a1a;
  padding: 1rem 2rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-family: 'Rajdhani', sans-serif;
  font-size: 1rem;
}

.tab-button:hover {
  border-color: #ff0000;
  color: #ff0000;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(255, 0, 0, 0.3);
  background: rgba(0, 0, 0, 0.95);
}

.tab-button.active {
  background: #ff0000;
  color: #ffffff;
  border-color: #ff0000;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(255, 0, 0, 0.4);
}

.slide-fade-enter-active, .slide-fade-leave-active {
  transition: all 0.4s ease;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(50px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-50px);
}

.war-stats {
  margin-top: 4rem;
  text-align: center;
}

.stats-title {
  font-family: 'Orbitron', monospace;
  color: #ff0000;
  font-size: 2rem;
  margin-bottom: 2rem;
  font-weight: 900;
  text-transform: uppercase;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.stat-card {
  background: rgba(0, 0, 0, 0.9);
  padding: 2rem;
  border: 2px solid #1a1a1a;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  border-color: #ff0000;
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(255, 0, 0, 0.3);
  background: rgba(0, 0, 0, 0.95);
}

.stat-number {
  font-family: 'Orbitron', monospace;
  font-size: 2.5rem;
  color: #ff0000;
  font-weight: 900;
  margin-bottom: 0.5rem;
}

.stat-label {
  color: #cccccc;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

@media (max-width: 768px) {
  .demo-tabs {
    flex-direction: column;
    align-items: center;
  }

  .tab-button {
    width: 100%;
    max-width: 300px;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>