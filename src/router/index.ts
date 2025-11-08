import Design1 from "@/Design1.vue";
import Design3 from "@/Design3.vue";
import Design4 from "@/Design4.vue";
import Design5 from "@/design5.vue";
import Design6 from "@/Design6.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: Design1 },
    { path: "/2", component: Design3 },
    { path: "/3", component: Design4 },
    { path: "/4", component: Design5 },
    { path: "/5", component: Design6 },
  ],
});

export default router;
