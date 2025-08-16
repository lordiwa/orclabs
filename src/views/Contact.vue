<template>
  <div class="page-content">
    <h1 class="page-title">🎯 Reclutamiento Activo</h1>
    <p class="page-subtitle brutal-border">¿Listo para <span class="orc-accent">romper límites</span>? Únete a la horda.</p>

    <div v-if="!submitted" class="contact-form-container">
      <div class="recruitment-notice">
        <h3>⚠️ Aviso de Reclutamiento</h3>
        <p>Solo aceptamos guerreros que hablen directo al grano. Sin rodeos, sin tonterías. <span class="orc-accent">Di lo que necesitas</span> y nosotros haremos que funcione.</p>
      </div>
      <ContactForm @form-submitted="handleSubmit" />
    </div>

    <div v-else class="success-message">
      <h2>💀 Mensaje Recibido</h2>
      <p>Tu solicitud ha sido procesada. Un orco te contactará pronto para <span class="orc-accent">planear el ataque</span>.</p>
      <button @click="resetForm" class="reset-button">Enviar Otro Mensaje</button>
    </div>

    <ContactInfo />
  </div>
</template>

<script>
import ContactForm from '../components/ContactForm.vue'
import ContactInfo from '../components/ContactInfo.vue'

export default {
  name: 'Contact',
  components: {
    ContactForm,
    ContactInfo
  },
  data() {
    return {
      submitted: false
    }
  },
  methods: {
    handleSubmit(formData) {
      console.log('Formulario enviado:', formData)
      this.submitted = true
    },
    resetForm() {
      this.submitted = false
    }
  }
}
</script>

<style scoped>
.contact-form-container {
  max-width: 600px;
  margin: 0 auto 3rem auto;
}

.recruitment-notice {
  background: rgba(255, 0, 0, 0.05);
  border: 2px solid #ff0000;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  text-align: center;
}

.recruitment-notice h3 {
  font-family: 'Orbitron', monospace;
  color: #ff0000;
  margin-bottom: 1rem;
  font-weight: 900;
  text-transform: uppercase;
}

.recruitment-notice p {
  color: #cccccc;
  line-height: 1.6;
}

.success-message {
  text-align: center;
  padding: 3rem;
  background: rgba(0, 255, 0, 0.1);
  border: 2px solid #00ff00;
  border-radius: 8px;
  margin-bottom: 3rem;
}

.success-message h2 {
  font-family: 'Orbitron', monospace;
  color: #00ff00;
  margin-bottom: 1rem;
  font-weight: 900;
  text-transform: uppercase;
}

.success-message p {
  color: #ffffff;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.reset-button {
  background: linear-gradient(45deg, #ff0000, #cc0000);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  font-size: 1rem;
}

.reset-button:hover {
  background: linear-gradient(45deg, #ffffff, #f0f0f0);
  color: #ff0000;
  transform: translateY(-2px);
}
</style>