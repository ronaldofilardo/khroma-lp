export interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isGold: boolean;
}

const NODE_COUNT = 32;
const LINK_DISTANCE = 155;
const TRIANGLE_DISTANCE = 115;

export function createNetworkNodes(width: number, height: number): NetworkNode[] {
  const safeWidth = Math.max(width, 320);
  const safeHeight = Math.max(height, 240);
  return Array.from({ length: NODE_COUNT }, (_, idx) => {
    const progress = idx / (NODE_COUNT - 1);
    const waveOffset = Math.sin(progress * Math.PI * 2.4) * (safeHeight * 0.18);
    const jitterY = (((idx * 73) % 100) / 100 - 0.5) * (safeHeight * 0.34);
    const angle = (idx * 1.9) % (Math.PI * 2);
    const speed = 0.1 + (idx % 5) * 0.02;
    return {
      x: (0.08 + progress * 0.86) * safeWidth,
      y: Math.min(safeHeight - 24, Math.max(24, safeHeight * 0.5 + waveOffset + jitterY)),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: idx % 8 === 0 ? 3.2 : 1.9,
      isGold: idx % 8 === 3,
    };
  });
}

export function stepNetworkNodes(nodes: NetworkNode[], width: number, height: number): void {
  for (const node of nodes) {
    node.x += node.vx;
    node.y += node.vy;
    if (node.x < 12 || node.x > width - 12) node.vx *= -1;
    if (node.y < 12 || node.y > height - 12) node.vy *= -1;
  }
}

function drawTriangleFacets(ctx: CanvasRenderingContext2D, nodes: NetworkNode[]): void {
  ctx.fillStyle = 'rgba(117, 100, 207, 0.1)';
  for (let idxA = 0; idxA < nodes.length; idxA += 1) {
    const nodeA = nodes[idxA]!;
    for (let idxB = idxA + 1; idxB < nodes.length; idxB += 1) {
      const nodeB = nodes[idxB]!;
      if (Math.hypot(nodeA.x - nodeB.x, nodeA.y - nodeB.y) > TRIANGLE_DISTANCE) continue;
      for (let idxC = idxB + 1; idxC < nodes.length; idxC += 1) {
        const nodeC = nodes[idxC]!;
        if (
          Math.hypot(nodeA.x - nodeC.x, nodeA.y - nodeC.y) > TRIANGLE_DISTANCE ||
          Math.hypot(nodeB.x - nodeC.x, nodeB.y - nodeC.y) > TRIANGLE_DISTANCE
        ) {
          continue;
        }
        ctx.beginPath();
        ctx.moveTo(nodeA.x, nodeA.y);
        ctx.lineTo(nodeB.x, nodeB.y);
        ctx.lineTo(nodeC.x, nodeC.y);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
}

function drawEdgesAndNodes(ctx: CanvasRenderingContext2D, nodes: NetworkNode[]): void {
  ctx.lineWidth = 0.8;
  for (let idxA = 0; idxA < nodes.length; idxA += 1) {
    const nodeA = nodes[idxA]!;
    for (let idxB = idxA + 1; idxB < nodes.length; idxB += 1) {
      const nodeB = nodes[idxB]!;
      const dist = Math.hypot(nodeA.x - nodeB.x, nodeA.y - nodeB.y);
      if (dist > LINK_DISTANCE) continue;
      ctx.strokeStyle = `rgba(234, 132, 242, ${((1 - dist / LINK_DISTANCE) * 0.45).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(nodeA.x, nodeA.y);
      ctx.lineTo(nodeB.x, nodeB.y);
      ctx.stroke();
    }
  }
  for (const node of nodes) {
    ctx.fillStyle = node.isGold ? '#e8c8a2' : '#ffffff';
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function renderNetworkFrame(ctx: CanvasRenderingContext2D, nodes: NetworkNode[], width: number, height: number): void {
  ctx.clearRect(0, 0, width, height);
  drawTriangleFacets(ctx, nodes);
  drawEdgesAndNodes(ctx, nodes);
}
