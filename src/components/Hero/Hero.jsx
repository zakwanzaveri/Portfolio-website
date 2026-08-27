import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowDown, MousePointerClick } from 'lucide-react';
import { RevealWrapper } from '../RevealOnScroll';
import { personal } from '../../data/personal';
import styles from './Hero.module.css';

export function Hero() {
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isInHero, setIsInHero] = useState(false);

  const animateRef = useRef(null);
  const particlesRef = useRef([]);
  const canvasRefCurrent = useRef(null);

const initParticles = useCallback((canvas) => {
      const count = Math.min(200, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 8000));
    particlesRef.current = Array.from({ length: count }, () => {
      const baseSpeedX = (Math.random() - 0.5) * 0.3;
      const baseSpeedY = (Math.random() - 0.5) * 0.3;
      return {
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        size: Math.random() * 2 + 0.5,
        speedX: baseSpeedX,
        speedY: baseSpeedY,
        baseSpeedX,
        baseSpeedY,
        opacity: Math.random() * 0.4 + 0.1,
        colorType: Math.random(),
        update() {
          if (isInHero) {
            const dx = mousePos.x - this.x;
            const dy = mousePos.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 180 && dist > 0) {
              const force = (180 - dist) / 180 * 0.5;
              const dir = this.colorType > 0.5 ? 1 : -1;
              this.speedX += (dx / dist) * force * dir;
              this.speedY += (dy / dist) * force * dir;
            }
          }
          this.speedX += (this.baseSpeedX - this.speedX) * 0.02;
          this.speedY += (this.baseSpeedY - this.speedY) * 0.02;
          this.x += this.speedX;
          this.y += this.speedY;
          if (this.x < -20) this.x = canvas.offsetWidth + 20;
          if (this.x > canvas.offsetWidth + 20) this.x = -20;
          if (this.y < -20) this.y = canvas.offsetHeight + 20;
          if (this.y > canvas.offsetHeight + 20) this.y = -20;
        },
        draw(ctx) {
          const color = this.colorType > 0.5 
            ? `rgba(255, 107, 26, ${this.opacity})`
            : `rgba(255, 180, 50, ${this.opacity})`;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }
      };
    });
  }, [isInHero, mousePos.x, mousePos.y]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvasRefCurrent.current = canvas;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    const drawOrbs = (ctx, canvas) => {
      const grad1 = ctx.createRadialGradient(
        canvas.offsetWidth * 0.15, canvas.offsetHeight * 0.2, 0,
        canvas.offsetWidth * 0.15, canvas.offsetHeight * 0.2, 300
      );
      grad1.addColorStop(0, 'rgba(255, 107, 26, 0.08)');
      grad1.addColorStop(1, 'rgba(255, 107, 26, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      const grad2 = ctx.createRadialGradient(
        canvas.offsetWidth * 0.85, canvas.offsetHeight * 0.75, 0,
        canvas.offsetWidth * 0.85, canvas.offsetHeight * 0.75, 280
      );
      grad2.addColorStop(0, 'rgba(255, 140, 30, 0.06)');
      grad2.addColorStop(1, 'rgba(255, 140, 30, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      const grad3 = ctx.createRadialGradient(
        canvas.offsetWidth * 0.5, canvas.offsetHeight * 0.5, 0,
        canvas.offsetWidth * 0.5, canvas.offsetHeight * 0.5, 220
      );
      grad3.addColorStop(0, 'rgba(255, 200, 80, 0.04)');
      grad3.addColorStop(1, 'rgba(255, 200, 80, 0)');
      ctx.fillStyle = grad3;
      ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
    };

    const animate = () => {
      const canvas = canvasRefCurrent.current;
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      drawOrbs(ctx, canvas);

      particlesRef.current.forEach(p => {
        p.update();
        p.draw(ctx);
      });

      if (isInHero) {
        ctx.strokeStyle = 'rgba(255, 107, 26, 0.03)';
        ctx.lineWidth = 0.5;
        for (let i = 0; i < particlesRef.current.length; i++) {
          for (let j = i + 1; j < particlesRef.current.length; j++) {
            const dx = particlesRef.current[i].x - particlesRef.current[j].x;
            const dy = particlesRef.current[i].y - particlesRef.current[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
              ctx.beginPath();
              ctx.moveTo(particlesRef.current[i].x, particlesRef.current[i].y);
              ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y);
              ctx.stroke();
            }
          }
        }
      }

      animateRef.current = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      resize();
      initParticles(canvas);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      setMousePos({
        x: (e.clientX - rect.left) * dpr,
        y: (e.clientY - rect.top) * dpr,
      });
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseenter', () => setIsInHero(true));
    canvas.addEventListener('mouseleave', () => setIsInHero(false));
    window.addEventListener('resize', handleResize);

    resize();
    initParticles(canvas);
    animate();

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseenter', () => setIsInHero(true));
      canvas.removeEventListener('mouseleave', () => setIsInHero(false));
      window.removeEventListener('resize', handleResize);
      if (animateRef.current) cancelAnimationFrame(animateRef.current);
    };
  }, [initParticles]);

  return (
    <section className={styles.hero} id="home" aria-labelledby="hero-title">
      <div className={styles.background} aria-hidden="true">
        <canvas 
          ref={canvasRef} 
          className={styles.canvas}
          aria-hidden="true"
        />
        <div className={styles.orb} style={{ '--x': '15%', '--y': '20%' }} />
        <div className={styles.orb} style={{ '--x': '85%', '--y': '75%' }} />
        <div className={styles.orb} style={{ '--x': '50%', '--y': '50%' }} />
      </div>

      <div className={styles.container}>
        <RevealWrapper animation="slideUp" delay={0}>
          <p className={styles.greeting}>Hi, I'm</p>
        </RevealWrapper>

        <RevealWrapper animation="slideUp" delay={100}>
          <h1 id="hero-title" className={styles.name}>
            {personal.name}
          </h1>
        </RevealWrapper>

        <RevealWrapper animation="slideUp" delay={200}>
          <p className={styles.role}>
            <span className={styles.roleAccent}>{personal.role}</span>
            <span className={styles.roleDivider}>&nbsp;/&nbsp;</span>
            <span className={styles.roleTags}>{personal.tagline}</span>
          </p>
        </RevealWrapper>

        <RevealWrapper animation="slideUp" delay={400}>
          <div className={styles.ctaGroup}>
            <a
              href="#projects"
              className={`${styles.cta} ${styles.ctaPrimary}`}
            >
              View my work
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className={`${styles.cta} ${styles.ctaSecondary}`}
            >
              Let's talk
            </a>
          </div>
        </RevealWrapper>

        <RevealWrapper animation="fadeIn" delay={800}>
          <div className={styles.scrollIndicator}>
            <MousePointerClick size={20} aria-hidden="true" />
            <span>Scroll to explore</span>
            <div className={styles.scrollArrow}>
              <ArrowDown size={16} aria-hidden="true" />
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}