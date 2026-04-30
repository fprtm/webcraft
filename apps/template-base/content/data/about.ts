import type { FeaturesData, StatsData, TeamData } from '@webcraft/blocks';

export const values: FeaturesData = {
  heading: 'Nilai yang kami pegang',
  subheading: 'Tiga prinsip yang menggerakkan setiap layanan.',
  items: [
    {
      slug: 'profesional',
      name: 'Profesional',
      description: 'Tim bersertifikat dengan pengalaman 7+ tahun di industri.',
      icon: 'BadgeCheck',
    },
    {
      slug: 'transparan',
      name: 'Transparan',
      description: 'Harga jelas di awal, tidak ada biaya tersembunyi.',
      icon: 'Eye',
    },
    {
      slug: 'responsif',
      name: 'Responsif',
      description: 'Balasan WhatsApp di bawah 5 menit pada jam operasional.',
      icon: 'MessageCircle',
    },
  ],
};

export const stats: StatsData = {
  heading: 'Angka yang berbicara',
  items: [
    { label: 'Klien Aktif', value: 1200, suffix: '+' },
    { label: 'Tahun Pengalaman', value: 9 },
    { label: 'Rating Google', value: 4.9, suffix: '/5' },
    { label: 'Treatment / Bulan', value: 600, suffix: '+' },
  ],
};

export const team: TeamData = {
  heading: 'Tim ahli kami',
  subheading: 'Dokter dan terapis bersertifikat siap membantu kamu.',
  items: [
    {
      name: 'dr. Ratna Putri',
      role: 'Dokter Spesialis Kulit',
      photo: '/team/ratna.jpg',
      bio: 'Spesialis dermatologi dengan pengalaman 10 tahun.',
      credentials: ['Sp.KK', 'PERDOSKI'],
    },
    {
      name: 'dr. Bagus Hartono',
      role: 'Dokter Estetika',
      photo: '/team/bagus.jpg',
      bio: 'Sertifikasi laser & filler internasional.',
      credentials: ['MSc Aesthetic'],
    },
    {
      name: 'Lia Anggraini',
      role: 'Senior Therapist',
      photo: '/team/lia.jpg',
      bio: 'Terapis facial bersertifikat sejak 2017.',
      credentials: ['CIDESCO'],
    },
  ],
};
