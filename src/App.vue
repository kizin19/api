<script setup>
import { ref } from 'vue'
import { getUsers } from './services/userService'

const usuarios = ref([])
const cargando = ref(false)
const error = ref('')

const cargarUsuarios = async () => {
  error.value = ''
  cargando.value = true
  usuarios.value = []

  try {
    usuarios.value = await getUsers()
  } catch (e) {
    error.value = 'Error de red al obtener usuarios. Revisa la consola.'
    console.error('Error axios:', e)
  } finally {
    cargando.value = false
  }
}
</script>

<template>
  <div class="app">
    <div class="card">
      <h1>🧑‍💻 API público de usuarios</h1>

      <button class="btn" @click="cargarUsuarios" :disabled="cargando">
        {{ cargando ? 'Cargando...' : 'Cargar usuarios' }}
      </button>

      <p v-if="error" class="error">{{ error }}</p>

      <ul v-if="usuarios.length" class="lista">
        <li v-for="u in usuarios" :key="u.id" class="item">
          <strong>{{ u.name }}</strong> · {{ u.username }} · {{ u.email }}
          <br />
          <small>{{ u.company.name }} - {{ u.address.city }}</small>
        </li>
      </ul>

      <p v-else-if="!cargando" class="hint">Haz clic en "Cargar usuarios" para empezar.</p>
    </div>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background: linear-gradient(135deg, #e2e8f0, #ebf4ff);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.card {
  width: min(860px, 100%);
  background: white;
  border-radius: 16px;
  border: 1px solid #dbeafe;
  box-shadow: 0 12px 32px rgba(30, 41, 59, 0.16);
  padding: 1.4rem;
}

h1 {
  margin: 0;
  color: #1e293b;
}

.subtitle {
  margin: 0.3rem 0 1rem;
  color: #475569;
}

.btn {
  background: #2563eb;
  border: none;
  color: white;
  border-radius: 999px;
  padding: 0.65rem 1.2rem;
  cursor: pointer;
  font-weight: 600;
  transition: transform 0.15s ease;
}

.btn:hover:not(:disabled) {
  transform: translateY(-1px);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #dc2626;
  margin: 0.8rem 0;
  font-weight: 600;
}

.lista {
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.8rem;
}

.item {
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 0.75rem 0.85rem;
  background: #f8fafc;
}

.item strong {
  color: #1d4ed8;
}

.item small {
  color: #64748b;
}

.hint {
  color: #64748b;
  margin-top: 0.8rem;
}
</style>
