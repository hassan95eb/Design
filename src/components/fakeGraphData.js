export function generateFakeGraphData(nodeCount = 100) {
  const nodes = [];
  const edges = [];

  // ساخت نودها
  for (let i = 1; i <= nodeCount; i++) {
    nodes.push({
      key: `node-${i}`,
      attributes: {
        x: Math.random(),
        y: Math.random(),
        size: Math.random() * 5 + 3,
        label: `Node ${i}`,
        color: "#3b82f6",
      },
    });
  }

  // ساخت یال‌ها (هر نود به 1 تا 3 نود دیگر)
  let edgeId = 0;
  for (let i = 1; i <= nodeCount; i++) {
    const connections = Math.floor(Math.random() * 3) + 1;

    for (let j = 0; j < connections; j++) {
      const target = Math.floor(Math.random() * nodeCount) + 1;

      if (target !== i) {
        edges.push({
          key: `edge-${edgeId++}`,
          source: `node-${i}`,
          target: `node-${target}`,
          attributes: {
            size: 1,
            color: "#94a3b8",
          },
        });
      }
    }
  }

  return { nodes, edges };
}
