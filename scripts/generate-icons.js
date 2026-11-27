const fs = require('fs');
const path = require('path');

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, '..', 'public', 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// SVG icon template
const createSVGIcon = (size) => {
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" fill="#166534"/>
  <circle cx="${size/2}" cy="${size/2}" r="${size/3}" fill="#ffffff" opacity="0.2"/>
  <path d="M ${size/2 - size/8} ${size/2} Q ${size/2} ${size/2 - size/6}, ${size/2 + size/8} ${size/2}" stroke="#ffffff" stroke-width="${size/40}" fill="none"/>
  <circle cx="${size/2}" cy="${size/2 - size/8}" r="${size/20}" fill="#ffffff"/>
  <text x="50%" y="75%" font-family="Arial, sans-serif" font-size="${size/8}" font-weight="bold" fill="#ffffff" text-anchor="middle">SPGC</text>
</svg>`;
};

// Icon sizes to generate
const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

// Generate SVG icons for each size
sizes.forEach(size => {
  const svgContent = createSVGIcon(size);
  const filename = `icon-${size}x${size}.svg`;
  const filepath = path.join(iconsDir, filename);
  
  fs.writeFileSync(filepath, svgContent);
  console.log(`Generated: ${filename}`);
});

console.log('\nIcon generation complete!');
console.log('\nNote: For production, convert SVG icons to PNG using an image editing tool or online converter.');
console.log('You can use: https://convertio.co/svg-png/ or similar services.');
