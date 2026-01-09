import React, { useEffect, useRef } from 'react';

const Stars = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let animationId;

    // Configuration matching user's screenshot
    const config = {
      radius: 260,       // Matches screenshot
      density: 18,       // Matches screenshot
      lineWidth: 0.5,    // Matches screenshot
      speed: 0.002,
      color: '#a0a0b0'   // Light gray for subtle background effect
    };

    let rotation = { x: 0, y: 0 };
    const mouse = { x: width / 2, y: height / 2 };

    const drawRing = (cx, cy, r, yPos, angleX, angleY) => {
      ctx.beginPath();
      let first = true;
      const segments = 60;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        let x = r * Math.cos(theta);
        let z = r * Math.sin(theta);
        let y = yPos;

        let y1 = y * Math.cos(angleX) - z * Math.sin(angleX);
        let z1 = z * Math.cos(angleX) + y * Math.sin(angleX);

        let x2 = x * Math.cos(angleY) - z1 * Math.sin(angleY);
        let z2 = z1 * Math.cos(angleY) + x * Math.sin(angleY);

        const scale = 800 / (800 + z2);
        const px = cx + x2 * scale;
        const py = cy + y1 * scale;

        if (first) { ctx.moveTo(px, py); first = false; }
        else ctx.lineTo(px, py);
      }
      // Crisp uniform lines
      ctx.globalAlpha = 0.8;
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    // Unified drawing function since screenshot shows uniform grid
    const drawMeridian = (cx, cy, r, longitudeAngle, angleX, angleY) => {
      ctx.beginPath();
      let first = true;
      const segments = 60;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        let xx = r * Math.sin(theta) * Math.cos(longitudeAngle);
        let yy = r * Math.cos(theta);
        let zz = r * Math.sin(theta) * Math.sin(longitudeAngle);

        let y1 = yy * Math.cos(angleX) - zz * Math.sin(angleX);
        let z1 = zz * Math.cos(angleX) + yy * Math.sin(angleX);

        let x2 = xx * Math.cos(angleY) - z1 * Math.sin(angleY);
        let z2 = z1 * Math.cos(angleY) + xx * Math.sin(angleY);

        const scale = 800 / (800 + z2);
        const px = cx + x2 * scale;
        const py = cy + y1 * scale;

        if (first) { ctx.moveTo(px, py); first = false; }
        else ctx.lineTo(px, py);
      }
      ctx.globalAlpha = 0.8;
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      rotation.y += config.speed;
      rotation.x += config.speed * 0.5;

      const tiltX = (mouse.y - height / 2) * 0.0005;
      const tiltY = (mouse.x - width / 2) * 0.0005;

      const cx = width / 2;
      const cy = height * 0.35; // 헤더 주변에 맞추되, 화면 비율에 따라 자동 조정
      const baseRadius = Math.min(width, height) * 0.3;
      const r = width > 800 ? baseRadius : baseRadius * 0.8;
      const steps = config.density;

      ctx.strokeStyle = config.color;
      ctx.lineWidth = config.lineWidth;

      // Draw Latitude Rings
      for (let i = 0; i < steps; i++) {
        const phi = (i / steps) * Math.PI;
        const y = r * Math.cos(phi);
        const ringR = r * Math.sin(phi);
        drawRing(cx, cy, ringR, y, rotation.x + tiltX, rotation.y + tiltY);
      }

      // Draw Longitude Lines
      for (let i = 0; i < steps; i++) {
        const theta = (i / steps) * Math.PI;
        drawMeridian(cx, cy, r, theta, rotation.x + tiltX, rotation.y + tiltY);
      }
    };

    const animate = () => {
      draw();
      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="stars"
    />
  );
};

export default Stars;
