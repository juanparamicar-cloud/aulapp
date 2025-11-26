<script setup>
import  { reactive } from "vue";
import axios  from "axios";

const formData = reactive({
  nombre : "",
  apellido : "",
  documento:"",
  correo:"",
});

// https://5ab62ujj99.execute-api.us-east-1.amazonaws.com/prod/students       endpoint de aws
const submitForm = async () => {
  try {
    const token = localStorage.getItem("token");
    const response =  axios.post("http://localhost:3000/api/estudiante/addEstudiante", formData, {
       headers: {
          'Authorization': `Bearer ${token}`
        }
    });
    console.log(response.data);
  } catch (error) {
    console.log (error);
  }
}

</script>

<template>
  <div class="page">

    <div class="form-card">

      <!-- Ícono arriba -->
      <div class="icon-circle">
        <span class="icon">👤</span>
      </div>

      <h2 class="form-title">Registrar Estudiante</h2>
      <p class="form-subtitle">Completa los datos para registrar un nuevo estudiante.</p>

      <!-- FORMULARIO -->
      <form @submit.prevent="submitForm">

        <label>Nombre</label>
        <input type="text" v-model="formData.nombre" placeholder="Ingresa el nombre" />

        <label>Apellido</label>
        <input type="text" v-model="formData.apellido" placeholder="Ingresa el apellido" />

        <label>Documento</label>
        <input type="text" v-model="formData.documento" placeholder="Número de documento" />

        <label>Correo</label>
        <input type="email" v-model="formData.correo" placeholder="correo@ejemplo.com" />

        <button type="submit" class="btn-submit">Registrar Estudiante</button>


      </form>

    </div>

  </div>
</template>



<style scoped>
/* FONDO */
.page {
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #9699a3 0%, #222222 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

/* TARJETA */
.form-card {
  width: 450px;
  background: #fff;
  padding: 35px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}

/* ICONO */
.icon-circle {
  width: 70px;
  height: 70px;
  background: #e8f0ff;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto 15px auto;
}

.icon {
  font-size: 32px;
}

/* TITULOS */
.form-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 5px;
}

.form-subtitle {
  font-size: 14px;
  color: #777;
  margin-bottom: 25px;
}

/* FORMULARIO */
.form {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.form label {
  margin-bottom: 5px;
  font-weight: 600;
  color: #333;
}

.form input {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  margin-bottom: 18px;
  font-size: 15px;
  background: #f7f9ff;
}

.form input:focus {
  outline: none;
  border: 1px solid #2d80f7;
  background: #eef4ff;
}

/* BOTÓN */
.submit-btn {
  width: 100%;
  padding: 12px;
  background: #2d80f7;
  color: white;
  font-weight: 600;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.2s;
  margin-top: 10px;
}

.submit-btn:hover {
  background: #1c6de0;
}


</style>
