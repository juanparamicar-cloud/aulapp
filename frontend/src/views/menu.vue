<template>
  <div class="menu-page">

    <div class="cards-container">

      <!-- TARJETA 1 -->
      <div class="option-card">
        
        <!-- Ícono circular -->
        <div class="icon-circle">
          <i class="fas fa-user-graduate"></i>
          <span class="icon">👤</span>
        </div>

        <h3 class="option-title">Registro de Estudiantes</h3>

        <p class="option-description">
          Registra nuevos usuarios para la escuela de conducción.
        </p>

        <button class="menu-btn" @click="goProgramarEstudiante">
          Registrar Usuario
        </button>
      </div>

      <!-- TARJETA 2 -->
      <div class="option-card">

        <div class="icon-circle">
          <i class="fas fa-calendar-check"></i>
          <span class="icon">📘</span>
        </div>

        <h3 class="option-title">Registro de Clase</h3>

        <p class="option-description">
          Programa clases para estudiantes ya registrados.
        </p>

        <button class="menu-btn" @click="goProgramarClase">
          Programar Clase
        </button>

      </div>

    </div>

  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

function goProgramarClase () {
  router.push("../registrarClase");
}

function goProgramarEstudiante () {
  router.push("../registrarEstudiante");
}
</script>

<style scoped>
/* FONDO */
.menu-page {
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #474966c2 0%, #2575fc 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

/* CONTENEDOR DE TARJETAS */
.cards-container {
  display: flex;
  justify-content: center;
  gap: 40px;
}

/* TARJETA */
.option-card {
  width: 330px;
  background: #fff;
  padding: 30px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}

/* ICONO REDONDO */
.icon-circle {
  width: 70px;
  height: 70px;
  margin: 0 auto 15px auto;
  background: #e8f0ff;
  color: #2d80f7;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 28px;
}

/* TÍTULO */
.option-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 8px;
}

/* DESCRIPCIÓN */
.option-description {
  font-size: 14px;
  color: #555;
  margin-bottom: 20px;
}

/* BOTÓN */
.menu-btn {
  width: 100%;
  padding: 12px;
  background: #2d80f7;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: background .2s;
}

.menu-btn:hover {
  background: #1c6de0;
}
</style>
