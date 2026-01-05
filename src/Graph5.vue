<template>
  <div class="graph-container">
    <div ref="container" class="sigma-container"></div>
  </div>
</template>
<script setup>
import Graph from "graphology";
import { Sigma } from "sigma";
import { onMounted, ref } from "vue";

const graph = new Graph();
const container = ref(null);
const graphFunc = () => {
  graph.addNode("1", { label: "Node 1", x: 0, y: 0, size: 10, color: "blue" });
  graph.addNode("2", { label: "Node 2", x: 1, y: 1, size: 20, color: "red" });
  graph.addNode("3", { label: "Node 3", x: 4, y: 2, size: 20, color: "green" });
  graph.addEdge("1", "2", { size: 5, color: "purple" });
  graph.addEdge("1", "3", { size: 5, color: "purple" });
  graph.addEdge("2", "3", { size: 5, color: "purple" });
};
onMounted(() => {
  graphFunc();
  const sigmaInstance = new Sigma(graph, container.value);
});
</script>

<style scoped>
.graph-container {
  width: 100%;
  height: 100vh;
  background-color: antiquewhite;
}
.sigma-container {
  width: 100%;
  height: 100%;
}
</style>
