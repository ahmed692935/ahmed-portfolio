import { useEffect, useRef } from "react";

export type ShapeName = "galaxy" | "sphere" | "helix" | "wave" | "code" | "hi";
type Point = [number, number, number];
type PointMaker = (index: number) => Point;

const rand = (n: number) => (Math.random() - 0.5) * n;

// Turns any text into a cloud of points
function textShape(text: string): PointMaker {
  const canvas = document.createElement("canvas");
  canvas.width = 400;
  canvas.height = 240;
  const g = canvas.getContext("2d");
  const points: [number, number][] = [];

  if (g) {
    g.font = "800 170px sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, 200, 120);
    const { data } = g.getImageData(0, 0, 400, 240);
    for (let y = 0; y < 240; y += 3) {
      for (let x = 0; x < 400; x += 3) {
        if (data[(y * 400 + x) * 4 + 3] > 128) {
          points.push([(x - 200) / 150, (y - 120) / 150]);
        }
      }
    }
  }

  return () => {
    const p = points[Math.floor(Math.random() * points.length)] ?? [0, 0];
    return [p[0], p[1], rand(0.2)];
  };
}

function buildShapes(count: number): Record<ShapeName, Point[]> {
  const fill = (make: PointMaker): Point[] =>
    Array.from({ length: count }, (_, i) => make(i));

  return {
    galaxy: fill((i) => {
      const r = Math.sqrt(i / count) * 1.35;
      const a = r * 4 + (i % 3) * 2.094 + rand(0.5);
      return [
        Math.cos(a) * r,
        Math.sin(a) * r * 0.35 + rand(0.25) * (1.4 - r),
        Math.sin(a) * r,
      ];
    }),
    sphere: fill((i) => {
      const y = 1 - (2 * i) / count;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    }),
    helix: fill((i) => {
      const t = (i / count) * 2 - 1;
      const a = t * 8 + (i % 2) * Math.PI;
      const k = i % 9 === 0 ? rand(2) : 1;
      return [Math.cos(a) * 0.55 * k, t * 1.3, Math.sin(a) * 0.55 * k];
    }),
    wave: fill((i) => {
      const cols = 50;
      const rows = Math.ceil(count / cols);
      const u = (i % cols) / (cols / 2) - 1;
      const v = Math.floor(i / cols) / (rows / 2) - 1;
      return [u * 1.6, Math.sin(u * 4) * Math.cos(v * 3) * 0.25, v];
    }),
    code: fill(textShape("</>")),
    hi: fill(textShape("hi!")),
  };
}

export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = window.innerWidth < 768 ? 700 : 1600;
    const shapes = buildShapes(count);
    const spread = still ? 1 : 3;
    const points = shapes.galaxy.map(
      ([x, y, z]): Point => [x * spread, y * spread, z * spread],
    );
    const mouse = { x: -999, y: -999 };

    let shape: ShapeName = "galaxy";
    let side = 0.68;
    let centre = 0.68;
    let width = 0;
    let height = 0;
    let time = 0;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const facing = shape === "code" || shape === "hi" || shape === "wave";
      const angle = facing ? Math.sin(time * 0.8) * 0.35 : time * 0.3;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const mobile = width < 768;
      const radius = Math.min(width, height) * (mobile ? 0.42 : 0.36);
      const goal = mobile ? 0.5 : side;
      centre += (goal - centre) * (still ? 1 : 0.03);
      const cx = width * centre;
      const cy = height * 0.5;
      const target = shapes[shape];

      for (let i = 0; i < count; i++) {
        const p = points[i];
        const q = target[i];
        const speed = still ? 1 : 0.025 + (i % 7) * 0.007;
        p[0] += (q[0] - p[0]) * speed;
        p[1] += (q[1] - p[1]) * speed;
        p[2] += (q[2] - p[2]) * speed;

        const x3 = p[0] * cos - p[2] * sin;
        const z3 = p[0] * sin + p[2] * cos;
        const depth = 2.8 / Math.max(0.6, 2.8 + z3);
        let x = cx + x3 * radius * depth;
        let y = cy + p[1] * radius * depth;

        // Push particles away from the cursor
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < 110) {
          x += (dx / distance) * (110 - distance) * 0.5;
          y += (dy / distance) * (110 - distance) * 0.5;
        }

        ctx.globalAlpha =
          Math.max(0.12, Math.min(1, depth - 0.4)) * (mobile ? 0.4 : 0.85);
        ctx.fillStyle = i % 6 ? "#8fb4ff" : "#ff7a45";
        const size = 1.8 * depth;
        ctx.fillRect(x, y, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    // The section crossing the middle of the screen picks the shape
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          shape = (el.dataset.shape as ShapeName | undefined) ?? "galaxy";
          side = Number(el.dataset.side ?? 0.5);
          if (still) draw();
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document
      .querySelectorAll<HTMLElement>("[data-shape]")
      .forEach((el) => observer.observe(el));

    const loop = () => {
      time += 0.016;
      draw();
      frame = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!still) {
      window.addEventListener("pointermove", onMove);
      loop();
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
