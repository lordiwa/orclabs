<template>
  <div class="demo-tab">
    <h2>{{ tabData.title }}</h2>
    <p class="tab-description">{{ tabData.content }}</p>

    <div class="features-section">
      <h3>🔥 Capacidades de Batalla:</h3>
      <ul class="features-list">
        <li v-for="feature in tabData.features" :key="feature">
          {{ feature }}
        </li>
      </ul>
    </div>

    <div class="tech-specs">
      <h3>⚡ Especificaciones Técnicas:</h3>
      <div class="specs-content">
        <code class="tech-code">{{ tabData.techSpecs }}</code>
      </div>
    </div>

    <div class="battle-mode">
      <button class="activate-button">💀 ACTIVAR MODO COMBATE</button>
      <p class="warning-text">⚠️ Solo para orcos experimentados</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DemoTab',
  props: {
    tabData: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
.demo-tab h2 {
  font-family: 'Orbitron', monospace;
  color: #ff0000;
  margin-bottom: 1.5rem;
  font-weight: 900;
  text-transform: uppercase;
}

.tab-description {
  font-size: 1.1rem;
  color: #cccccc;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.features-section {
  margin-top: 2rem;
  background: rgba(26, 26, 26, 0.6);
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #ff0000;
}

.features-section h3 {
  font-family: 'Orbitron', monospace;
  color: #ff0000;
  margin-bottom: 1rem;
  font-weight: 700;
  text-transform: uppercase;
}

.features-list {
  list-style: none;
  padding: 0;
}

.features-list li {
  padding: 0.8rem 0;
  border-bottom: 1px solid #333;
  color: #ffffff;
  font-weight: 600;
  position: relative;
}

.features-list li:before {
  content: "⚔️";
  color: #ff0000;
  font-weight: bold;
  margin-right: 1rem;
}

.features-list li:last-child {
  border-bottom: none;
}

.tech-specs {
  margin-top: 2rem;
  background: rgba(0, 0, 0, 0.8);
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid #333;
}

.tech-specs h3 {
  font-family: 'Orbitron', monospace;
  color: #00ff00;
  margin-bottom: 1rem;
  font-weight: 700;
  text-transform: uppercase;
}

.tech-code {
  display: block;
  background: #000000;
  color: #00ff00;
  padding: 1rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  border: 1px solid #00ff00;
  line-height: 1.4;
}

.battle-mode {
  margin-top: 3rem;
  text-align: center;
  padding: 2rem;
  background: rgba(255, 0, 0, 0.1);
  border: 2px solid #ff0000;
  border-radius: 8px;
}

.activate-button {
  background: linear-gradient(45deg, #ff0000, #cc0000);
  color: #ffffff;
  border: none;
  padding: 1.2rem 2.5rem;
  border-radius: 4px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Orbitron', monospace;
}

.activate-button:hover {
  background: linear-gradient(45deg, #ffffff, #f0f0f0);
  color: #ff0000;
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(255, 0, 0, 0.5);
}

.warning-text {
  color: #ff6666;
  font-style: italic;
  margin-top: 1rem;
  font-size: 0.9rem;
}
</style>