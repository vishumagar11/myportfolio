// Project a torus into a technical wireframe illustration.
function point(u, v) {
  const radius = 120 + 43 * Math.cos(v);
  const x = radius * Math.cos(u);
  const y = radius * Math.sin(u);
  const z = 43 * Math.sin(v);
  const tilt = 0.92;
  const py = y * Math.cos(tilt) - z * Math.sin(tilt);
  const pz = y * Math.sin(tilt) + z * Math.cos(tilt);
  const angle = -0.48;
  return [240 + x * Math.cos(angle) - py * Math.sin(angle), 210 + x * Math.sin(angle) + py * Math.cos(angle) - pz * 0.28];
}

function curve(getPoint) {
  return Array.from({ length: 101 }, (_, i) => {
    const [x, y] = getPoint(i / 100 * Math.PI * 2);
    return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ') + ' Z';
}

const rings = Array.from({ length: 42 }, (_, i) => curve(v => point(i / 42 * Math.PI * 2, v)));
const threads = Array.from({ length: 18 }, (_, i) => curve(u => point(u, i / 18 * Math.PI * 2)));

export default function ArchitectureVisual() {
  return (
    <div className="architecture-visual" aria-hidden="true">
      <div className="visual-top"><span>FIG. 01</span><span>SYS / 001</span></div>
      <svg className="torus" viewBox="0 0 480 420">
        <defs>
          <linearGradient id="wire" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#e4d5ff" />
            <stop offset=".42" stopColor="#a78bfa" />
            <stop offset="1" stopColor="#6541c7" />
          </linearGradient>
          <radialGradient id="halo">
            <stop stopColor="#8c62ff" stopOpacity=".32" />
            <stop offset="1" stopColor="#8c62ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="240" cy="215" rx="215" ry="185" fill="url(#halo)" />
        <g fill="none" stroke="url(#wire)" strokeWidth=".95">
          {threads.map((d, i) => <path key={'t' + i} d={d} opacity=".8" />)}
          {rings.map((d, i) => <path key={'r' + i} d={d} opacity=".8" />)}
        </g>
      </svg>
      <div className="visual-bottom"><span>◇ &nbsp; DISTRIBUTED SYSTEMS</span><span>✳</span></div>
    </div>
  );
}
