<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <router-link to="/" class="logo">
          <span class="orc-icon">⚔️</span> OrcLabs
        </router-link>
        <nav class="nav">
          <ul>
            <li><router-link to="/">HQ</router-link></li>
            <li><router-link to="/demo">Arsenal</router-link></li>
            <li><router-link to="/contact">Recrutar</router-link></li>
          </ul>
        </nav>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header'
}
</script>

<style scoped>
.header {
  background: linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #000000 100%);
  color: white;
  padding: 1rem 0;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.8);
  border-bottom: 2px solid #ff0000;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-family: 'Orbitron', monospace;
  font-size: 2rem;
  font-weight: 900;
  text-decoration: none;
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 2px;
  transition: all 0.3s ease;
}

.logo:hover {
  color: #ff0000;
  text-shadow: 0 0 10px rgba(255, 0, 0, 0.8);
}

.orc-icon {
  color: #ff0000;
  margin-right: 0.5rem;
}

.nav ul {
  display: flex;
  list-style: none;
  gap: 2rem;
  margin: 0;
  padding: 0;
}

.nav a {
  color: #cccccc;
  text-decoration: none;
  padding: 0.8rem 1.5rem;
  border: 2px solid transparent;
  border-radius: 4px;
  transition: all 0.3s ease;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 1.1rem;
}

.nav a:hover {
  background: rgba(255, 0, 0, 0.2);
  border-color: #ff0000;
  color: #ff0000;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(255, 0, 0, 0.4);
}

.nav a.router-link-active {
  background: #ff0000;
  color: #ffffff;
  border-color: #ff0000;
  font-weight: 900;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 1rem;
  }

  .logo {
    font-size: 1.6rem;
  }

  .nav ul {
    gap: 1rem;
  }

  .nav a {
    padding: 0.6rem 1rem;
    font-size: 0.9rem;
  }
}
</style>