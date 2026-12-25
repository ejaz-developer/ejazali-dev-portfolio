// Orthographic trefoil. Sweep a ring along the curve, then paint back to front.
import sharp from "sharp";
const { sin, cos, PI } = Math;
function point(i, j) {
  const t = (i * 2 * PI) / 198,
    a = (j * 2 * PI) / 40;
  const x = sin(t) + 2 * sin(2 * t),
    y = cos(t) - 2 * cos(2 * t),
    z = -sin(3 * t);
  const dx = cos(t) + 4 * cos(2 * t),
    dy = -sin(t) + 4 * sin(2 * t),
    dz = -3 * cos(3 * t);
  const h = Math.hypot(dx, dy),
    l = Math.hypot(h, dz);
  const u = x + 0.72 * ((cos(a) * dy) / h + (sin(a) * dx * dz) / h / l);
  const v = y + 0.72 * ((-cos(a) * dx) / h + (sin(a) * dy * dz) / h / l);
  return [218 + 60 * u, 247 + 60 * v, z - (0.72 * sin(a) * h) / l];
}
const faces = [];
for (let i = 0; i < 198; i++)
  for (let j = 0; j < 40; j++) {
    const corners = [
      point(i, j),
      point(i + 1, j),
      point(i + 1, j + 1),
      point(i, j + 1),
    ];
    const depth = corners.reduce((s, p) => s + p[2] / 4, 0);
    const light = (depth + 1.8) / 3.6;
    const color = [32 + 105 * light, 95 + 170 * light, 87 + 143 * light].map(
      Math.round,
    );
    const points = corners
      .map(([x, y]) => x.toFixed(2) + "," + y.toFixed(2))
      .join(" ");
    faces.push({
      depth,
      svg: '<polygon points="' + points + '" stroke="rgb(' + color + ')" />',
    });
  }
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 480 480"><g fill="#0b1515" stroke-linejoin="round" stroke-width=".78" transform="rotate(-17 240 240)">' +
  faces
    .sort((a, b) => a.depth - b.depth)
    .map((f) => f.svg)
    .join("") +
  "</g></svg>";
await sharp(Buffer.from(svg)).webp({ quality: 96 }).toFile("public/mesh.webp");

const shareText =
  Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#0c1011"/>
<g fill="#f4f6f6" font-family="DejaVu Sans" font-weight="bold">
<text x="156" y="118" font-size="34">Ejaz Ali</text>
<text x="75" y="325" font-size="94" letter-spacing="-6">Full-stack</text>
<text x="75" y="425" font-size="94" letter-spacing="-6">developer<tspan fill="#77efd1">.</tspan></text>
<text x="80" y="533" font-size="26" font-weight="normal" fill="#adb7b9">Websites, apps and AI integrations</text>
</g></svg>`);
await sharp(shareText)
  .composite([
    {
      input: await sharp("public/favicon.svg").resize(62).png().toBuffer(),
      left: 80,
      top: 86,
    },
    {
      input: await sharp("public/mesh.webp").resize(510).png().toBuffer(),
      left: 640,
      top: 60,
    },
  ])
  .png()
  .toFile("public/og-default.png");
