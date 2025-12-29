<template>
  <div
    ref="g6Container"
    class="g6-container"
    :style="{ width: '100%', height: '100vh' }"
  ></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { Graph } from "@antv/g6";

const g6Container = ref(null);
let graph = null;
let fullData = null;

const getChildren = (nodeId) => {
  if (!fullData || !fullData.nodes) return [];
  return fullData.nodes.filter((n) => n.parentId === nodeId);
};

const hasChildren = (nodeId) => {
  if (!fullData || !fullData.nodes) return false;
  return fullData.nodes.some((n) => n.parentId === nodeId);
};

onMounted(async () => {
  try {
    console.log("🔄 در حال تلاش برای بارگذاری داده‌ها...");
    const response = await fetch("/demo-data-g6.json");
    if (!response.ok) {
      throw new Error(`خطای شبکه: ${response.status}`);
    }
    fullData = await response.json();
    console.log("✅ داده‌ها با موفقیت بارگذاری شدند:", fullData);

    const mainNodes = fullData.nodes.filter((n) => n.type === "main");
    if (mainNodes.length === 0) {
      console.warn("⚠️ هیچ گره اصلی پیدا نشد.");
      return;
    }

    const graphData = {
      nodes: mainNodes.map((node) => ({
        id: node.id,
        label: node.label + (hasChildren(node.id) ? " ▶" : ""), // <- لیبل اولیه صحیح
        nodeType: "main",
        hasChildren: hasChildren(node.id),
        expanded: false,
        style: {
          fill: "#2196F3",
          stroke: "#1976D2",
          lineWidth: 2,
        },
        size: 60,
      })),
      edges: [],
    };

    if (!g6Container.value) {
      throw new Error("کانتینر گراف پیدا نشد.");
    }
    const width = g6Container.value.scrollWidth || 800;
    const height = g6Container.value.scrollHeight || 600;

    graph = new Graph({
      container: g6Container.value,
      width,
      height,
      data: graphData,
      behaviors: ["drag-canvas", "zoom-canvas", "drag-element"],
      layout: {
        type: "force", // فقط برای چیدمان اولیه
        preventOverlap: true,
        nodeSize: 80,
        linkDistance: 300,
        minMovement: 0.1,
        maxIteration: 300,
        damping: 0.9,
      },
      defaultNode: {
        type: "circle",
        labelCfg: {
          position: "bottom",
          style: {
            fill: "#333",
            fontSize: 14,
          },
        },
      },
      defaultEdge: {
        type: "line",
        style: {
          stroke: "#999",
          lineWidth: 2,
          endArrow: true,
        },
      },
      modes: {
        default: ["drag-canvas", "zoom-canvas", "drag-node"],
      },
      nodeStateStyles: {
        hover: {
          fill: "#FF5722",
          lineWidth: 3,
        },
      },
    });

    graph.render();
    console.log("🎨 گراف با موفقیت رندر شد.");

    graph.on("node:click", (evt) => {
      const { item } = evt;
      if (!item) return;
      const model = item.getModel();
      if (!model.hasChildren) return;

      if (!model.expanded) {
        expandNode(model.id);
      } else {
        collapseNode(model.id);
      }
    });

    graph.on("node:mouseenter", (evt) => {
      if (evt.item) graph.setItemState(evt.item, "hover", true);
    });
    graph.on("node:mouseleave", (evt) => {
      if (evt.item) graph.setItemState(evt.item, "hover", false);
    });
  } catch (err) {
    console.error("❌ خطا در مقداردهی اولیه گراف:", err);
  }
});

const expandNode = (parentId) => {
  const parentItem = graph.findById(parentId);
  if (!parentItem) return;
  const parentModel = parentItem.getModel();
  if (parentModel.expanded) return;

  const children = getChildren(parentId);
  if (children.length === 0) return;

  // محاسبه موقعیت فرزندان در یک دایره حول والد
  const angleStep = (2 * Math.PI) / children.length;
  const radius = 200; // می‌توانید این مقدار را تغییر دهید

  children.forEach((child, index) => {
    const angle = index * angleStep - Math.PI / 2; // شروع از بالا
    const x = parentModel.x + radius * Math.cos(angle);
    const y = parentModel.y + radius * Math.sin(angle);

    const isChild = child.type === "child";
    const isGrandchild = child.type === "grandchild";

    graph.addItem("node", {
      id: child.id,
      x,
      y,
      label: child.label + (hasChildren(child.id) ? " ▶" : ""), // <- لیبل فرزند
      nodeType: child.type || "child",
      parentId: parentId,
      hasChildren: hasChildren(child.id),
      expanded: false,
      style: {
        fill: isChild ? "#4CAF50" : isGrandchild ? "#FF9800" : "#9C27B0",
        stroke: isChild ? "#388E3C" : isGrandchild ? "#F57C00" : "#6A1B9A",
        lineWidth: 2,
      },
      size: isChild ? 50 : 40,
    });

    graph.addItem("edge", {
      id: `edge-${parentId}-${child.id}`,
      source: parentId,
      target: child.id,
      style: {
        stroke: "#ccc",
        endArrow: true,
      },
    });
  });

  // آپدیت لیبل و استایل والد
  graph.updateItem(parentItem, {
    expanded: true,
    label: parentModel.label.replace(" ▶", "") + " ▼", // <- آپدیت لیبل والد
    style: {
      fill: "#FF5722",
      stroke: "#D84315",
    },
  });

  // به جای graph.layout() از refreshPositions استفاده کنید تا فقط موقعیت‌ها آپدیت شوند
  graph.refreshPositions();
};

const collapseNode = (parentId) => {
  const parentItem = graph.findById(parentId);
  if (!parentItem) return;
  const parentModel = parentItem.getModel();

  const removeNodeAndDescendants = (nodeId) => {
    const childNodes = getChildren(nodeId);
    childNodes.forEach((child) => {
      const childItem = graph.findById(child.id);
      if (childItem) {
        removeNodeAndDescendants(child.id);
        // حذف یال‌های مرتبط با نود فرزند
        const edgesToRemove = graph
          .getEdges()
          .filter(
            (edge) =>
              edge.getSource().getModel().id === child.id ||
              edge.getTarget().getModel().id === child.id
          );
        edgesToRemove.forEach((edge) => graph.removeItem(edge));
        graph.removeItem(childItem);
      }
    });
  };

  const children = getChildren(parentId);
  children.forEach((child) => {
    const childItem = graph.findById(child.id);
    if (childItem) {
      removeNodeAndDescendants(child.id);
      // حذف یال مستقیم بین والد و فرزند
      const edgeToRemove = graph.findById(`edge-${parentId}-${child.id}`);
      if (edgeToRemove) {
        graph.removeItem(edgeToRemove);
      }
      graph.removeItem(childItem);
    }
  });

  const isMain = parentModel.nodeType === "main";
  graph.updateItem(parentItem, {
    expanded: false,
    label:
      parentModel.label.replace(" ▼", "") +
      (parentModel.hasChildren ? " ▶" : ""), // <- آپدیت لیبل والد
    style: {
      fill: isMain ? "#2196F3" : "#4CAF50",
      stroke: isMain ? "#1976D2" : "#388E3C",
    },
  });

  graph.refreshPositions();
};

onUnmounted(() => {
  if (graph) {
    graph.destroy();
    graph = null;
  }
});
</script>

<style scoped>
.g6-container {
  width: 100%;
  height: 100vh;
  background: #fafafa;
  direction: ltr;
}
</style>
