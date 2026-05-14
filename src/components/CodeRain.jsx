import { useEffect, useRef } from 'react';

const FRAGMENTS = ['{ }', '< />', '=>', '//', '&&', '||', '!=', '===', '0', '1', 'import', 'export', 'const', 'return', 'fn', '()', '[]', 'def', 'class', 'self', 'Database', 'docker', 'git', 'React', 'pipe', 'node', 'sql', 'for()', 'while()', '{', '}', ';'];

export default function CodeRainCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];
    const particleCount = 45; // Huge quantity

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Particle {
      constructor() {
        this.reset(true);
      }
      reset(initial = false) {
        this.x = Math.random() * canvas.width;
        this.y = initial ? Math.random() * canvas.height : canvas.height + 50;
        this.text = FRAGMENTS[Math.floor(Math.random() * FRAGMENTS.length)];

        this.speedY = -(Math.random() * 1.5 + 0.8);
        this.speedX = (Math.random() - 0.5) * 0.2;

        this.opacity = Math.random() * 0.4 + 0.1;
        this.size = Math.random() * 10 + 20;
      }
      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        if (this.y < -100) {
          this.reset(false);
        }
      }
      draw(ctx) {
        ctx.fillStyle = `rgba(123, 95, 214, ${this.opacity})`;
        ctx.font = `${this.size}px monospace`;
        ctx.fillText(this.text, this.x, this.y);
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let animationFrameId;
    let lastTime = 0;

    const render = (time) => {
      if (time - lastTime > 16) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
          p.update();
          p.draw(ctx);
        });
        lastTime = time;
      }
      animationFrameId = requestAnimationFrame(render);
    };
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
