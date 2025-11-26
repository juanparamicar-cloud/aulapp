<script>
import axios from 'axios'

export default {
  name: 'menu1',

  data() {
    return {
      clases: [],
      error: null,
    }
  },

  async created() {
    try {
      // Obtener token del localStorage (o donde lo guardaste)
      const token = localStorage.getItem('token')

      const res = await axios.get(
        'http://localhost:3000/api/class1/clases',
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      )

      this.clases = res.data
      console.log("Clases obtenidas:", this.clases)

    } catch (err) {
      this.error = 'Error obteniendo clases'
      console.error('Error obteniendo clases:', err)
    }
  },
}
</script>

<template>
  <div class="container">
    <h1 class="title">Clases Programadas</h1>

    <div v-if="error" class="error">{{ error }}</div>

    <table class="table" v-if="clases.length > 0">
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
          <td>{{ clase.profesor?.nombre || 'Sin nombre' }}</td>
          <td>{{ clase.profesor?.correoElectronico || 'Sin correo' }}</td>
        </tr>
      </tbody>
    </table>

    <p v-else class="no-data">No hay clases programadas.</p>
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

.error {
  background: #dc2626;
  color: white;
  padding: 10px;
  text-align: center;
  border-radius: 8px;
  margin-bottom: 15px;
}

.no-data {
  text-align: center;
  color: gray;
  margin-top: 20px;
  font-size: 18px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.table th {
  background: #1e40af;
  color: white;
  padding: 12px;
  text-align: left;
}

.table td {
  padding: 12px;
  border-bottom: 1px solid #ddd;
}

.table tr:hover {
  background: #f1f5f9;
}
</style>
