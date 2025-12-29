<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import Graph from "graphology";
import Sigma from "sigma";
import type {
  Coordinates,
  EdgeDisplayData,
  NodeDisplayData,
} from "sigma/types";
import forceAtlas2 from "graphology-layout-forceatlas2";

// ============================================================================
// Types
// ============================================================================

interface NodeData {
  id: string;
  label: string;
  type: "main" | "child" | "grandchild";
  parentId?: string;
  hasChildren: boolean;
}

interface GraphNode {
  label: string;
  size: number;
  color: string;
  x: number;
  y: number;
  hasChildren: boolean;
  expanded: boolean;
  parentId?: string;
}

// ============================================================================
// State
// ============================================================================

const container = ref<HTMLDivElement | null>(null);
let sigmaInstance: Sigma | null = null;
let graph: Graph | null = null;
let allNodes: Map<string, NodeData> = new Map();
let isLayoutRunning = false;

const stats = ref({
  visible: 0,
  total: 0,
});

const hoveredNode = ref<string | null>(null);
const tooltipContent = ref("");
const tooltipPosition = ref({ x: 0, y: 0 });

// ============================================================================
// Data Loading
// ============================================================================

async function loadData(): Promise<void> {
  try {
    const response = await fetch("/demo-data.json");
    const nodes: NodeData[] = await response.json();

    nodes.forEach((node) => {
      allNodes.set(node.id, node);
    });

    stats.value.total = nodes.length;

    console.log(`✅ Loaded ${nodes.length} nodes from demo-data.json`);
  } catch (error) {
    console.error("❌ Error loading data:", error);
  }
}

// ============================================================================
// Graph Initialization
// ============================================================================

function initializeGraph(): void {
  if (!container.value) return;

  graph = new Graph();

  // Add only main nodes initially
  const mainNodes = Array.from(allNodes.values()).filter(
    (n) => n.type === "main"
  );

  mainNodes.forEach((node, index) => {
    const angle = (index / mainNodes.length) * 2 * Math.PI;
    const radius = 2;

    graph!.addNode(node.id, {
      label: node.label,
      size: 20,
      color: getColorByType(node.type),
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      hasChildren: node.hasChildren,
      expanded: false,
      parentId: node.parentId,
    });
  });

  stats.value.visible = graph.order;

  // Initialize Sigma
  sigmaInstance = new Sigma(graph, container.value, {
    renderEdgeLabels: false,
    // labelFont: "Vazirmatn, sans-serif",
    labelSize: 14,
    labelWeight: "normal",
    labelColor: { color: "#000" },
    labelGridCellSize: 60,
    nodeReducer: (node, data) => {
      const res: Partial<NodeDisplayData> = { ...data };

      if (hoveredNode.value === node) {
        res.highlighted = true;
        res.size = (data.size || 10) * 1.5;
      }

      // Add visual indicator for expandable nodes
      if (data.hasChildren && !data.expanded) {
        res.label = `▶ ${data.label}`;
      } else if (data.hasChildren && data.expanded) {
        res.label = `▼ ${data.label}`;
      }

      return res;
    },
    edgeReducer: (edge, data) => {
      const res: Partial<EdgeDisplayData> = { ...data };

      if (hoveredNode.value) {
        const [source, target] = graph!.extremities(edge);
        if (source === hoveredNode.value || target === hoveredNode.value) {
          res.size = 3;
        } else {
          res.color = "#e0e0e0";
          res.size = 1;
        }
      }

      return res;
    },
  });

  // Event listeners
  sigmaInstance.on("clickNode", ({ node }) => handleNodeClick(node));

  sigmaInstance.on("enterNode", ({ node }) => {
    hoveredNode.value = node;
    const nodeData = graph!.getNodeAttributes(node);
    tooltipContent.value = nodeData.label;

    const nodeDisplayPos = sigmaInstance!.graphToViewport(
      nodeData as Coordinates
    );
    tooltipPosition.value = {
      x: nodeDisplayPos.x,
      y: nodeDisplayPos.y - 30,
    };
  });

  sigmaInstance.on("leaveNode", () => {
    hoveredNode.value = null;
    tooltipContent.value = "";
  });

  console.log("✅ Graph initialized with main nodes");
}

// ============================================================================
// Node Interaction (Expand/Collapse)
// ============================================================================

function handleNodeClick(nodeId: string): void {
  const nodeAttrs = graph!.getNodeAttributes(nodeId);

  if (!nodeAttrs.hasChildren) return;

  if (nodeAttrs.expanded) {
    collapseNode(nodeId);
  } else {
    expandNode(nodeId);
  }
}

function expandNode(nodeId: string): void {
  const children = getChildren(nodeId);

  if (children.length === 0) return;

  // Get parent position for initial child placement
  const parentPos = graph!.getNodeAttributes(nodeId) as Coordinates;

  // Add children nodes
  children.forEach((child, index) => {
    if (graph!.hasNode(child.id)) return;

    // Position children in a circle around parent
    const angle = (index / children.length) * 2 * Math.PI;
    const radius = 0.5;

    graph!.addNode(child.id, {
      label: child.label,
      size: child.type === "grandchild" ? 8 : 12,
      color: getColorByType(child.type),
      x: parentPos.x + Math.cos(angle) * radius,
      y: parentPos.y + Math.sin(angle) * radius,
      hasChildren: child.hasChildren,
      expanded: false,
      parentId: child.parentId,
    });

    // Add edge from parent to child
    const edgeId = `${nodeId}-${child.id}`;
    if (!graph!.hasEdge(edgeId)) {
      graph!.addEdge(nodeId, child.id, {
        size: 2,
        color: "#999",
      });
    }
  });

  // Mark node as expanded
  graph!.setNodeAttribute(nodeId, "expanded", true);

  stats.value.visible = graph!.order;

  // Apply layout to new subgraph
  applyLocalLayout(nodeId);

  sigmaInstance?.refresh();

  console.log(
    `✅ Expanded node: ${nodeId} (added ${children.length} children)`
  );
}

function collapseNode(nodeId: string): void {
  const nodesToRemove = getDescendants(nodeId);

  nodesToRemove.forEach((descendantId) => {
    if (graph!.hasNode(descendantId)) {
      graph!.dropNode(descendantId);
    }
  });

  // Mark node as collapsed
  graph!.setNodeAttribute(nodeId, "expanded", false);

  stats.value.visible = graph!.order;

  sigmaInstance?.refresh();

  console.log(
    `✅ Collapsed node: ${nodeId} (removed ${nodesToRemove.length} descendants)`
  );
}

// ============================================================================
// Helper Functions
// ============================================================================

function getChildren(parentId: string): NodeData[] {
  return Array.from(allNodes.values()).filter(
    (node) => node.parentId === parentId
  );
}

function getDescendants(nodeId: string): string[] {
  const descendants: string[] = [];
  const queue = [nodeId];

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    const children = getChildren(currentId);

    children.forEach((child) => {
      descendants.push(child.id);
      queue.push(child.id);
    });
  }

  return descendants;
}

function getColorByType(type: string): string {
  switch (type) {
    case "main":
      return "#3b82f6"; // Blue
    case "child":
      return "#10b981"; // Green
    case "grandchild":
      return "#f59e0b"; // Orange
    default:
      return "#6b7280"; // Gray
  }
}

// ============================================================================
// Layout Management
// ============================================================================

function applyLocalLayout(rootNodeId: string): void {
  if (!graph || isLayoutRunning) return;

  isLayoutRunning = true;

  // Apply ForceAtlas2 with a limited number of iterations
  const settings = {
    iterations: 150,
    settings: {
      gravity: 1,
      scalingRatio: 10,
      strongGravityMode: false,
      barnesHutOptimize: true,
      barnesHutTheta: 0.5,
      slowDown: 1,
      linLogMode: false,
      outboundAttractionDistribution: false,
      adjustSizes: false,
    },
  };

  try {
    forceAtlas2.assign(graph, settings);
    sigmaInstance?.refresh();
  } catch (error) {
    console.error("Layout error:", error);
  }

  isLayoutRunning = false;
}

onMounted(async () => {
  await loadData();
  initializeGraph();
});

onUnmounted(() => {
  if (sigmaInstance) {
    sigmaInstance.kill();
    sigmaInstance = null;
  }

  if (graph) {
    graph.clear();
    graph = null;
  }

  allNodes.clear();
});
</script>

<template>
  <div class="graph-container">
    <!-- Stats Panel -->
    <div class="stats-panel" style="direction: rtl; font-weight: 700">
      <h3>📊 آمار گراف</h3>
      <p>
        نودهای نمایش داده شده: <strong>{{ stats.visible }}</strong>
      </p>
      <p>
        کل نودها: <strong>{{ stats.total }}</strong>
      </p>
      <div class="legend">
        <div class="legend-item">
          <span class="color-box" style="background: #3b82f6"></span>
          <span>نود اصلی</span>
        </div>
        <div class="legend-item">
          <span class="color-box" style="background: #10b981"></span>
          <span>نود فرزند</span>
        </div>
        <div class="legend-item">
          <span class="color-box" style="background: #f59e0b"></span>
          <span>نود نوه</span>
        </div>
      </div>
      <div class="instructions">
        <p><strong>راهنما:</strong></p>
        <p>▶ روی نودها کلیک کنید تا بسط یابند</p>
        <p>▼ روی نودهای بسط یافته کلیک کنید تا جمع شوند</p>
      </div>
    </div>

    <!-- Graph Canvas -->
    <div ref="container" class="sigma-container"></div>

    <!-- <div
      v-if="tooltipContent"
      class="tooltip"
      :style="{
        left: tooltipPosition.x + 'px',
        top: tooltipPosition.y + 'px',
      }"
    >
      {{ tooltipContent }}
    </div> -->
  </div>
</template>

<style scoped>
.graph-container {
  width: 100%;
  height: 100vh;
  position: relative;
  background: #f8f9fa;
  font-family: "Vazirmatn", sans-serif;
}

.sigma-container {
  width: 100%;
  height: 100%;
  background: #ffffff;
}

.stats-panel {
  position: absolute;
  top: 20px;
  right: 20px;
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  min-width: 200px;
  border: 1px solid #e5e7eb;
}

.stats-panel h3 {
  margin: 0 0 15px 0;
  font-size: 18px;
  color: #1f2937;
}

.stats-panel p {
  margin: 8px 0;
  font-size: 14px;
  color: #4b5563;
}

.stats-panel strong {
  color: #3b82f6;
  font-weight: 600;
}

.legend {
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #e5e7eb;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 8px 0;
  padding: 2px;
  font-size: 13px;
}

.instructions {
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #e5e7eb;
  font-size: 12px;
  color: #6b7280;
}

.instructions p {
  margin: 5px 0;
}
.sigma-labels {
  color: red !important;
}
/* .tooltip {
  position: absolute;
  background: rgba(0, 0, 0, 0.85);
  color: white;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 13px;
  pointer-events: none;
  z-index: 2000;
  white-space: nowrap;
  transform: translateX(-50%);
  direction: rtl;
} */
/* 
.tooltip::after {
  content: "";
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 6px solid transparent;
  border-top-color: rgba(0, 0, 0, 0.85);
} */
</style>
