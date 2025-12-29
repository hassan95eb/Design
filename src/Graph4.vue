<template>
  <div class="graph-container">
    <div class="search-box">
      <input
        ref="searchInput"
        type="text"
        list="suggestions"
        placeholder="جستجوی گره‌ها..."
        @input="handleSearchInput"
        @blur="clearSearch"
      />
      <datalist id="suggestions" ref="searchSuggestions"></datalist>
    </div>
    <div ref="container" class="sigma-container"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, onBeforeUnmount } from "vue";
import Sigma from "sigma";
import Graph from "graphology";

const container = ref(null);
const searchInput = ref(null);
const searchSuggestions = ref(null);
let renderer = null;

const state = reactive({
  hoveredNode: undefined,
  searchQuery: "",
  selectedNode: undefined,
  suggestions: undefined,
  hoveredNeighbors: undefined,
});

const handleSearchInput = () => {
  setSearchQuery(searchInput.value.value || "");
};

const clearSearch = () => {
  setSearchQuery("");
};

function setSearchQuery(query) {
  state.searchQuery = query;

  if (searchInput.value.value !== query) {
    searchInput.value.value = query;
  }

  if (query) {
    const lcQuery = query.toLowerCase();
    const graph = renderer.getGraph();
    const suggestions = graph
      .nodes()
      .map((n) => ({ id: n, label: graph.getNodeAttribute(n, "label") }))
      .filter(({ label }) => label.toLowerCase().includes(lcQuery));

    // If we have a single perfect match
    if (suggestions.length === 1 && suggestions[0].label === query) {
      state.selectedNode = suggestions[0].id;
      state.suggestions = undefined;

      // Move camera to selected node
      const nodePosition = renderer.getNodeDisplayData(state.selectedNode);
      renderer.getCamera().animate(nodePosition, {
        duration: 500,
      });
    } else {
      state.selectedNode = undefined;
      state.suggestions = new Set(suggestions.map(({ id }) => id));
    }
  } else {
    state.selectedNode = undefined;
    state.suggestions = undefined;
  }

  renderer.refresh({ skipIndexation: true });
}

function setHoveredNode(node) {
  const graph = renderer.getGraph();

  if (node) {
    state.hoveredNode = node;
    state.hoveredNeighbors = new Set(graph.neighbors(node));
  } else {
    state.hoveredNode = undefined;
    state.hoveredNeighbors = undefined;
  }

  renderer.refresh({ skipIndexation: true });
}

onMounted(async () => {
  const graphData = await fetch("/data.json").then((res) => res.json());

  const graph = new Graph();

  // Add all nodes
  graphData.forEach((item) => {
    graph.addNode(item.id, {
      label: item.label,
      size: item.type === "main" ? 15 : item.type === "child" ? 10 : 7,
      color:
        item.type === "main"
          ? "#e74c3c"
          : item.type === "child"
          ? "#3498db"
          : "#2ecc71",
      x: Math.random() * 1000,
      y: Math.random() * 1000,
    });
  });

  // Add edges
  graphData.forEach((item) => {
    if (item.parentId) {
      try {
        graph.addEdge(item.parentId, item.id, {
          size: 2,
          color: "#95a5a6",
        });
      } catch (error) {
        console.warn(`Could not add edge from ${item.parentId} to ${item.id}`);
      }
    }
  });

  // Initialize Sigma
  renderer = new Sigma(graph, container.value, {
    renderLabels: true,
    labelSize: 12,
    labelColor: { color: "#000" },
  });

  // Feed the datalist autocomplete values
  searchSuggestions.value.innerHTML = graph
    .nodes()
    .map(
      (node) =>
        `<option value="${graph.getNodeAttribute(node, "label")}"></option>`
    )
    .join("\n");

  // Bind graph interactions
  renderer.on("enterNode", ({ node }) => {
    setHoveredNode(node);
  });

  renderer.on("leaveNode", () => {
    setHoveredNode(undefined);
  });

  // Node reducer: handle highlighting and filtering
  renderer.setSetting("nodeReducer", (node, data) => {
    const res = { ...data };

    // Grey out non-neighbors when hovering
    if (
      state.hoveredNeighbors &&
      !state.hoveredNeighbors.has(node) &&
      state.hoveredNode !== node
    ) {
      res.label = "";
      res.color = "#f6f6f6";
    }

    // Highlight selected node
    if (state.selectedNode === node) {
      res.highlighted = true;
    } else if (state.suggestions) {
      // Show suggestions or grey out
      if (state.suggestions.has(node)) {
        res.forceLabel = true;
      } else {
        res.label = "";
        res.color = "#f6f6f6";
      }
    }

    return res;
  });

  // Edge reducer: hide edges based on state
  renderer.setSetting("edgeReducer", (edge, data) => {
    const res = { ...data };

    // Hide edges not connected to hovered node
    if (
      state.hoveredNode &&
      !graph
        .extremities(edge)
        .every(
          (n) =>
            n === state.hoveredNode || graph.areNeighbors(n, state.hoveredNode)
        )
    ) {
      res.hidden = true;
    }

    // Hide edges not connecting suggestions
    if (
      state.suggestions &&
      (!state.suggestions.has(graph.source(edge)) ||
        !state.suggestions.has(graph.target(edge)))
    ) {
      res.hidden = true;
    }

    return res;
  });
});

onBeforeUnmount(() => {
  if (renderer) {
    renderer.kill();
  }
});
</script>

<style scoped>
.graph-container {
  width: 100%;
  height: 90vh;
  position: relative;
}

.search-box {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 100;
}

.search-box input {
  width: 300px;
  padding: 10px 15px;
  border: 2px solid #3498db;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.search-box input:focus {
  outline: none;
  border-color: #2980b9;
  box-shadow: 0 2px 12px rgba(52, 152, 219, 0.3);
}

.sigma-container {
  width: 100%;
  height: 100%;
}
</style>
