<script>
import axios from 'axios'

export default {
  data() {
    return {
      correo: '',
      documento: '',
      error: null,
      cargando: false,
    }
  },

  methods: {
    async login() {
      this.error = null
      this.cargando = true

      try {
        const res = await axios.post('http://localhost:3000/api/auth1/login1', {
          correo: this.correo,
          documento: this.documento,
        })

        localStorage.setItem('token', res.data.token)
        // Redirigir
        this.$router.push('/menu1') // ✅ FUNCIONA
      } catch (error) {
        this.error = 'Credenciales incorrectas'
      } finally {
        this.cargando = false
      }
    },
  },
}
</script>

<template>
  <div class="login-screen">
    <div class="login-card animate__animated animate__fadeInDown">
      <h2 class="title">🔐 Iniciar Sesión</h2>

      <form @submit.prevent="login">
        <label>Correo</label>
        <input type="email" v-model="correo" placeholder="admin@correo.conpmm" required />

        <label>Contraseña</label>
        <input type="password" v-model="documento" placeholder="********" required />

        <button type="submit" :disabled="cargando">
          {{ cargando ? 'Ingresando...' : 'INGRESAR' }}
        </button>

        <p v-if="error" class="error-msg">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<style>
/* Fondo moderno */
.login-screen {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;

  background: linear-gradient(135deg, #3a3f59, #1e2130);
  padding: 20px;
}

/* Tarjeta con glassmorphism */
.login-card {
  width: 380px;
  padding: 35px;
  border-radius: 18px;

  backdrop-filter: blur(14px);
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.25);

  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
  animation-duration: 0.7s;
}

/* Título */
.title {
  color: #ffffff;
  text-align: center;
  margin-bottom: 25px;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 1px;
}

/* Labels */
label {
  display: block;
  margin-top: 12px;
  font-weight: bold;
  color: #e2e8f0;
}

/* Inputs */
input {
  width: 100%;
  padding: 12px;
  margin-top: 6px;
  border-radius: 8px;
  border: none;

  background: rgba(255, 255, 255, 0.25);
  color: white;
  font-size: 16px;
  outline: none;
}

input::placeholder {
  color: #d1d5db;
}

/* Botón */
button {
  width: 100%;
  padding: 14px;
  margin-top: 25px;

  border: none;
  border-radius: 8px;

  background: #6366f1;
  color: white;
  font-size: 17px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #818cf8;
}

button:disabled {
  background: #4f46e5;
  cursor: not-allowed;
}

/* Error */
.error-msg {
  margin-top: 15px;
  text-align: center;
  color: #ff7070;
  font-weight: bold;
}
</style>
