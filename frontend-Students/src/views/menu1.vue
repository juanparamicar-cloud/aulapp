<script>
import axios from 'axios'

export default {
  name: 'menu1',

  data() {
    return {
      clases: [],
    }
  },

  async created() {
    try {
      const token = localStorage.getItem('token')

      if (!token) {
        console.error('NO HAY TOKEN')
        return
      }

      console.log('TOKEN ENVIADO:', token)

      const res = await axios.get('http://localhost:3000/api/class1/clases', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      console.log('DATA RECIBIDA:', res.data)
      this.clases = res.data
    } catch (err) {
      console.error('Error obteniendo clases:', err)
    }
  },
}
</script>

<template>
  <div class="container">
    <h1 class="title">Clases Programadas</h1>

    <table class="table">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Hora</th>
          <th>Tipo de Clase</th>
          <th>Vehículo</th>
          <th>Duración</th>
          <th>Profesor</th>
          <th>Correo del Profesor</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="clase in clases" :key="clase._id">
          <td>{{ clase.fecha }}</td>
          <td>{{ clase.hora }}</td>
          <td>{{ clase.tipoClase }}</td>
          <td>{{ clase.vehiculo }}</td>
          <td>{{ clase.duracion }}</td>
          <td>{{ clase.profesor?.nombre }}</td>
          <td>{{ clase.profesor?.correoElectronico }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container {
  width: 90%;
  margin: 20px auto;
}

.title {
  font-size: 30px;
  margin-bottom: 20px;
  text-align: center;
  font-weight: bold;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 12px;
  text-align: left;
  color: #000 !important; /* <--- Forzamos el color negro */
  opacity: 1 !important; /* <--- Quitamos la transparencia */
}

tbody tr {
  background-color: #ffffff !important; /* Fondo blanco */
}

thead tr {
  background-color: #1e3a8a !important; /* Azul */
  color: white !important;
}
</style>
