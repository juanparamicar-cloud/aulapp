
<script>
    import axios from "axios";

export default {
  data() {
    return {
      correo: "",
      password: "",
      error: null,
    };
  },

  methods: {
    async login() {
      this.error = null;

       try {
        const res = await axios.post("http://localhost:3000/api/auth/login", {
          correo: this.correo,
          password: this.password,
        });

        // Guardar token
        localStorage.setItem("token", res.data.token);

        // Redirigir
        this.$router.push("/menu");

      } catch (error) {
        this.error = "Credenciales incorrectas";
      }
    },
  },
};

</script>

<template >
    <div class="login-container">
        <div class="login-card">
            <h2>INICIAR SESION</h2>

            <form @submit.prevent="login">
                <label>Correo</label>
                <input type="email" v-model="correo" placeholder="admin@correo.com" required />

                <label>Contraseña</label>
                <input type="password" v-model="password" placeholder="********" required />

                <button type="submit">INGRESAR</button>
            </form>
        </div>

    </div>

</template>
<style>
    .login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #40475e;
}

.login-card {
  background: white;
  padding: 40px;
  width: 350px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  margin-bottom: 20px;
  color: #4338ca;
}

label {
  display: block;
  margin-top: 10px;
  font-weight: bold;
}

input {
  width: 100%;
  padding: 10px;
  margin-top: 5px;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
}

button {
  width: 100%;
  padding: 12px;
  margin-top: 20px;
  background: #554ee9;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background: #7b71e7;
}

.error {
  color: red;
  text-align: center;
  margin-top: 15px;
}
</style>
