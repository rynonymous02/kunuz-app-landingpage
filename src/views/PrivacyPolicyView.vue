<script setup>
import logoKunuz from '@/assets/images/logo-kunuz.png'
import { useReveal } from '@/composables/useReveal'

useReveal()

const sections = [
  {
    num: '01',
    title: 'Pendahuluan',
    paragraphs: [
      'Kebijakan Privasi ini menjelaskan bagaimana aplikasi Kunuz App ("Aplikasi") dan situs web resminya mengelola informasi pengguna. Kunuz App dikembangkan sebagai aplikasi kitab digital Kunuzus Sa\'adah (Ponpes Darussa\'adah) untuk membantu kebutuhan ibadah harian santri dan masyarakat umum.',
      'Kami berkomitmen menjaga privasi dan ketenangan pengguna selama menggunakan Aplikasi tanpa iklan komersial maupun pelacakan aktivitas pribadi.'
    ]
  },
  {
    num: '02',
    title: 'Akses Lokasi (GPS)',
    paragraphs: [
      'Aplikasi meminta izin akses lokasi perangkat secara opsional semata-mata untuk menentukan koordinat daerah guna menghitung jadwal waktu sholat (Imsak, Subuh, Terbit, Duha, Duhur, Ashar, Maghrib, dan Isya) secara akurat.',
      'Data koordinat lokasi diproses secara lokal untuk keperluan penghitungan jadwal sholat dan tidak dijual, dibagikan, atau disimpan sebagai profil pelacakan pengguna.'
    ]
  },
  {
    num: '03',
    title: 'Penyimpanan Data & Preferensi Lokal',
    paragraphs: [
      'Pengaturan aplikasi seperti pilihan Mode Malam, preferensi tampilan, dan penyesuaian lokal lainnya disimpan langsung di penyimpanan perangkat Anda.',
      'Kunuz App tidak mewajibkan pendaftaran akun, login, pengumpulan nomor telepon, maupun pengiriman data pribadi ke server eksternal.'
    ]
  },
  {
    num: '04',
    title: 'Layanan Pihak Ketiga & Iklan',
    paragraphs: [
      'Kunuz App bebas dari jaringan iklan (Ad Network) dan tidak menyematkan pelacak analitik perilaku untuk tujuan komersial.',
      'Jika pada situs web ini terdapat tautan keluar (seperti tautan menuju repository GitHub atau kanal donasi), kebijakan privasi masing-masing layanan eksternal tersebut berlaku saat Anda mengaksesnya.'
    ]
  },
  {
    num: '05',
    title: 'Privasi Anak & Pengguna Umum',
    paragraphs: [
      'Aplikasi ini aman digunakan oleh seluruh kalangan, termasuk santri dan pelajar, karena tidak mengumpulkan informasi identitas pribadi serta tidak memuat konten iklan pihak ketiga.'
    ]
  },
  {
    num: '06',
    title: 'Perubahan Kebijakan Privasi',
    paragraphs: [
      'Kebijakan Privasi ini dapat diperbarui sewaktu-waktu apabila terdapat penambahan fitur baru pada Aplikasi. Setiap perubahan akan ditampilkan pada halaman ini beserta tanggal pembaruan terbaru.'
    ]
  }
]
</script>

<template>
  <div class="privacy-page">
    <section class="privacy-hero">
      <div class="container privacy-hero-inner">
        <img :src="logoKunuz" alt="Logo Kunuz App" class="privacy-logo" />
        <div class="section-tag">Dokumen Resmi</div>
        <h1 class="privacy-title">Kebijakan <em>Privasi</em></h1>
        <p class="privacy-subtitle">
          Komitmen kami dalam melindungi privasi dan data pengguna aplikasi Kunuz App.
        </p>
        <div class="privacy-updated">Terakhir diperbarui: Desember 2026</div>
      </div>
    </section>

    <section class="privacy-body">
      <div class="container privacy-container">
        <div class="privacy-summary reveal">
          <div class="summary-item">
            <strong>Tanpa Akun</strong>
            <span>Tidak perlu daftar atau login</span>
          </div>
          <div class="summary-item">
            <strong>Tanpa Iklan</strong>
            <span>Bebas pelacak komersial</span>
          </div>
          <div class="summary-item">
            <strong>Lokasi Seperlunya</strong>
            <span>Hanya untuk jadwal sholat</span>
          </div>
        </div>

        <div class="privacy-list">
          <article v-for="item in sections" :key="item.num" class="privacy-card reveal">
            <div class="privacy-card-head">
              <span class="privacy-num">{{ item.num }}</span>
              <h2>{{ item.title }}</h2>
            </div>
            <p v-for="(text, idx) in item.paragraphs" :key="idx">
              {{ text }}
            </p>
          </article>

          <article class="privacy-card privacy-contact reveal">
            <div class="privacy-card-head">
              <span class="privacy-num">07</span>
              <h2>Kontak Kami</h2>
            </div>
            <p>
              Apabila Anda memiliki pertanyaan, masukan, atau permintaan terkait Kebijakan Privasi ini, silakan hubungi tim pengembang Kunuz App melalui:
            </p>
            <div class="contact-details">
              <div><strong>Email:</strong> kunuz.app@gmail.com</div>
              <div><strong>Institusi:</strong> Pondok Pesantren Darussa'adah, Jawa Timur, Indonesia</div>
            </div>
            <div class="contact-actions">
              <RouterLink to="/" class="btn btn-primary">Kembali ke Beranda</RouterLink>
              <RouterLink to="/dukungan" class="btn btn-outline">Halaman Dukungan</RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.privacy-hero {
  padding: calc(var(--nav-height) + 56px) 0 64px;
  background: linear-gradient(180deg, #eaf8ef 0%, #f7fbf8 100%);
  border-bottom: 1px solid var(--border);
  text-align: center;
}

.privacy-hero-inner {
  max-width: 720px;
}

.privacy-logo {
  width: 64px;
  height: 64px;
  margin: 0 auto 18px;
  object-fit: contain;
}

.privacy-title {
  font-family: var(--serif);
  font-size: clamp(2.4rem, 5vw, 3.6rem);
  line-height: 1.1;
  color: var(--ink);
  margin-bottom: 14px;
}

.privacy-title em {
  font-style: italic;
  color: var(--emerald-mid);
}

.privacy-subtitle {
  font-size: 1.04rem;
  color: var(--ink-muted);
  line-height: 1.7;
  margin-bottom: 18px;
}

.privacy-updated {
  display: inline-block;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--emerald-dark);
  background: var(--white);
  border: 1px solid var(--border);
  padding: 6px 16px;
  border-radius: 999px;
}

.privacy-body {
  padding: 64px 0 104px;
  background: var(--surface);
}

.privacy-container {
  max-width: 860px;
}

.privacy-summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 36px;
}

.summary-item {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 20px 22px;
  text-align: center;
  box-shadow: var(--shadow-sm);
}

.summary-item strong {
  display: block;
  font-size: 1rem;
  color: var(--emerald-dark);
  margin-bottom: 4px;
}

.summary-item span {
  font-size: 0.86rem;
  color: var(--ink-muted);
}

.privacy-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.privacy-card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 30px 32px;
  box-shadow: var(--shadow-sm);
}

.privacy-card-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.privacy-num {
  font-family: var(--serif);
  font-size: 1.4rem;
  color: var(--emerald-mid);
  line-height: 1;
}

.privacy-card h2 {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--ink);
}

.privacy-card p {
  font-size: 0.95rem;
  color: var(--ink-muted);
  line-height: 1.75;
}

.privacy-card p + p {
  margin-top: 12px;
}

.privacy-contact {
  background: linear-gradient(135deg, #ffffff 0%, #effaf3 100%);
}

.contact-details {
  margin-top: 16px;
  padding: 16px 20px;
  border-radius: var(--radius-md);
  background: var(--white);
  border: 1px solid var(--border);
  font-size: 0.92rem;
  color: var(--ink);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.contact-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 22px;
}

@media (max-width: 720px) {
  .privacy-summary {
    grid-template-columns: 1fr;
  }

  .privacy-card {
    padding: 24px 20px;
  }
}
</style>
