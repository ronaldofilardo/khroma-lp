'use client';

import { useEffect, useRef } from 'react';
import {
  createNetworkNodes,
  renderNetworkFrame,
  stepNetworkNodes,
  type NetworkNode,
} from './network-graph-renderer';

interface IntelligentNetworkCanvasProps {
  className?: string;
}

export function IntelligentNetworkCanvas({ className = '' }: IntelligentNetworkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext('2d');
    if (!context) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let isVisible = true;
    let width = canvas.clientWidth || 640;
    let height = canvas.clientHeight || 420;
    let nodes: NetworkNode[] = createNetworkNodes(width, height);

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : canvas.clientWidth;
      height = parent ? parent.clientHeight : canvas.clientHeight;
      if (width <= 0 || height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNetworkNodes(width, height);
      renderNetworkFrame(context, nodes, width, height);
    };

    const tickFrame = () => {
      if (!isVisible) return;
      stepNetworkNodes(nodes, width, height);
      renderNetworkFrame(context, nodes, width, height);
      frameId = window.requestAnimationFrame(tickFrame);
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        window.cancelAnimationFrame(frameId);
        if (isVisible && !reducedMotion) frameId = window.requestAnimationFrame(tickFrame);
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(canvas);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
