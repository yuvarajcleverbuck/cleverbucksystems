import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { LAND_ROWS, STEP, TOP } from './landDots';

type Vec = [number, number, number];
const RAD = Math.PI / 180;
const toVec = (lon: number, lat: number): Vec => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

const DOTS: Vec[] = LAND_ROWS.flatMap((row, r) => {
  const lat = TOP - r * STEP;
  const gap = STEP / Math.cos(lat * RAD);
  return row.split(' ').filter(Boolean).flatMap((run) => {
    const [from, to = from] = run.split('-').map((n) => parseInt(n, 36));
    return Array.from({ length: to - from + 1 }, (_, i) => toVec(-180 + (from + i) * gap, lat));
  });
});

const SALEM = toVec(78, 12);
const AMERICA = toVec(-98, 39);

// The shortest route between the two, lifted a little off the surface
const ARC: Vec[] = Array.from({ length: 81 }, (_, i) => {
  const t = i / 80;
  const angle = Math.acos(dot(AMERICA, SALEM));
  const a = Math.sin((1 - t) * angle) / Math.sin(angle);
  const b = Math.sin(t * angle) / Math.sin(angle);
  const lift = 1 + 0.14 * Math.sin(Math.PI * t);
  return [0, 1, 2].map((k) => (AMERICA[k] * a + SALEM[k] * b) * lift) as Vec;
});

/** Where the sun is overhead right now, near enough for shading. */
const sunAt = (now: Date) => {
  const day = (now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 1)) / 86400000;
  const hours = now.getUTCHours() + now.getUTCMinutes() / 60;
  return toVec(-(hours - 12) * 15, -23.4 * Math.cos((2 * Math.PI * (day + 10)) / 365));
};

const VIEWS = { both: null, america: -98, salem: 78 } as const;
type View = keyof typeof VIEWS;

const draw = (canvas: HTMLCanvasElement, centreLon: number, time: number) => {
  const size = canvas.clientWidth;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(size * ratio)) canvas.width = canvas.height = Math.round(size * ratio);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, size, size);

  const mid = size / 2;
  const radius = size * 0.42;
  const tilt = 38 * RAD;
  const spin = -centreLon * RAD;
  // turn the globe to the chosen longitude, then tip the north towards the viewer
  const view = ([x, y, z]: Vec): Vec => {
    const x1 = x * Math.cos(spin) + z * Math.sin(spin);
    const z1 = z * Math.cos(spin) - x * Math.sin(spin);
    return [x1, y * Math.cos(tilt) - z1 * Math.sin(tilt), y * Math.sin(tilt) + z1 * Math.cos(tilt)];
  };
  const at = ([x, y]: Vec): [number, number] => [mid + x * radius, mid - y * radius];

  const glow = ctx.createRadialGradient(mid, mid, radius * 0.9, mid, mid, radius * 1.18);
  glow.addColorStop(0, 'rgba(111,227,216,0.35)');
  glow.addColorStop(1, 'rgba(111,227,216,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  const sea = ctx.createRadialGradient(mid - radius * 0.4, mid - radius * 0.4, radius * 0.1, mid, mid, radius);
  sea.addColorStop(0, '#1C5563');
  sea.addColorStop(1, '#081C24');
  ctx.fillStyle = sea;
  ctx.beginPath();
  ctx.arc(mid, mid, radius, 0, Math.PI * 2);
  ctx.fill();

  const sun = sunAt(new Date());
  for (const point of DOTS) {
    const v = view(point);
    if (v[2] <= 0) continue;
    const day = dot(point, sun) > 0;
    ctx.globalAlpha = 0.25 + 0.75 * v[2];
    ctx.fillStyle = day ? '#8FF0E6' : '#4C9A9E';
    const [px, py] = at(v);
    ctx.beginPath();
    ctx.arc(px, py, Math.max(0.7, radius * 0.0075), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // hidden only where it passes behind the globe
  const seen = (v: Vec) => v[2] > 0 || Math.hypot(v[0], v[1]) > 1;
  const route = ARC.map(view);
  ctx.strokeStyle = '#FFD48A';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  route.forEach((v, i) => {
    if (i && seen(v) && seen(route[i - 1])) {
      ctx.moveTo(...at(route[i - 1]));
      ctx.lineTo(...at(v));
    }
  });
  ctx.stroke();

  // two lights, one travelling each way
  for (const phase of [(time / 3200) % 1, 1 - ((time / 3200 + 0.5) % 1)]) {
    const v = route[Math.round(phase * (route.length - 1))];
    if (!seen(v)) continue;
    ctx.shadowColor = '#FFD48A';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(...at(v), 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  for (const [point, label] of [[SALEM, 'Salem'], [AMERICA, 'North America']] as const) {
    const v = view(point);
    if (v[2] <= 0.05) continue;
    const [px, py] = at(v);
    const pulse = (time / 1600) % 1;
    ctx.strokeStyle = `rgba(255,212,138,${1 - pulse})`;
    ctx.beginPath();
    ctx.arc(px, py, 5 + pulse * 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFD48A';
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "700 13px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(8,28,36,0.85)';
    ctx.strokeText(label, px, py + 22);
    ctx.fillStyle = '#fff';
    ctx.fillText(label, px, py + 22);
    ctx.lineWidth = 2;
  }
};

const Clock: React.FC<{ now: Date; zone: string; place: string; note: string; active: boolean; onClick: () => void }> = ({ now, zone, place, note, active, onClick }) => {
  const time = now.toLocaleTimeString('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit' });
  const hour = Number(now.toLocaleTimeString('en-GB', { timeZone: zone, hour: '2-digit', hourCycle: 'h23' }).slice(0, 2));
  const day = hour >= 6 && hour < 18;
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`w-full rounded-2xl border p-4 text-left transition-colors ${active ? 'border-[#FFD48A] bg-white/10' : 'border-white/15 bg-white/5 hover:border-white/40'}`}>
      <span className="flex items-center justify-between gap-3 text-xs font-semibold text-white/70">
        {place}
        <span className="flex items-center gap-1.5">
          {day ? <Sun className="w-4 h-4 text-[#FFD48A]" aria-hidden="true" /> : <Moon className="w-4 h-4 text-[#8FF0E6]" aria-hidden="true" />}
          {day ? 'Daytime' : 'Night'}
        </span>
      </span>
      <span className="mt-1 block text-3xl font-bold tabular-nums text-white">{time}</span>
      <span className="mt-1 block text-xs text-white/70">{note}</span>
    </button>
  );
};

/** A turning globe with live day and night, linking Salem and North America. */
export const PresenceMap: React.FC = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const inView = useInView(canvas, { amount: 0.1 });
  const reduced = useReducedMotion();
  const [view, setView] = useState<View>('both');
  const [now, setNow] = useState(() => new Date());
  const lon = useRef(-11);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    if (reduced) {
      const still = () => draw(el, VIEWS[view] ?? -11, 0);
      still();
      window.addEventListener('resize', still);
      return () => window.removeEventListener('resize', still);
    }
    if (!inView) return;
    let frame = 0;
    const loop = (time: number) => {
      // left alone, it swings from one side of the link to the other
      const target = VIEWS[view] ?? -11 + 82 * Math.sin(time / 4200);
      lon.current += (target - lon.current) * 0.04;
      draw(el, lon.current, time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, view, now]);

  const pick = (next: View) => setView((current) => (current === next ? 'both' : next));

  return (
    <div className="mb-4 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F2C36] to-[#081C24] p-4 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <canvas ref={canvas} className="mx-auto block aspect-square w-full max-w-[30rem]" role="img" aria-label="Globe showing a link between the Salem operations center and North America, with current day and night" />
        </div>
        <div className="lg:col-span-5 space-y-3">
          <p className="text-2xl font-bold leading-snug text-white text-balance">24-Hour Support. Your Work Keeps Moving.</p>
          <p className="text-sm leading-relaxed text-white/80">Day or night, our Salem team supports clients across US and global time zones.</p>
          <Clock now={now} zone="America/New_York" place="North America · US Eastern" note="Where your request starts" active={view === 'america'} onClick={() => pick('america')} />
          <Clock now={now} zone="Asia/Kolkata" place="Salem, India" note="Our operations center" active={view === 'salem'} onClick={() => pick('salem')} />
          <p className="text-[11px] text-white/60">Live local times and daylight. Tap a clock to turn the globe there. Markers show regions, not exact office locations.</p>
        </div>
      </div>
    </div>
  );
};
