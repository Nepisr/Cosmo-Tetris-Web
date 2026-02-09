import { useEffect, useRef, useMemo } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
  hue: number;
}

interface Planet {
  name: string;
  x: number;
  y: number;
  radius: number;
  color1: string;
  color2: string;
  color3: string;
  ringColor?: string;
  ringWidth?: number;
  ringTilt?: number;
  orbitSpeed: number;
  orbitRadius: number;
  orbitCenterX: number;
  orbitCenterY: number;
  angle: number;
  rotation: number;
  rotationSpeed: number;
  glowColor: string;
  glowSize: number;
  spots?: { angle: number; size: number; color: string }[];
}

function createPlanets(w: number, h: number): Planet[] {
  return [
    {
      name: "Mercury",
      x: 0, y: 0,
      radius: 8,
      color1: "#8C7B6B", color2: "#A09080", color3: "#6B5B4B",
      orbitSpeed: 0.0003,
      orbitRadius: 60,
      orbitCenterX: w * 0.12, orbitCenterY: h * 0.2,
      angle: Math.random() * Math.PI * 2,
      rotation: 0, rotationSpeed: 0.002,
      glowColor: "rgba(160, 144, 128, 0.15)",
      glowSize: 12,
    },
    {
      name: "Venus",
      x: 0, y: 0,
      radius: 14,
      color1: "#E8C87A", color2: "#D4A850", color3: "#C09840",
      orbitSpeed: 0.00015,
      orbitRadius: 40,
      orbitCenterX: w * 0.88, orbitCenterY: h * 0.15,
      angle: Math.random() * Math.PI * 2,
      rotation: 0, rotationSpeed: 0.001,
      glowColor: "rgba(232, 200, 122, 0.2)",
      glowSize: 20,
    },
    {
      name: "Earth",
      x: 0, y: 0,
      radius: 16,
      color1: "#4A90D9", color2: "#2E6B3E", color3: "#3578C4",
      orbitSpeed: 0.0001,
      orbitRadius: 50,
      orbitCenterX: w * 0.75, orbitCenterY: h * 0.75,
      angle: Math.random() * Math.PI * 2,
      rotation: 0, rotationSpeed: 0.003,
      glowColor: "rgba(74, 144, 217, 0.2)",
      glowSize: 22,
      spots: [
        { angle: 0.5, size: 6, color: "rgba(46, 107, 62, 0.6)" },
        { angle: 2.1, size: 5, color: "rgba(46, 107, 62, 0.5)" },
        { angle: 4.0, size: 4, color: "rgba(46, 107, 62, 0.4)" },
      ],
    },
    {
      name: "Mars",
      x: 0, y: 0,
      radius: 11,
      color1: "#C1440E", color2: "#E07040", color3: "#8B3A0E",
      orbitSpeed: 0.00012,
      orbitRadius: 35,
      orbitCenterX: w * 0.3, orbitCenterY: h * 0.85,
      angle: Math.random() * Math.PI * 2,
      rotation: 0, rotationSpeed: 0.0025,
      glowColor: "rgba(193, 68, 14, 0.15)",
      glowSize: 16,
    },
    {
      name: "Jupiter",
      x: 0, y: 0,
      radius: 32,
      color1: "#C4956A", color2: "#A67B5B", color3: "#D4A87A",
      orbitSpeed: 0.00005,
      orbitRadius: 70,
      orbitCenterX: w * 0.5, orbitCenterY: h * 0.4,
      angle: Math.random() * Math.PI * 2,
      rotation: 0, rotationSpeed: 0.004,
      glowColor: "rgba(196, 149, 106, 0.15)",
      glowSize: 40,
      spots: [
        { angle: 1.8, size: 8, color: "rgba(180, 100, 60, 0.5)" },
      ],
    },
    {
      name: "Saturn",
      x: 0, y: 0,
      radius: 26,
      color1: "#E8D5A0", color2: "#C8B580", color3: "#D8C590",
      ringColor: "rgba(210, 190, 150, 0.35)",
      ringWidth: 14,
      ringTilt: 0.3,
      orbitSpeed: 0.00004,
      orbitRadius: 55,
      orbitCenterX: w * 0.15, orbitCenterY: h * 0.55,
      angle: Math.random() * Math.PI * 2,
      rotation: 0, rotationSpeed: 0.0035,
      glowColor: "rgba(232, 213, 160, 0.12)",
      glowSize: 35,
    },
    {
      name: "Uranus",
      x: 0, y: 0,
      radius: 18,
      color1: "#7EC8E3", color2: "#5BA8C3", color3: "#9DD8F0",
      ringColor: "rgba(126, 200, 227, 0.2)",
      ringWidth: 6,
      ringTilt: 0.8,
      orbitSpeed: 0.00003,
      orbitRadius: 45,
      orbitCenterX: w * 0.92, orbitCenterY: h * 0.5,
      angle: Math.random() * Math.PI * 2,
      rotation: 0, rotationSpeed: 0.0015,
      glowColor: "rgba(126, 200, 227, 0.15)",
      glowSize: 25,
    },
    {
      name: "Neptune",
      x: 0, y: 0,
      radius: 17,
      color1: "#3B5BDB", color2: "#5070E0", color3: "#2848C0",
      orbitSpeed: 0.00002,
      orbitRadius: 40,
      orbitCenterX: w * 0.55, orbitCenterY: h * 0.9,
      angle: Math.random() * Math.PI * 2,
      rotation: 0, rotationSpeed: 0.0012,
      glowColor: "rgba(59, 91, 219, 0.18)",
      glowSize: 24,
    },
  ];
}

function drawPlanet(ctx: CanvasRenderingContext2D, planet: Planet) {
  const { x, y, radius } = planet;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(planet.rotation);

  ctx.shadowBlur = planet.glowSize;
  ctx.shadowColor = planet.glowColor;

  const grad = ctx.createRadialGradient(
    -radius * 0.3, -radius * 0.3, radius * 0.1,
    0, 0, radius
  );
  grad.addColorStop(0, planet.color2);
  grad.addColorStop(0.5, planet.color1);
  grad.addColorStop(1, planet.color3);

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.shadowBlur = 0;

  if (planet.spots) {
    for (const spot of planet.spots) {
      const sx = Math.cos(spot.angle) * radius * 0.5;
      const sy = Math.sin(spot.angle) * radius * 0.5;
      ctx.beginPath();
      ctx.arc(sx, sy, spot.size, 0, Math.PI * 2);
      ctx.fillStyle = spot.color;
      ctx.fill();
    }
  }

  const shading = ctx.createRadialGradient(
    -radius * 0.3, -radius * 0.3, 0,
    radius * 0.2, radius * 0.2, radius * 1.2
  );
  shading.addColorStop(0, "rgba(255, 255, 255, 0.12)");
  shading.addColorStop(0.4, "rgba(255, 255, 255, 0.03)");
  shading.addColorStop(0.7, "rgba(0, 0, 0, 0.1)");
  shading.addColorStop(1, "rgba(0, 0, 0, 0.3)");
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = shading;
  ctx.fill();

  ctx.restore();

  if (planet.ringColor && planet.ringWidth && planet.ringTilt !== undefined) {
    ctx.save();
    ctx.translate(x, y);

    ctx.beginPath();
    ctx.ellipse(0, 0, radius + planet.ringWidth + 8, (radius + planet.ringWidth + 8) * planet.ringTilt, 0, 0, Math.PI * 2);
    ctx.strokeStyle = planet.ringColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 0, radius + planet.ringWidth + 3, (radius + planet.ringWidth + 3) * planet.ringTilt, 0, 0, Math.PI * 2);
    ctx.strokeStyle = planet.ringColor;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 0, radius + 5, (radius + 5) * planet.ringTilt, 0, 0, Math.PI * 2);
    ctx.strokeStyle = planet.ringColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
  }
}

interface CssStar {
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const planetsRef = useRef<Planet[]>([]);
  const animRef = useRef<number>(0);

  const cssStars = useMemo<CssStar[]>(() => {
    return Array.from({ length: 30 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5,
      color: Math.random() > 0.6
        ? `hsla(${220 + Math.random() * 60}, 80%, 85%, 0.9)`
        : "rgba(255, 255, 255, 0.9)",
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
      planetsRef.current = createPlanets(canvas!.width, canvas!.height);
    }
    resize();
    window.addEventListener("resize", resize);

    const starCount = 200;
    starsRef.current = Array.from({ length: starCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.3 + 0.05,
      opacity: Math.random() * 0.6 + 0.4,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.7 ? 220 + Math.random() * 60 : 0,
    }));

    let time = 0;
    function animate() {
      if (!ctx || !canvas) return;
      time += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const grd = ctx.createRadialGradient(
        canvas.width * 0.3, canvas.height * 0.4, 0,
        canvas.width * 0.3, canvas.height * 0.4, canvas.width * 0.8
      );
      grd.addColorStop(0, "rgba(20, 10, 50, 0.03)");
      grd.addColorStop(0.5, "rgba(10, 5, 30, 0.02)");
      grd.addColorStop(1, "transparent");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const star of starsRef.current) {
        star.y += star.speed;
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }

        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.4 + 0.6;
        const alpha = star.opacity * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);

        if (star.hue > 0) {
          ctx.fillStyle = `hsla(${star.hue}, 80%, 80%, ${alpha})`;
          ctx.shadowBlur = star.size * 4;
          ctx.shadowColor = `hsla(${star.hue}, 80%, 70%, ${alpha * 0.5})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.shadowBlur = star.size * 3;
          ctx.shadowColor = `rgba(255, 255, 255, ${alpha * 0.3})`;
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      }

      for (const planet of planetsRef.current) {
        planet.angle += planet.orbitSpeed;
        planet.rotation += planet.rotationSpeed;
        planet.x = planet.orbitCenterX + Math.cos(planet.angle) * planet.orbitRadius;
        planet.y = planet.orbitCenterY + Math.sin(planet.angle) * planet.orbitRadius * 0.4;
        drawPlanet(ctx, planet);
      }

      animRef.current = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        {cssStars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-twinkle"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              backgroundColor: star.color,
              boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
              "--twinkle-duration": `${star.duration}s`,
              "--twinkle-delay": `${star.delay}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>
    </>
  );
}
