<template>
  <div class="graph-wrapper">
    <!-- UI Controls -->
    <div class="controls">
      <button @click="zoomIn" class="control-btn" title="Zoom In">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="M21 21l-4.35-4.35"></path>
          <line x1="11" y1="8" x2="11" y2="14"></line>
          <line x1="8" y1="11" x2="14" y2="11"></line>
        </svg>
      </button>
      <button @click="zoomOut" class="control-btn" title="Zoom Out">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="M21 21l-4.35-4.35"></path>
          <line x1="8" y1="11" x2="14" y2="11"></line>
        </svg>
      </button>
      <button @click="resetView" class="control-btn" title="Reset View">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
          <path d="M21 3v5h-5"></path>
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
          <path d="M3 21v-5h5"></path>
        </svg>
      </button>
      <button
        @click="toggleFullscreen"
        class="control-btn"
        title="Toggle Fullscreen"
      >
        <svg
          v-if="!isFullscreen"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
          ></path>
        </svg>
        <svg
          v-else
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"
          ></path>
        </svg>
      </button>
    </div>

    <div ref="container" class="graph-container"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import Graph from "graphology";
import Sigma from "sigma";
import { generateFakeGraphData } from "./components/fakeGraphData";

const container = ref(null);
const isFullscreen = ref(false);

let graph;
let sigma;
let fullGraphData;
let expandedNodes = new Set();
let hoveredNode = null;
let hoveredNeighbors = new Set();

// State management for hover effects
const state = {
  hoveredNode: null,
  hoveredNeighbors: new Set(),
};

onMounted(() => {
  graph = new Graph();

  // Generate full graph data but don't add all nodes yet
  fullGraphData = generateFakeGraphData(100);

  // Select 4 main parent nodes to show initially
  const mainParents = fullGraphData.nodes.slice(0, 4);

  // Add only the main parent nodes initially
  mainParents.forEach(({ key, attributes }) => {
    graph.addNode(key, {
      ...attributes,
      isParent: true,
      size: attributes.size * 3.5, // Make parent nodes larger
    });
    expandedNodes.add(key);
  });

  // Initialize Sigma
  sigma = new Sigma(graph, container.value, {
    renderEdgeLabels: false,
  });

  // Set up node reducer for hover effects
  sigma.setSetting("nodeReducer", (node, data) => {
    const res = { ...data };

    if (
      state.hoveredNeighbors.size > 0 &&
      !state.hoveredNeighbors.has(node) &&
      state.hoveredNode !== node
    ) {
      res.label = "";
      res.color = "#E2E2E2";
      res.opacity = 0.3;
    }

    if (state.hoveredNode === node) {
      res.highlighted = true;
      res.color = "#FF6B6B";
    }

    if (state.hoveredNeighbors.has(node)) {
      res.highlighted = true;
    }

    return res;
  });

  // Set up edge reducer for hover effects
  sigma.setSetting("edgeReducer", (edge, data) => {
    const res = { ...data };

    if (state.hoveredNode && !graph.hasExtremity(edge, state.hoveredNode)) {
      res.hidden = true;
    }

    if (state.hoveredNode && graph.hasExtremity(edge, state.hoveredNode)) {
      res.color = "#FF6B6B";
      res.size = 9;
    }

    return res;
  });

  // Click to expand/collapse nodes
  sigma.on("clickNode", ({ node }) => {
    if (expandedNodes.has(node)) {
      collapseNode(node);
    } else {
      expandNode(node);
    }
  });

  // Hover effects
  sigma.on("enterNode", ({ node }) => {
    state.hoveredNode = node;
    state.hoveredNeighbors = new Set(graph.neighbors(node));
    sigma.refresh({ skipIndexation: true });
  });

  sigma.on("leaveNode", () => {
    state.hoveredNode = null;
    state.hoveredNeighbors = new Set();
    sigma.refresh({ skipIndexation: true });
  });

  // Initial camera position
  sigma.getCamera().setState({ ratio: 1.5 });
});

function expandNode(nodeKey) {
  // Find all edges connected to this node in the full dataset
  const connectedEdges = fullGraphData.edges.filter(
    (edge) => edge.source === nodeKey || edge.target === nodeKey
  );

  let addedNodes = 0;

  connectedEdges.forEach(({ source, target, attributes }) => {
    // Add the child node if it doesn't exist
    const childNode = source === nodeKey ? target : source;

    if (!graph.hasNode(childNode)) {
      const nodeData = fullGraphData.nodes.find((n) => n.key === childNode);
      if (nodeData) {
        graph.addNode(childNode, {
          ...nodeData.attributes,
          parentNode: nodeKey, // Track parent for collapse
        });
        addedNodes++;
      }
    }

    // Add the edge if it doesn't exist
    if (!graph.hasEdge(source, target)) {
      graph.addEdge(source, target, attributes);
    }
  });

  expandedNodes.add(nodeKey);

  // Refresh the view if nodes were added
  if (addedNodes > 0) {
    sigma.refresh();
  }
}

function collapseNode(nodeKey) {
  const nodesToRemove = [];

  // Find all child nodes that were added by this parent
  graph.forEachNode((node, attributes) => {
    if (attributes.parentNode === nodeKey) {
      nodesToRemove.push(node);
    }
  });

  // Recursively collapse children's children
  nodesToRemove.forEach((childNode) => {
    if (expandedNodes.has(childNode)) {
      collapseNode(childNode);
    }
  });

  // Remove all child nodes
  nodesToRemove.forEach((node) => {
    graph.dropNode(node);
  });

  // Mark this node as collapsed
  expandedNodes.delete(nodeKey);

  // Refresh the view
  sigma.refresh();
}

function zoomIn() {
  const camera = sigma.getCamera();
  camera.animatedZoom({ duration: 300 });
}

function zoomOut() {
  const camera = sigma.getCamera();
  camera.animatedUnzoom({ duration: 300 });
}

function resetView() {
  const camera = sigma.getCamera();
  camera.animate({ x: 0.5, y: 0.5, ratio: 1.5 }, { duration: 500 });
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    container.value.parentElement.requestFullscreen();
    isFullscreen.value = true;
  } else {
    document.exitFullscreen();
    isFullscreen.value = false;
  }
}

onBeforeUnmount(() => {
  sigma?.kill();
});
</script>

<style scoped>
.graph-wrapper {
  width: 100%;
  height: 100vh;
  position: relative;
  background: #f5f5f5;
}

.controls {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.control-btn {
  width: 44px;
  height: 44px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.control-btn:hover {
  background: #f8f8f8;
  border-color: #999;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.control-btn:active {
  transform: translateY(0);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.control-btn svg {
  color: #333;
}

.graph-container {
  width: 100%;
  height: 100%;
}
</style>
