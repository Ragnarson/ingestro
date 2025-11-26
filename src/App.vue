<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="app">
    <div class="container">
      <div class="hero">
        <h1>Ingestro Data Importer Demo</h1>
      </div>

      <nav class="navigation">
        <RouterLink to="/scope-3-6" class="nav-link">Scope 3.6</RouterLink>
        <RouterLink to="/scope-3-4-3-9" class="nav-link">Scope 3.4/3.9</RouterLink>
      </nav>

      <div class="content">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.app {
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  color: #2c3e50;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.hero {
  text-align: center;
  margin-bottom: 2rem;
  padding: 3rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 1rem;
  color: white;
}

.hero h1 {
  font-size: 3rem;
  margin: 0;
  font-weight: 700;
}

.navigation {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.nav-link {
  padding: 0.75rem 2rem;
  background: #f8f9fa;
  color: #667eea;
  text-decoration: none;
  border-radius: 0.5rem;
  font-weight: 600;
  transition:
    all 0.2s,
    transform 0.2s;
  border: 2px solid transparent;
}

.nav-link:hover {
  background: #667eea;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.nav-link.router-link-active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: #667eea;
}

.content {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }

  .navigation {
    flex-direction: column;
  }

  .nav-link {
    text-align: center;
  }
}
</style>
