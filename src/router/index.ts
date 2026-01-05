import DarkWeb from "@/DarkWeb.vue";
import Design1 from "@/Design1.vue";
import Design10 from "@/Design10.vue";
import Design3 from "@/Design3.vue";
import Design4 from "@/Design4.vue";
import Design5 from "@/design5.vue";
import Design6 from "@/Design6.vue";
import Design7 from "@/Design7.vue";
import Design8 from "@/Design8.vue";
import Design9 from "@/Design9.vue";
import Graph from "@/Graph.vue";
import Graph2 from "@/Graph2.vue";
import Graph3 from "@/Graph3.vue";
import Graph4 from "@/Graph4.vue";
import Graph5 from "@/Graph5.vue";

import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: Design1 },
    { path: "/1", component: Design3 },
    { path: "/2", component: Design4 },
    { path: "/3", component: Design5 },
    { path: "/4", component: Design6 },
    { path: "/5", component: Design7 },
    { path: "/6", component: Design8 },
    { path: "/7", component: Design9 },
    { path: "/8", component: Design10 },
    { path: "/9", component: DarkWeb },
    { path: "/graph", component: Graph },
    { path: "/graph2", component: Graph2 },
    { path: "/graph3", component: Graph3 },
    { path: "/graph4", component: Graph4 },
    { path: "/graph5", component: Graph5 },
  ],
});

export default router;
