const fs = require('fs');
const path = require('path');

const images = [
  { url: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200&q=80', name: 'hero-bg.jpg' },
  { url: 'https://images.unsplash.com/photo-1598256985444-245c1a700f13?w=800&q=80', name: 'clinic-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80', name: 'clinic-2.jpg' },
  { url: 'https://randomuser.me/api/portraits/women/44.jpg', name: 'doc-1.jpg' },
  { url: 'https://randomuser.me/api/portraits/men/32.jpg', name: 'doc-2.jpg' },
  { url: 'https://randomuser.me/api/portraits/women/68.jpg', name: 'doc-3.jpg' },
  { url: 'https://randomuser.me/api/portraits/men/46.jpg', name: 'doc-4.jpg' },
  { url: 'https://randomuser.me/api/portraits/women/24.jpg', name: 'doc-5.jpg' },
  { url: 'https://randomuser.me/api/portraits/men/22.jpg', name: 'doc-6.jpg' },
  { url: 'https://randomuser.me/api/portraits/women/90.jpg', name: 'testi-1.jpg' },
  { url: 'https://randomuser.me/api/portraits/men/91.jpg', name: 'testi-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80', name: 'teeth-after.jpg' },
  { url: 'https://images.unsplash.com/photo-1558231015-883a99256eb4?w=600&q=80', name: 'teeth-before.jpg' },
];

async function downloadImages() {
  for (const img of images) {
    try {
      console.log('Downloading ' + img.name);
      const res = await fetch(img.url);
      const buffer = await res.arrayBuffer();
      fs.writeFileSync(path.join('./public/assets/images', img.name), Buffer.from(buffer));
    } catch (e) {
      console.error('Failed to download ' + img.name, e);
    }
  }
}

downloadImages();
