<template>
  <div
    ref="sigmaContainer"
    class="sigma-container"
    :style="{ width: '100%', height: '100vh' }"
  ></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { DirectedGraph } from "graphology";
import forceAtlas2 from "graphology-layout-forceatlas2"; // ✅ default import
import Sigma from "sigma";

const sigmaContainer = ref(null);
let sigmaInstance = null;
let fullData = null;
let graph = null;

// ▼ دریافت فرزندان یک گره
const getChildren = (nodeId) => {
  return fullData.nodes.filter((n) => n.parentId === nodeId);
};

// ▼ بررسی اینکه آیا گره فرزند دارد
const hasChildren = (nodeId) => {
  return fullData.nodes.some((n) => n.parentId === nodeId);
};

onMounted(async () => {
  try {
    // ▼ ۱. بارگذاری داده‌ها
    const response = await fetch("/demo-data.json");
    fullData = await response.json();

    // ▼ ۲. ساخت گراف
    graph = new DirectedGraph();

    // ▼ ۳. اضافه کردن فقط گره‌های اصلی
    const mainNodes = fullData.nodes.filter((n) => n.type === "main");

    mainNodes.forEach((node, index) => {
      const angle = (index / mainNodes.length) * 2 * Math.PI;
      const radius = 300;

      graph.addNode(node.id, {
        label: node.label,
        size: 20,
        color: "#2196F3",
        nodeType: "main",
        expanded: false,
        hasChildren: hasChildren(node.id),
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      });
    });

    // ▼ ۴. اگر نیاز به layout داشتید
    try {
      forceAtlas2.assign(graph, {
        iterations: 150,
        settings: {
          strongGravityMode: true,
          gravity: 0.5,
          scalingRatio: 5,
          slowDown: 2.5,
        },
      });
    } catch (layoutError) {
      console.warn("⚠️ Layout با خطا مواجه شد، از موقعیت اولیه استفاده می‌شود");
    }

    // ▼ ۵. راه‌اندازی Sigma
    sigmaInstance = new Sigma(graph, sigmaContainer.value, {
      renderLabels: true,
      labelSize: 14,
      labelFont: "Vazirmatn, sans-serif",
      labelColor: { color: "#333" },
      labelRenderedSizeThreshold: 0,
      nodeReducer: (node, attr) => {
        let label = attr.label;

        // اضافه کردن آیکون expand/collapse
        if (attr.hasChildren) {
          label = attr.expanded ? `${label} ▼` : `${label} ▶`;
        }

        return { ...attr, label };
      },
    });

    // ▼ ۶. Event کلیک روی گره
    sigmaInstance.on("clickNode", async (e) => {
      const nodeId = e.node;
      const nodeAttr = graph.getNodeAttributes(nodeId);

      if (!nodeAttr.hasChildren) return;

      if (!nodeAttr.expanded) {
        await expandNode(nodeId);
      } else {
        collapseNode(nodeId);
      }

      sigmaInstance.refresh();
    });
  } catch (err) {
    console.error("❌ خطا در بارگذاری گراف:", err);
  }
});

// ▼ گسترش گره
// const expandNode = async (parentId) => {
//   const parentNode = graph.getNodeAttributes(parentId);
//   if (parentNode.expanded) return;

//   const children = getChildren(parentId);
//   if (children.length === 0) return;

//   // محاسبه موقعیت فرزندان به صورت دایره‌ای اطراف والد
//   const angleStep = (2 * Math.PI) / children.length;
//   const radius = 7600;

//   children.forEach((child, index) => {
//     if (!graph.hasNode(child.id)) {
//       const angle = index * angleStep;

//       graph.addNode(child.id, {
//         label: child.label,
//         size: child.type === "child" ? 16 : 12,
//         color: child.type === "child" ? "#4CAF50" : "#FF9800",
//         nodeType: child.type || "child", // ✅ تغییر از type به nodeType
//         parentId: parentId,
//         hasChildren: hasChildren(child.id),
//         expanded: false,
//         x: parentNode.x + Math.cos(angle) * radius,
//         y: parentNode.y + Math.sin(angle) * radius,
//       });
//     }

//     // اضافه کردن یال
//     if (!graph.hasEdge(parentId, child.id)) {
//       graph.addEdge(parentId, child.id, {
//         size: 2,
//         color: "#999",
//       });
//     }
//   });

//   // به‌روزرسانی وضعیت والد
//   graph.setNodeAttribute(parentId, "expanded", true);
//   graph.setNodeAttribute(parentId, "color", "#FF5722");

//   // ▼ اعمال layout موضعی (فقط برای گره‌های جدید)
//   try {
//     // ایجاد یک subgraph برای layout
//     const nodesToLayout = [parentId, ...children.map((c) => c.id)];

//     // Layout موضعی با تعداد iteration کمتر
//     forceAtlas2.assign(graph, {
//       iterations: 30,
//       settings: {
//         gravity: 0.05,
//         scalingRatio: 3,
//         slowDown: 2,
//         barnesHutOptimize: true,
//       },
//     });
//   } catch (layoutError) {
//     console.warn("⚠️ Layout expand با مشکل مواجه شد");
//   }
// };

const expandNode = async (parentId) => {
  const parentNode = graph.getNodeAttributes(parentId);
  if (parentNode.expanded) return;

  const children = getChildren(parentId);
  if (children.length === 0) return;

  // فاصله فرزندان از والد (این عدد را بر اساس نیاز تنظیم کنید)
  const radius = 100;
  const angleStep = (2 * Math.PI) / children.length;

  children.forEach((child, index) => {
    if (!graph.hasNode(child.id)) {
      const angle = index * angleStep;

      graph.addNode(child.id, {
        label: child.label,
        size: 15,
        color: "#4CAF50",
        nodeType: "child",
        parentId: parentId,
        hasChildren: hasChildren(child.id),
        expanded: false,
        // قرار دادن فرزندان دقیقا در موقعیت محاسبه شده بدون دخالت Layout
        x: parentNode.x + Math.cos(angle) * radius,
        y: parentNode.y + Math.sin(angle) * radius,
      });
    }

    if (!graph.hasEdge(parentId, child.id)) {
      graph.addEdge(parentId, child.id, { size: 2, color: "#ccc" });
    }
  });

  graph.setNodeAttribute(parentId, "expanded", true);
  graph.setNodeAttribute(parentId, "color", "#FF5722");

  sigmaInstance.refresh();
};

// ▼ جمع کردن گره
const collapseNode = (parentId) => {
  const children = getChildren(parentId);

  // حذف بازگشتی فرزندان و نوه‌ها
  const removeNodeAndDescendants = (nodeId) => {
    const childNodes = getChildren(nodeId);

    childNodes.forEach((child) => {
      if (graph.hasNode(child.id)) {
        removeNodeAndDescendants(child.id); // حذف بازگشتی
        graph.dropNode(child.id);
      }
    });
  };

  children.forEach((child) => {
    if (graph.hasNode(child.id)) {
      removeNodeAndDescendants(child.id);
      graph.dropNode(child.id);
    }
  });

  // بازگشت رنگ والد
  graph.setNodeAttribute(parentId, "expanded", false);

  const nodeType = graph.getNodeAttribute(parentId, "nodeType"); // ✅ تغییر
  if (nodeType === "main") {
    graph.setNodeAttribute(parentId, "color", "#2196F3");
  } else if (nodeType === "child") {
    graph.setNodeAttribute(parentId, "color", "#4CAF50");
  }
};

onUnmounted(() => {
  if (sigmaInstance) {
    sigmaInstance.kill();
  }
});
</script>

<style scoped>
.sigma-container {
  width: 100%;
  height: 100vh;
  background: #fafafa;
  direction: ltr;
  cursor: pointer;
}
</style>
