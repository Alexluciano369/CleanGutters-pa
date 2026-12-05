import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

process.env.NODE_ENV = 'production';
const serverEntry = pathToFileURL(join(process.cwd(), 'dist-server', 'entry-server.js')).href;
const { render } = await import(serverEntry);

const routes = [
  {
    path: '/',
    file: 'index.html',
    ssr: true,
    title: 'Gutter Guard Installation Eastern PA | CleanGutters Lighting',
    description: 'Owner-installed stainless-steel micro-mesh gutter guards across 13 Eastern Pennsylvania counties. Lifetime transferable warranty and free estimate.',
  },
  {
    path: '/gutter-services',
    file: 'gutter-services.html',
    ssr: true,
    title: 'Gutter Services Eastern PA | Cleaning, Repair & Installation',
    description: 'Gutter cleaning, repair, downspouts, replacement and gutter guards across 13 Eastern Pennsylvania counties. Free inspection and estimate.',
    h1: 'One Local Company for Any Gutter Problem in Eastern Pennsylvania',
    intro: 'Cleaning, leaks, sagging gutters, downspouts, seamless replacement and permanent micro-mesh guards. Alex inspects the whole system and explains the right fix without pressure.',
    service: 'All Gutter Services',
  },
  {
    path: '/gutter-cleaning',
    file: 'gutter-cleaning.html',
    ssr: true,
    title: 'Gutter Cleaning Eastern PA | Free Gutter-System Inspection',
    description: 'Professional gutter cleaning and a full gutter-system inspection across Eastern Pennsylvania. No advertised gimmick price, no pressure and no obligation.',
    h1: 'Gutter Cleaning and Inspection Across Eastern Pennsylvania',
    intro: 'We clear gutters and downspouts, then inspect for leaks, loose sections, poor drainage and repeat-clog risks. No advertised cleaning-price gimmick.',
    service: 'Gutter Cleaning and Inspection',
  },
  {
    path: '/gutter-repair',
    file: 'gutter-repair.html',
    ssr: true,
    title: 'Gutter Repair & Downspouts Eastern PA | CleanGutters Lighting',
    description: 'Fix leaking, sagging or overflowing gutters and damaged downspouts across Eastern Pennsylvania. Full-system inspection and free estimate.',
    h1: 'Gutter Repair and Downspout Service Across Eastern Pennsylvania',
    intro: 'We find and fix leaks, failed seams, poor pitch, loose gutters, damaged downspouts and drainage problems at the source.',
    service: 'Gutter Repair and Downspouts',
  },
  {
    path: '/gutter-installation',
    file: 'gutter-installation.html',
    ssr: true,
    title: 'Seamless Gutter Installation Eastern PA | CleanGutters Lighting',
    description: 'Custom seamless gutter installation and replacement across Eastern Pennsylvania. Proper pitch, downspout placement and free estimate.',
    h1: 'Seamless Gutter Installation Across Eastern Pennsylvania',
    intro: 'Custom seamless gutters measured for your home, set to the correct pitch and paired with downspouts that move water away from the foundation.',
    service: 'Gutter Installation and Replacement',
  },
  {
    path: '/privacy',
    file: 'privacy.html',
    ssr: false,
    title: 'Privacy Policy | CleanGutters Lighting',
    description: 'Privacy policy for CleanGutters Lighting and cleangutters-pa.com.',
    h1: 'Privacy Policy',
    intro: 'How CleanGutters Lighting handles information submitted through this website.',
  },
  {
    path: '/terms',
    file: 'terms.html',
    ssr: false,
    title: 'Terms of Service | CleanGutters Lighting',
    description: 'Terms of service for CleanGutters Lighting and cleangutters-pa.com.',
    h1: 'Terms of Service',
    intro: 'Terms governing the use of this website and estimate requests.',
  },
];

const counties = ['Berks','Bucks','Carbon','Chester','Delaware','Lancaster','Lehigh','Monroe','Montgomery','Northampton','Philadelphia','Pike','Schuylkill'];
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const template = await readFile(join('dist', 'index.html'), 'utf8');

function applyMeta(html, route) {
  const canonical = route.path === '/'
    ? 'https://cleangutters-pa.com/'
    : `https://cleangutters-pa.com${route.path}`;
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
    .replace(/<meta name="title" content="[^"]*"\s*\/?>/, `<meta name="title" content="${escapeHtml(route.title)}" />`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(route.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(route.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(route.description)}" />`);
}

function replaceRoot(html, inner, prerendered) {
  const match = html.match(/<div id="root">[\s\S]*?<\/div>/);
  if (!match) {
    throw new Error('Could not find #root in dist/index.html');
  }
  const attrs = prerendered ? ' id="root" data-prerendered="true"' : ' id="root"';
  const root = `<div${attrs}>${inner}</div>`;
  return html.replace(match[0], () => root);
}

function optimizeDelivery(html) {
  html = html.replace(/<link rel="modulepreload"[^>]*>\s*/g, '');
  const scriptMatch = html.match(/<script type="module"[^>]*><\/script>\s*/);
  if (!scriptMatch) {
    throw new Error('Could not find the module script in dist/index.html');
  }
  html = html.replace(scriptMatch[0], '');
  const script = scriptMatch[0]
    .trim()
    .replace('<script type="module"', '<script type="module" fetchpriority="low"');
  return html.replace('</body>', `    ${script}\n  </body>`);
}

function fallback(route) {
  return `<main style="font-family:Arial,sans-serif;max-width:760px;margin:0 auto;padding:40px 20px;color:#0f172a;line-height:1.6"><p style="font-weight:700;color:#047857">CleanGutters Lighting · Serving Eastern Pennsylvania</p><h1>${escapeHtml(route.h1)}</h1><p>${escapeHtml(route.intro)}</p><p><strong>Request your free estimate:</strong> <a href="tel:+12154691244">Call (215) 469-1244</a>. No obligation and no spam.</p></main>`;
}

for (const route of routes) {
  let html = applyMeta(template, route);
  const inner = route.ssr ? render(route.path) : fallback(route);
  html = optimizeDelivery(replaceRoot(html, inner, route.ssr));

  if (route.service) {
    const canonical = `https://cleangutters-pa.com${route.path}`;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: route.service,
      description: route.description,
      url: canonical,
      provider: {
        '@type': 'HomeAndConstructionBusiness',
        name: 'CleanGutters Lighting',
        telephone: '+12154691244',
        url: 'https://cleangutters-pa.com/',
      },
      areaServed: counties.map((county) => ({ '@type': 'AdministrativeArea', name: `${county} County, Pennsylvania` })),
    };
    html = html.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(schema)}</script>\n  </head>`);
  }

  if (route.path === '/') {
    const required = [
      'Gutter Guards for Eastern Pennsylvania Homes',
      'id="estimate-name"',
      'id="estimate-phone"',
      'tel:+12154691244',
      '(215) 469-1244',
      '$250 Off Gutter Guard Installation',
      '10% off for seniors and military',
      'Call Now',
      'Free Estimate',
      'hero-mobile.webp',
      'SENIORS SAVE 10%',
      "gtag('config', 'AW-18146670851/OnzICJfTuoAdEIPygM1D', { 'phone_conversion_number': '(215) 469-1244' });",
    ];
    for (const needle of required) {
      if (!html.includes(needle)) {
        throw new Error(`Prerendered homepage is missing: ${needle}`);
      }
    }
  }

  await writeFile(join('dist', route.file), html);
  console.log(`prerendered ${route.path} -> dist/${route.file} (${html.length} bytes, ssr=${route.ssr})`);
}
