export const promos = [
  {
    id: 1,
    title: 'Paket Keluarga',
    description: 'Scaling untuk keluarga, hemat 30%',
    priceNormal: 'Rp 1.000.000',
    pricePromo: 'Rp 700.000',
    type: 'bundle',
    badge: 'HOT',
    endDate: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days from now
  },
  {
    id: 2,
    title: 'Whitening + Konsultasi',
    description: 'Harga bundling spesial',
    priceNormal: 'Rp 2.000.000',
    pricePromo: 'Rp 1.500.000',
    type: 'discount',
    badge: 'Terbatas',
    endDate: new Date(new Date().getTime() + 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days from now
  },
  {
    id: 3,
    title: 'Pemeriksaan Gratis',
    description: 'Bebas biaya pemeriksaan untuk pasien baru member loyalty',
    priceNormal: 'Rp 150.000',
    pricePromo: 'Rp 0',
    type: 'free',
    badge: 'New Member',
    endDate: new Date(new Date().getTime() + 14 * 24 * 60 * 60 * 1000).toISOString() // 14 days
  }
];
