<template>
  <div ref="container" class="graph-container"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import Graph from "graphology";
import Sigma from "sigma";
import { generateFakeGraphData } from "./fakeGraphData";

const container = ref(null);

let graph;
let sigma;

onMounted(() => {
  graph = new Graph();

  const { nodes, edges } = generateFakeGraphData(100);

  nodes.forEach(({ key, attributes }) => {
    graph.addNode(key, attributes);
  });

  edges.forEach(({ key, source, target, attributes }) => {
    if (!graph.hasEdge(key)) {
      graph.addEdge(source, target, attributes);
    }
  });

  sigma = new Sigma(graph, container.value);
});

onBeforeUnmount(() => {
  sigma?.kill();
});
</script>

<style>
.graph-container {
  width: 100%;
  height: 100vh;
}
</style>
