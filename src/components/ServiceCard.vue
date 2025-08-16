<template>
  <div class="service-card">
    <div class="card-icon">{{ icon }}</div>
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
    <div class="hack-line"></div>
  </div>
</template>

<script>
export default {
  name: 'ServiceCard',
  props: {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    icon: {
      type: String,
      default: '⚔️'
    }
  }
}
</script>

<style scoped>
.service-card {
  background: rgba(0, 0, 0, 0.9);
  padding: 2rem;
  border: 2px solid #1a1a1a;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.service-card:hover {
  transform: translateY(-5px);
  border-color: #ff0000;
  box-shadow: 0 10px 40px rgba(255, 0, 0, 0.4);
  background: rgba(0, 0, 0, 0.95);
}

.card-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  text-align: center;
}

.service-card h3 {
  font-family: 'Orbitron', monospace;
  color: #ff0000;
  margin-bottom: 1rem;
  font-size: 1.3rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.service-card p {
  color: #cccccc;
  line-height: 1.6;
  font-weight: 600;
}

.hack-line {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #ff0000, transparent);
  transform: translateX(-100%);
  transition: transform 0.3s ease;
}

.service-card:hover .hack-line {
  transform: translateX(0);
}
</style>