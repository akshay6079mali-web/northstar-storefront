import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const products = JSON.parse(readFileSync('src/services/mock/data/products.json', 'utf8'));
const outDir = 'public/images/products';
mkdirSync(outDir, { recursive: true });

const palettes = {
  lighting: {
    bg: '#f0ece4',
    form: '#d9c7a8',
    shade: '#f7f2e8',
    accent: '#9a7b4f',
    line: '#4c4336',
  },
  furniture: {
    bg: '#ebe9e2',
    form: '#c2a27b',
    shade: '#8b6844',
    accent: '#544535',
    line: '#3c3025',
  },
  tableware: {
    bg: '#eef0eb',
    form: '#cbd3c7',
    shade: '#e1e5dd',
    accent: '#748377',
    line: '#3f4a42',
  },
  textiles: {
    bg: '#f0ede8',
    form: '#c9c0b2',
    shade: '#ded6ca',
    accent: '#8c8274',
    line: '#473f36',
  },
  objects: {
    bg: '#f2ece7',
    form: '#c89073',
    shade: '#e2b69e',
    accent: '#79513d',
    line: '#46352c',
  },
  stationery: {
    bg: '#eceee9',
    form: '#879388',
    shade: '#b9c0b7',
    accent: '#4e5d51',
    line: '#333b34',
  },
};

const scene = (category, index) => {
  const scenes = {
    lighting: [
      `<path d="M400 310h230" stroke="var(--line)" stroke-width="16" stroke-linecap="round"/><path d="M515 318v230" stroke="var(--line)" stroke-width="10"/><path d="M438 300c0-72 34-112 77-112s77 40 77 112z" fill="var(--shade)" stroke="var(--line)" stroke-width="5"/><ellipse cx="515" cy="552" rx="108" ry="24" fill="var(--form)" opacity=".55"/>`,
      `<circle cx="400" cy="300" r="150" fill="none" stroke="var(--line)" stroke-width="28"/><path d="M400 150v-70" stroke="var(--line)" stroke-width="10"/><circle cx="400" cy="300" r="45" fill="var(--shade)"/>`,
      `<path d="M400 250c0-85 55-120 120-120s120 35 120 120" fill="none" stroke="var(--line)" stroke-width="8"/><path d="M520 250h120" stroke="var(--line)" stroke-width="8"/><path d="M400 250v255" stroke="var(--line)" stroke-width="14"/><path d="M318 520h164" stroke="var(--line)" stroke-width="14" stroke-linecap="round"/><path d="M450 265h140l-35-95H485z" fill="var(--shade)" opacity=".7"/>`,
      `<circle cx="400" cy="350" r="135" fill="var(--shade)"/><circle cx="400" cy="350" r="82" fill="var(--form)"/><path d="M400 485v95c0 50 35 80 85 90" stroke="var(--line)" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M330 720h140" stroke="var(--line)" stroke-width="8" opacity=".4"/>`,
    ],
    furniture: [
      `<rect x="245" y="300" width="330" height="42" rx="18" fill="var(--form)"/><path d="M295 340v260M525 340v260" stroke="var(--line)" stroke-width="14" stroke-linecap="round"/><path d="M275 480h270" stroke="var(--line)" stroke-width="7" opacity=".4"/>`,
      `<path d="M275 450c0-80 45-180 125-180s120 55 120 150l-35 190h-85l-15-150-20 150h-75z" fill="var(--form)"/><path d="M315 280c40-50 120-65 165-25" stroke="var(--line)" stroke-width="8" fill="none" opacity=".5"/><path d="M300 510l-50 180M440 510l50 180" stroke="var(--line)" stroke-width="14" stroke-linecap="round" opacity=".8"/>`,
      `<path d="M270 310h340M252 560h396" stroke="var(--line)" stroke-width="16"/><path d="M290 315v245M560 315v245" stroke="var(--line)" stroke-width="7" opacity=".55"/><rect x="340" y="230" width="41" height="70" rx="4" fill="var(--shade)"/><circle cx="460" cy="255" r="38" fill="var(--form)"/>`,
      `<path d="M310 380c0-45 40-80 90-80s90 35 90 80v150c0 45-40 80-90 80s-90-35-90-80z" fill="var(--form)"/><ellipse cx="400" cy="380" rx="90" ry="28" fill="var(--shade)"/><path d="M340 600l-25 115M460 600l25 115" stroke="var(--line)" stroke-width="12" stroke-linecap="round"/>`,
    ],
    tableware: [
      `<circle cx="400" cy="400" r="190" fill="var(--shade)"/><circle cx="400" cy="400" r="125" fill="var(--bg)" stroke="var(--line)" stroke-width="4"/><circle cx="400" cy="400" r="65" fill="var(--form)"/><path d="M300 660h200c0 50-40 75-100 75s-100-25-100-75z" fill="var(--form)"/><path d="M300 660h200" stroke="var(--line)" stroke-width="6"/>`,
      `<path d="M330 300h140l-16 315c-2 30-106 30-108 0z" fill="var(--shade)" stroke="var(--line)" stroke-width="5"/><path d="M348 288h104v45H348z" fill="var(--form)"/><path d="M360 560h80" stroke="var(--line)" stroke-width="4" opacity=".35"/><ellipse cx="400" cy="650" rx="113" ry="19" fill="var(--form)" opacity=".5"/>`,
      `<ellipse cx="400" cy="430" rx="220" ry="80" fill="var(--form)"/><path d="M180 430c0 100 98 155 220 155s220-55 220-155" fill="none" stroke="var(--line)" stroke-width="5" opacity=".35"/><ellipse cx="400" cy="430" rx="168" ry="52" fill="var(--bg)"/><ellipse cx="400" cy="430" rx="118" ry="29" fill="var(--shade)"/>`,
      `<g transform="rotate(-8 400 420)"><path d="M350 250h62v310h-62z" fill="var(--shade)"/><path d="M350 250c0-30 62-30 62 0z" fill="var(--form)"/><path d="M438 260h48v300h-48z" fill="var(--form)"/></g><g transform="rotate(6 500 420)" opacity=".7"><path d="M500 280h44v280h-44z" fill="var(--shade)"/></g>`,
    ],
    textiles: [
      `<path d="M260 300c40-20 80-20 120 0s80 20 120 0 80-20 120 0v340c-40-20-80-20-120 0s-80 20-120 0-80-20-120 0z" fill="var(--shade)"/><path d="M290 350c35-15 70-15 105 0s70 15 105 0" fill="none" stroke="var(--line)" stroke-width="4" opacity=".35"/><path d="M290 390c35-15 70-15 105 0s70 15 105 0" fill="none" stroke="var(--line)" stroke-width="4" opacity=".35"/><path d="M290 430c35-15 70-15 105 0s70 15 105 0" fill="none" stroke="var(--line)" stroke-width="4" opacity=".35"/>`,
      `<rect x="240" y="270" width="320" height="360" rx="28" fill="var(--shade)"/><path d="M240 380h320" stroke="var(--line)" stroke-width="3" opacity=".28"/><path d="M240 460h320" stroke="var(--line)" stroke-width="3" opacity=".28"/><rect x="280" y="220" width="240" height="90" rx="20" fill="var(--form)"/><path d="M360 220v90M440 220v90" stroke="var(--bg)" stroke-width="10" opacity=".6"/>`,
      `<path d="M310 330c0-55 40-100 90-100s90 45 90 100v150c0 55-40 100-90 100s-90-45-90-100z" fill="var(--shade)"/><path d="M400 235c-50 0-65 55-25 75s55 55 25 75-55 55 0 75" fill="none" stroke="var(--line)" stroke-width="4" opacity=".35"/><path d="M325 610h150" stroke="var(--line)" stroke-width="14" stroke-linecap="round" opacity=".25"/>`,
      `<rect x="245" y="255" width="310" height="335" rx="20" fill="var(--shade)"/><path d="M285 295h230M285 345h230M285 395h230M285 445h230" stroke="var(--line)" stroke-width="8" opacity=".18"/><path d="M285 505h160" stroke="var(--form)" stroke-width="18" stroke-linecap="round"/><ellipse cx="400" cy="640" rx="150" ry="24" fill="var(--form)" opacity=".45"/>`,
    ],
    objects: [
      `<path d="M325 330c0-50 30-80 75-80s75 30 75 80v210c0 60-30 100-75 100s-75-40-75-100z" fill="var(--form)"/><path d="M360 250c0-35 80-35 80 0v40h-80z" fill="var(--shade)"/><path d="M355 465c35-12 55-8 90 3" stroke="var(--line)" stroke-width="4" opacity=".25" fill="none"/><ellipse cx="400" cy="650" rx="125" ry="25" fill="var(--accent)" opacity=".2"/>`,
      `<path d="M320 390h160l-18 180c-3 28-121 28-124 0z" fill="var(--form)"/><path d="M320 390h160v25H320z" fill="var(--shade)"/><path d="M400 390V300c0-25 20-30 40-40" stroke="var(--line)" stroke-width="5" fill="none" opacity=".4"/><path d="M400 300c16-22 35-22 46-10" fill="none" stroke="var(--line)" stroke-width="5" opacity=".4"/><ellipse cx="400" cy="588" rx="92" ry="20" fill="var(--bg)" opacity=".7"/>`,
      `<rect x="270" y="355" width="260" height="165" rx="18" fill="var(--form)"/><path d="M400 355v165" stroke="var(--bg)" stroke-width="8"/><rect x="300" y="300" width="20" height="140" rx="10" fill="var(--line)" opacity=".55"/><rect x="340" y="270" width="20" height="170" rx="10" fill="var(--accent)" opacity=".6"/><path d="M285 540h230" stroke="var(--line)" stroke-width="10" stroke-linecap="round" opacity=".35"/>`,
      `<path d="M285 360h230l-20 240c-4 40-180 40-190 0z" fill="var(--shade)"/><path d="M285 360h230" stroke="var(--line)" stroke-width="5"/><path d="M330 360c0-50 30-80 70-80s70 30 70 80" stroke="var(--line)" stroke-width="8" fill="none"/><path d="M335 445h130M335 485h130M335 525h130" stroke="var(--line)" stroke-width="3" opacity=".2"/>`,
    ],
    stationery: [
      `<rect x="270" y="285" width="260" height="350" rx="12" fill="var(--form)"/><rect x="290" y="285" width="22" height="350" fill="var(--shade)"/><path d="M350 355h135M350 390h135M350 425h95" stroke="var(--bg)" stroke-width="6" opacity=".55"/><path d="M395 285v350" stroke="var(--line)" stroke-width="2" opacity=".15"/><path d="M450 285v350" stroke="var(--line)" stroke-width="2" opacity=".15"/>`,
      `<g transform="rotate(-12 400 400)"><rect x="342" y="240" width="42" height="340" rx="21" fill="var(--form)"/><path d="M342 520h42l-21 55z" fill="var(--shade)"/><path d="M384 340h12" stroke="var(--bg)" stroke-width="5"/></g><g transform="rotate(12 470 400)" opacity=".65"><rect x="472" y="260" width="42" height="320" rx="21" fill="var(--accent)"/><path d="M472 520h42l-21 55z" fill="var(--shade)"/></g>`,
      `<rect x="265" y="300" width="270" height="300" rx="10" fill="var(--shade)"/><rect x="295" y="330" width="210" height="130" fill="var(--bg)"/><path d="M315 365h170M315 395h130" stroke="var(--line)" stroke-width="5" opacity=".3"/><path d="M295 490h210M295 520h150" stroke="var(--line)" stroke-width="5" opacity=".25"/><path d="M265 600h270" stroke="var(--form)" stroke-width="16"/>`,
      `<path d="M260 330h280v260H260z" fill="var(--form)"/><path d="M260 330h280" stroke="var(--line)" stroke-width="14"/><rect x="345" y="360" width="110" height="45" fill="var(--shade)"/><path d="M380 380h40" stroke="var(--line)" stroke-width="6" opacity=".5"/><path d="M300 590h200" stroke="var(--line)" stroke-width="8" opacity=".25" stroke-linecap="round"/>`,
    ],
  };
  return scenes[category][index % 4];
};

for (const [index, product] of products.entries()) {
  const palette = palettes[product.categorySlug] ?? palettes.objects;
  const categoryIndex = products
    .filter((p) => p.categorySlug === product.categorySlug)
    .indexOf(product);
  const art = scene(product.categorySlug, categoryIndex);
  const names = ['', '-alt', '-detail'];

  for (let variant = 0; variant < 3; variant += 1) {
    const bg = variant === 2 ? palette.form : palette.bg;
    const scale = variant === 2 ? 1.35 : 1;
    const offsetY = variant === 2 ? -50 : 0;
    const accentShape =
      variant === 1
        ? `<circle cx="${index % 2 === 0 ? 620 : 190}" cy="${index % 3 === 0 ? 220 : 700}" r="120" fill="${palette.shade}" opacity=".4"/>`
        : '';
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800" role="img" aria-label="${product.name} product illustration">
  <title>${product.name}</title>
  <rect width="800" height="800" fill="${bg}"/>
  ${accentShape}
  <g transform="translate(${400 - 400 * scale} ${400 + offsetY - 400 * scale}) scale(${scale})">
    ${art}
  </g>
  <rect x="30" y="30" width="740" height="740" fill="none" stroke="${palette.line}" stroke-opacity=".08"/>
</svg>`
        .replace(/var\(--line\)/g, palette.line)
        .replace(/var\(--form\)/g, palette.form)
        .replace(/var\(--shade\)/g, palette.shade)
        .replace(/var\(--accent\)/g, palette.accent)
        .replace(/var\(--bg\)/g, palette.bg);
    writeFileSync(join(outDir, `${product.slug}${names[variant]}.svg`), svg);
  }
}

console.log(`Generated ${products.length * 3} product illustrations in ${outDir}`);
