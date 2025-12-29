<template>
  <div ref="container" style="width: 100%; height: 90vh"></div>
</template>
<script setup>
import { ref, onMounted, markRaw } from "vue";
import { Sigma } from "sigma";
import Graph from "graphology";

const conatiner = ref(null);
const sigmaInstance = ref(null);

onMounted(async () => {
  const graphData = await fetch("/data.json").then((res) => res.json());

  const graph = markRaw(new Graph(graphData));

  sigmaInstance.value = new Sigma(graph, conatiner.value, {
    renderLabels: true,
  });
});
</script>
