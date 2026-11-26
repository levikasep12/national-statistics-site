// Charts: small, dependency-free SVG chart builders. Every chart is drawn
// from the numbers passed in — no images, no network, no library.

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(values) {
  const m = Math.max(...values.map((v) => Math.abs(v)));
  if (m <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(m));
  return Math.ceil(m / pow) * pow;
}

// Vertical bar chart. `points` is [{label, value}]; `unit` is shown on the axis.
export function barChart(points, { width = 640, height = 260, unit = '%', color = '#0f766e', negColor = '#b45309', decimals = 2 } = {}) {
  const padL = 46, padR = 10, padT = 14, padB = 28;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const max = niceMax(points.map((p) => p.value));
  const min = Math.min(0, ...points.map((p) => p.value));
  const span = max - min;
  const y = (v) => padT + ((max - v) / span) * innerH;
  const zeroY = y(0);
  const slot = innerW / points.length;
  const barW = Math.min(44, slot * 0.62);
  let bars = '';
  for (let i = 0; i < points.length; i += 1) {
    const p = points[i];
    const cx = padL + slot * i + slot / 2;
    const top = Math.min(zeroY, y(p.value));
    const h = Math.max(1, Math.abs(zeroY - y(p.value)));
    const fill = p.value < 0 ? negColor : color;
    bars += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"><title>${esc(p.label)}: ${p.value.toFixed(decimals)}${unit}</title></rect>`;
    bars += `<text x="${cx.toFixed(1)}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#334155">${p.value.toFixed(decimals)}</text>`;
    bars += `<text x="${cx.toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="#64748b">${esc(p.label)}</text>`;
  }
  const grid = [0, max / 2, max].filter((v, i, a) => a.indexOf(v) === i).map((v) => {
    const gy = y(v);
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#94a3b8">${v}${unit}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" xmlns="http://www.w3.org/2000/svg">${grid}<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" stroke="#94a3b8" stroke-width="1"/>${bars}</svg>`;
}

// Line chart with area fill and dots. `points` is [{label, value}].
export function lineChart(points, { width = 640, height = 260, unit = '', color = '#0f766e', decimals = 1 } = {}) {
  const padL = 46, padR = 14, padT = 16, padB = 28;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = points.map((p) => p.value);
  const max = niceMax(values);
  const min = Math.min(0, ...values);
  const span = max - min;
  const x = (i) => padL + (i / (points.length - 1)) * innerW;
  const y = (v) => padT + ((max - v) / span) * innerH;
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${(padT + innerH).toFixed(1)} L${x(0).toFixed(1)},${(padT + innerH).toFixed(1)} Z`;
  const dots = points.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="3.5" fill="#ffffff" stroke="${color}" stroke-width="2"><title>${esc(p.label)}: ${p.value.toFixed(decimals)}${unit}</title></circle>`).join('');
  const labels = points.map((p, i) => `<text x="${x(i).toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="#64748b">${esc(p.label)}</text>`).join('');
  const last = points[points.length - 1];
  const grid = [min, (min + max) / 2, max].filter((v, i, a) => a.indexOf(v) === i).map((v) => {
    const gy = y(v);
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#94a3b8">${v}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart" xmlns="http://www.w3.org/2000/svg">${grid}<path d="${area}" fill="${color}" opacity="0.12"/><path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labels}<text x="${x(points.length - 1).toFixed(1)}" y="${(y(last.value) - 10).toFixed(1)}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${last.value.toFixed(decimals)}${unit}</text></svg>`;
}

// Horizontal bars with value labels. `rows` is [{label, value, note?}].
export function hbarChart(rows, { width = 640, unit = '%', color = '#0f766e', decimals = 1, barH = 26 } = {}) {
  const labelW = 150;
  const valueW = 56;
  const height = rows.length * (barH + 10) + 8;
  const max = niceMax(rows.map((r) => r.value));
  const body = rows.map((r, i) => {
    const y = 8 + i * (barH + 10);
    const w = Math.max(2, ((width - labelW - valueW - 16) * r.value) / max);
    return `<text x="0" y="${(y + barH / 2 + 4).toFixed(1)}" font-size="12" fill="#334155">${esc(r.label)}</text>`
      + `<rect x="${labelW}" y="${y}" width="${w.toFixed(1)}" height="${barH}" rx="4" fill="${color}"><title>${esc(r.label)}: ${r.value.toFixed(decimals)}${unit}</title></rect>`
      + `<text x="${(labelW + w + 8).toFixed(1)}" y="${(y + barH / 2 + 4).toFixed(1)}" font-size="12" font-weight="700" fill="#0f172a">${r.value.toFixed(decimals)}${unit}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Horizontal bar chart" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

// Donut chart with a centre label. `parts` is [{label, value, color}].
export function donutChart(parts, { size = 220, thickness = 34, centre = '' } = {}) {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let offset = 0;
  const arcs = parts.map((p) => {
    const frac = p.value / total;
    const dash = `${(frac * c - 2).toFixed(1)} ${(c - frac * c + 2).toFixed(1)}`;
    const el = `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${p.color}" stroke-width="${thickness}" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset * c).toFixed(1)}"><title>${esc(p.label)}: ${p.value}%</title></circle>`;
    offset += frac;
    return el;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(-90 ${size / 2} ${size / 2})">${arcs}</g><text x="50%" y="47%" text-anchor="middle" font-size="26" font-weight="800" fill="#0f172a">${esc(centre)}</text><text x="50%" y="60%" text-anchor="middle" font-size="11" fill="#64748b">of population</text></svg>`;
}
