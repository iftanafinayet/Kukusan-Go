export interface Task {
  id: string;
  title: string;
  description: string;
  location: string;
  budget: number;
  requesterName: string;
  timePosted: Date;
  status: 'open' | 'accepted' | 'completed';
}

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Angkat Galon Lantai 3',
    description: 'Tolong angkatkan galon air mineral ke lantai 3 kos-kosan. Tidak ada lift, tangga agak curam. Galon sudah di bawah.',
    location: 'Gang H. Amat',
    budget: 15000,
    requesterName: 'Ibu Sari',
    timePosted: new Date('2026-03-05T10:30:00'),
    status: 'open'
  },
  {
    id: '2',
    title: 'Jemput Paket di Indomaret',
    description: 'Paket sudah ready di Indomaret Kutek. Tolong ambil dan antarkan ke Gang H. Amat no. 12. Ada 2 paket ukuran sedang.',
    location: 'Kutek',
    budget: 20000,
    requesterName: 'Andi Pratama',
    timePosted: new Date('2026-03-05T09:15:00'),
    status: 'open'
  },
  {
    id: '3',
    title: 'Fotokopi Skripsi 3 Rangkap',
    description: 'Fotokopi skripsi 120 halaman sebanyak 3 rangkap. File PDF sudah ada di flashdisk. Fotokopi di tempat biasa dekat kampus.',
    location: 'Kukel',
    budget: 50000,
    requesterName: 'Maya Kusuma',
    timePosted: new Date('2026-03-05T08:00:00'),
    status: 'open'
  },
  {
    id: '4',
    title: 'Beli Makan Siang di Warteg',
    description: 'Pesan nasi + ayam goreng + sayur asem + tempe. Warteg Bu Yati yang di ujung jalan. Uang sudah transfer.',
    location: 'Gang H. Amat',
    budget: 10000,
    requesterName: 'Ricky Saputra',
    timePosted: new Date('2026-03-05T11:45:00'),
    status: 'open'
  },
  {
    id: '5',
    title: 'Antar Motor ke Bengkel',
    description: 'Motor butuh service. Tolong antarkan ke bengkel Pak Budi (5 menit jalan kaki). Motor masih bisa jalan tapi rem agak bunyi.',
    location: 'Kutek',
    budget: 25000,
    requesterName: 'Doni Wijaya',
    timePosted: new Date('2026-03-05T07:20:00'),
    status: 'open'
  },
  {
    id: '6',
    title: 'Cuci Piring Acara Arisan',
    description: 'Habis arisan RT, ada sekitar 30 piring, gelas, dan panci yang perlu dicuci. Sabun dan spons tersedia.',
    location: 'Kukel',
    budget: 35000,
    requesterName: 'Ibu Ratna',
    timePosted: new Date('2026-03-05T13:00:00'),
    status: 'open'
  }
];

export const locations = ['Gang H. Amat', 'Kutek', 'Kukel'];
