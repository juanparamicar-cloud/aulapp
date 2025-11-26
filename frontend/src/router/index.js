import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/login.vue";
import Menu from "../views/menu.vue";
import RegistrarClase from "../views/registrarClase.vue";
import RegistrarEstudiante from "../views/registrarEstudiante.vue";


const routes = [
  {
    path: "/",
    name: "login",
    component: Login
  },
  {
    path:"/menu",
    name:"menu",
    component:Menu
  },
  {
    path:"/registrarClase",
    name:"registrarClase",
    component: RegistrarClase

  },
  {
    path:"/registrarEstudiante",
    name:"registrarEstudiante",
    component : RegistrarEstudiante
  }

];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from) => {


});

export default router;
