<template>
  <form @submit.prevent="submitForm" class="contact-form">
    <div class="form-group">
      <label for="name">🪓 Nombre de Guerra *</label>
      <input
          type="text"
          id="name"
          v-model="form.name"
          required
          placeholder="Tu nombre completo"
          class="brutal-input"
      >
    </div>

    <div class="form-group">
      <label for="email">📧 Canal de Comunicación *</label>
      <input
          type="email"
          id="email"
          v-model="form.email"
          required
          placeholder="tu@email.com"
          class="brutal-input"
      >
    </div>

    <div class="form-group">
      <label for="subject">🎯 Objetivo de la Misión</label>
      <select
          id="subject"
          v-model="form.subject"
          class="brutal-select"
      >
        <option value="">Selecciona el tipo de ataque</option>
        <option value="desarrollo">🔧 Desarrollo Brutal</option>
        <option value="consultoria">🧠 Consultoría Estratégica</option>
        <option value="hacking">⚡ Servicios de Hackeo Ético</option>
        <option value="rescate">🚑 Rescate de Proyecto Fallido</option>
        <option value="otro">💀 Otro (Especificar)</option>
      </select>
    </div>

    <div class="form-group">
      <label for="message">💬 Briefing de Batalla *</label>
      <textarea
          id="message"
          v-model="form.message"
          required
          placeholder="Explica directamente qué necesitas. Sin rodeos, sin adornos. Solo hechos."
          class="brutal-textarea"
      ></textarea>
    </div>

    <div class="form-group">
      <label for="budget">💰 Presupuesto de Guerra</label>
      <select
          id="budget"
          v-model="form.budget"
          class="brutal-select"
      >
        <option value="">Rango de presupuesto</option>
        <option value="startup">$1K - $5K (Startup Mode)</option>
        <option value="guerrilla">$5K - $15K (Guerrilla Warfare)</option>
        <option value="assault">$15K - $50K (Full Assault)</option>
        <option value="domination">$50K+ (Total Domination)</option>
      </select>
    </div>

    <button type="submit" class="submit-button">
      ⚔️ ENVIAR SOLICITUD DE ATAQUE
    </button>

    <p class="disclaimer">
      * Al enviar este formulario, aceptas que un orco te contacte para planear la destrucción de tus problemas.
    </p>
  </form>
</template>

<script>
export default {
  name: 'ContactForm',
  emits: ['form-submitted'],
  data() {
    return {
      form: {
        name: '',
        email: '',
        subject: '',
        message: '',
        budget: ''
      }
    }
  },
  methods: {
    submitForm() {
      this.$emit('form-submitted', { ...this.form })
      this.resetForm()
    },
    resetForm() {
      this.form = {
        name: '',
        email: '',
        subject: '',
        message: '',
        budget: ''
      }
    }
  }
}
</script>

<style scoped>
.contact-form {
  width: 100%;
}

.form-group {
  margin-bottom: 2rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.8rem;
  font-family: 'Orbitron', monospace;
  font-weight: 700;
  color: #ff0000;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 0.9rem;
}

.brutal-input,
.brutal-select,
.brutal-textarea {
  width: 100%;
  padding: 1rem;
  border: 2px solid #333;
  border-radius: 4px;
  font-size: 1rem;
  transition: all 0.3s ease;
  font-family: 'Rajdhani', sans-serif;
  font-weight: 600;
  background: rgba(26, 26, 26, 0.8);
  color: #ffffff;
}

.brutal-input:focus,
.brutal-select:focus,
.brutal-textarea:focus {
  outline: none;
  border-color: #ff0000;
  box-shadow: 0 0 10px rgba(255, 0, 0, 0.3);
  background: rgba(0, 0, 0, 0.9);
}

.brutal-input::placeholder,
.brutal-textarea::placeholder {
  color: #999;
  font-style: italic;
}

.brutal-select option {
  background: #1a1a1a;
  color: #ffffff;
}

.brutal-textarea {
  resize: vertical;
  min-height: 120px;
  line-height: 1.6;
}

.submit-button {
  background: linear-gradient(45deg, #ff0000, #cc0000);
  color: #ffffff;
  border: none;
  padding: 1.5rem 3rem;
  border-radius: 4px;
  font-size: 1.1rem;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-family: 'Orbitron', monospace;
  border: 2px solid #ff0000;
}

.submit-button:hover {
  background: linear-gradient(45deg, #ffffff, #f0f0f0);
  color: #ff0000;
  transform: translateY(-3px);
  box-shadow: 0 6px 25px rgba(255, 0, 0, 0.5);
}

.disclaimer {
  margin-top: 1rem;
  font-size: 0.8rem;
  color: #999;
  text-align: center;
  font-style: italic;
  line-height: 1.4;
}
</style>