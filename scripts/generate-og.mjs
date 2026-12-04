// Generates the WhatsApp / social preview image (public/og.png, 1200x630). Run: node scripts/generate-og.mjs
import sharp from "sharp";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d58a"/><stop offset=".5" stop-color="#c49a45"/><stop offset="1" stop-color="#8f6a22"/></linearGradient>
<radialGradient id="h"><stop offset="0" stop-color="#f6d77a" stop-opacity=".5"/><stop offset="1" stop-color="#c49a45" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="630" fill="#FFF8EB"/><circle cx="600" cy="315" r="330" fill="url(#h)"/>
<rect x="24" y="24" width="1152" height="582" rx="18" fill="none" stroke="#C49A45" stroke-width="4"/>
<rect x="40" y="40" width="1120" height="550" rx="12" fill="none" stroke="#762C2C" stroke-width="1.5"/>
<g font-family="Noto Serif Devanagari, Nirmala UI, serif" text-anchor="middle">
<text x="600" y="130" font-size="40" fill="#762C2C">॥ श्री गणेशाय नमः ॥</text>
<text x="600" y="215" font-size="52" font-weight="bold" fill="#762C2C">शुभ नामकरण संस्कार</text>
<text x="600" y="395" font-size="170" font-weight="bold" letter-spacing="14" fill="url(#g)" stroke="#8f6a22" stroke-width="1.5">KRISHVI</text>
<text x="600" y="480" font-size="40" fill="#34513B">सोमवार, 7 दिसंबर 2026</text>
<text x="600" y="545" font-size="30" fill="#762C2C">RT Nagar, Bengaluru</text></g></svg>`;
await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile("public/og.png");
console.log("og.png written");
