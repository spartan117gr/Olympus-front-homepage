const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf-8');

const items = [
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#28a0f0]"></div> Arbitrum</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#e84142]"></div> Avax</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#11b09b]"></div> Aptos</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#0033ad]"></div> Cardano</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#0052ff]"></div> Base</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#f3ba2f]"></div> BSC</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#627eea]"></div> Ethereum</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#e5e5e5]"></div> Soneium</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#ff0000]"></div> MegaETH</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#3498db]"></div> Fluent</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#00c805]"></div> Robinhood Chain</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#9b59b6]"></div> LitVM</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#8338ec]"></div> Monad</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#ff9900]"></div> X Layer</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#14f195]"></div> Solana</div>',
    '<div class="flex items-center gap-2 w-[180px] shrink-0"><div class="w-2 h-2 rounded-full bg-[#0098ea]"></div> TON</div>'
];

// Combine two sets
const allItems = [...items, ...items].join('\n');

// We need to replace the content of `<div class="network-scroll-content ...">`
// Find the start and end of it
const startStr = '<div class="network-scroll-content flex items-center gap-8 px-4 font-label-mono text-[11px] text-on-surface-variant uppercase tracking-wider w-max">';

// Replace existing container with w-max added if not present
html = html.replace('<div class="network-scroll-content flex items-center gap-8 px-4 font-label-mono text-[11px] text-on-surface-variant uppercase tracking-wider">', startStr);

// Find the content to replace
const regex = /(<div class="network-scroll-content flex items-center gap-8 px-4 font-label-mono text-\[11px\] text-on-surface-variant uppercase tracking-wider w-max">)[\s\S]*?(<\/div>\s*<\/div>\s*<!-- Hero Section -->)/;
html = html.replace(regex, `$1\n${allItems}\n$2`);

fs.writeFileSync('index.html', html);
console.log("Updated index.html");
