'use client';

import { useEffect, useRef } from 'react';
import exampleImage from '@/assets/dragon-outline.png';

export default function DragonOutline() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = typeof exampleImage === 'string' ? exampleImage : exampleImage.src;

    img.onload = () => {
      // Support high-DPI displays while keeping the canvas visually the same size
      const ratio = window.devicePixelRatio || 1;
      canvas.width = img.width * ratio;
      canvas.height = img.height * ratio;
      canvas.style.width = `${img.width*0.5}px`;
      canvas.style.height = `${img.height*0.5}px`;

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      // Draw the image as-is (no pixel manipulation)
      ctx.clearRect(0, 0, img.width, img.height);
      ctx.drawImage(img, 0, 0, img.width, img.height);
    };
  }, []);

  return <canvas ref={canvasRef} className="max-w-full h-auto" />;
}
