<template>
  <div class="graph-container">
    <div ref="container" class="sigma-container"></div>
  </div>
</template>
<script setup>
import Graph from "graphology";
import { Sigma } from "sigma";
import { onMounted, ref } from "vue";
import { NodeImageProgram, NodePictogramProgram } from "@sigma/node-image";
import HomePng from "./home-button.png";

const graph = new Graph();
const container = ref(null);

const graphFunc = (data) => {
  graph.clear();

  if (data.nodes) {
    data.nodes.forEach((node) => {
      graph.addNode(node.id, { ...node.attributes, image: HomePng });
    });
  }

  // Add edges from data
  if (data.edges) {
    data.edges.forEach((edge) => {
      graph.addEdge(edge.source, edge.target, edge.attributes);
    });
  }
};

const sigmaFunction = () => {
  // Clear any existing sigma instance if needed
  if (container.value.firstChild) {
    container.value.innerHTML = "";
  }

  const sigmaInstance = new Sigma(graph, container.value, {
    nodeProgramClasses: {
      image: NodeImageProgram,
      pictogram: NodePictogramProgram,
    },
    defaultNodeType: "circle",
  });
};

onMounted(() => {
  fetch("/test.json")
    .then((response) => response.json())
    .then((data) => {
      graphFunc(data);
      sigmaFunction();
    })
    .catch((error) =>
      console.error("Error loading default graph data:", error)
    );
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
