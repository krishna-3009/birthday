import { useEffect, useRef } from 'react';
import { reducedMotion } from '../utils/motion.js';

const colors = ['#ffd6d9','#e89aaf','#f9dfb4','#d9ad73','#fff2db'];

/* Canvas animation for ambient petals and celebration bursts. */
export default function Particles({ celebration, final }) {
  const ambient = useRef(null), confetti = useRef(null), sparks = useRef([]);

  useEffect(() => {
    if (!celebration || reducedMotion()) return;
    const add = (x, y, count) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2, velocity = 100 + Math.random() * 270;
        sparks.current.push({ x, y, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity - 95,
          life: 1, spin: Math.random() * 6, size: 3 + Math.random() * 5, color: colors[i % colors.length] });
      }
    };
    add(innerWidth * .5, innerHeight * .48, 100);
    add(0, innerHeight * .58, 50);
    add(innerWidth, innerHeight * .58, 50);
  }, [celebration]);

  useEffect(() => {
    const ambientCanvas = ambient.current, confettiCanvas = confetti.current;
    const ambientContext = ambientCanvas.getContext('2d'), confettiContext = confettiCanvas.getContext('2d');
    let width, height, animationFrame, last = 0;
    const dust = Array.from({ length: 55 }, () => ({ x: Math.random(), y: Math.random(), phase: Math.random() * 6.28, radius: 1 + Math.random() * 2 }));
    function resize() {
      width = innerWidth; height = innerHeight;
      const pixelRatio = Math.min(devicePixelRatio || 1, 2);
      [ambientCanvas, confettiCanvas].forEach(canvas => {
        canvas.width = width * pixelRatio; canvas.height = height * pixelRatio;
        canvas.getContext('2d').setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      });
    }
    function drawHeart(context, x, y, radius) {
      context.beginPath(); context.moveTo(x, y + radius);
      context.bezierCurveTo(x - 2 * radius, y - radius * .2, x - radius, y - 1.6 * radius, x, y - radius * .5);
      context.bezierCurveTo(x + radius, y - 1.6 * radius, x + 2 * radius, y - radius * .2, x, y + radius);
      context.fill();
    }
    function draw(time) {
      const delta = last ? Math.min(.04, (time - last) / 1000) : 0; last = time;
      ambientContext.clearRect(0, 0, width, height); confettiContext.clearRect(0, 0, width, height);
      if (!reducedMotion()) {
        dust.forEach((particle, index) => {
          particle.y -= delta * (.012 + particle.radius * .008);
          if (particle.y < -.02) { particle.y = 1.02; particle.x = Math.random(); }
          const x = particle.x * width + Math.sin(time * .0008 + particle.phase) * 14, y = particle.y * height;
          ambientContext.globalAlpha = .3 + .22 * Math.sin(time * .0015 + particle.phase);
          ambientContext.fillStyle = index % 5 === 0 ? '#f0a5b7' : '#f9d9a0';
          if (index % 5 === 0) {
            ambientContext.beginPath(); ambientContext.ellipse(x, y, particle.radius, particle.radius * 2, .7, 0, Math.PI * 2); ambientContext.fill();
          } else {
            ambientContext.shadowBlur = 7; ambientContext.shadowColor = '#f9d9a0';
            ambientContext.beginPath(); ambientContext.arc(x, y, particle.radius, 0, Math.PI * 2); ambientContext.fill(); ambientContext.shadowBlur = 0;
          }
        });
        if (final && Math.random() < .13) sparks.current.push({ x: Math.random() * width, y: height + 15,
          vx: (Math.random() - .5) * 35, vy: -65 - Math.random() * 50, life: 1, spin: 0, size: 7,
          color: colors[Math.floor(Math.random() * colors.length)], heart: true });
      }
      sparks.current = sparks.current.filter(particle => particle.life > 0 && particle.y < height + 60);
      sparks.current.forEach(particle => {
        particle.x += particle.vx * delta; particle.y += particle.vy * delta;
        if (!particle.heart) particle.vy += 140 * delta;
        particle.life -= delta * (particle.heart ? .26 : .42); particle.spin += delta * 3;
        confettiContext.save(); confettiContext.globalAlpha = Math.max(0, particle.life); confettiContext.fillStyle = particle.color;
        confettiContext.translate(particle.x, particle.y); confettiContext.rotate(particle.spin);
        if (particle.heart) drawHeart(confettiContext, 0, 0, particle.size);
        else confettiContext.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * .55);
        confettiContext.restore();
      });
      animationFrame = requestAnimationFrame(draw);
    }
    resize(); addEventListener('resize', resize); animationFrame = requestAnimationFrame(draw);
    return () => { removeEventListener('resize', resize); cancelAnimationFrame(animationFrame); };
  }, [final]);

  return <><canvas ref={ambient} className="ambient" aria-hidden="true"/><canvas ref={confetti} className="confetti" aria-hidden="true"/></>;
}
