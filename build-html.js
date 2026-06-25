import fs from 'fs';

const css = fs.readFileSync('tailwind.min.css', 'utf-8');
const js = fs.readFileSync('out.min.js', 'utf-8');

const html = `<!doctype html>
<html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Shivalik Consumers | Global Agricultural Excellence & Next-Gen Supply Chain</title>
    <meta name="description" content="Shivalik Consumers is a world-class agricultural enterprise combining farmer empowerment, sustainable farming, precision processing, and international supply chain logistics." />
    <style>
${css}
    </style>
  </head>
  <body class="bg-[#04120a] text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-emerald-500 selection:text-black">
    <div id="root"></div>
    <script>
${js}
    </script>
  </body>
</html>`;

fs.writeFileSync('shivalik-consumers.html', html, 'utf-8');
console.log('Successfully created shivalik-consumers.html (' + Math.round(html.length / 1024) + ' KB)');
