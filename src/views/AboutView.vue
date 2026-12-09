<script setup>
import bg01 from '@/assets/images/bg01.png'
import logoKunuz from '@/assets/images/logo-kunuz.png'
import phoneKunuz from '@/assets/images/phone_kunuz.png'
import { useReveal } from '@/composables/useReveal'

useReveal()

const pillars = [
  {
    num: '01',
    title: 'Digitalisasi Kitab Wirid',
    desc: 'Menghadirkan teks wirid dari Kitab Kunuzus Sa\'adah dalam format digital yang rapi, mudah dibaca, dan selalu siap dibawa ke mana saja.'
  },
  {
    num: '02',
    title: 'Terhubung dengan Pengajian',
    desc: 'Membantu santri dan jamaah mengingat jadwal pengajian rutin Abuya lengkap dengan informasi lokasi masjid dan waktu pelaksanaan.'
  },
  {
    num: '03',
    title: 'Gratis & Terbuka',
    desc: 'Dikembangkan tanpa iklan komersial demi menjaga kekhusyukan ibadah serta terbuka bagi kontribusi pengembang dan donatur.'
  }
]
</script>

<template>
  <div class="about-page">
    <section class="about-hero">
      <div class="about-hero-bg" :style="{ backgroundImage: `url(${bg01})` }" aria-hidden="true"></div>
      <div class="about-hero-overlay" aria-hidden="true"></div>
      <div class="container about-hero-inner">
        <img :src="logoKunuz" alt="Logo Kunuz App" class="about-logo" />
        <div class="section-tag section-tag--dark">Tentang Kunuz App</div>
        <h1 class="about-title">
          Menjaga Tradisi Wirid<br />
          di Era <em>Digital</em>
        </h1>
        <p class="about-subtitle">
          Kunuz App lahir dari kebutuhan santri dan jamaah Pondok Pesantren Darussa'adah untuk memiliki pendamping ibadah harian yang praktis, akurat, dan bebas gangguan.
        </p>
      </div>
    </section>

    <section class="about-story">
      <div class="container about-story-grid">
        <div class="about-visual reveal">
          <div class="about-phone-stage">
            <img :src="phoneKunuz" alt="Antarmuka Kunuz App" class="about-phone" />
          </div>
        </div>

        <div class="about-copy reveal">
          <div class="section-tag">Visi &amp; Latar Belakang</div>
          <h2 class="section-title">
            Dari Pesantren,<br />
            <em>untuk Semua</em>
          </h2>
          <p class="section-desc" style="margin-top: 16px;">
            Kitab Kunuzus Sa'adah telah lama menjadi pegangan wirid harian bagi para santri. Dengan hadirnya versi digital ini, bacaan wirid yang disesuaikan dengan waktu (pagi, siang, sore, malam) dapat diakses lebih cepat kapan pun dibutuhkan.
          </p>
          <p class="section-desc" style="margin-top: 14px;">
            Selain kitab wirid, aplikasi ini dilengkapi kalender Hijriah, jadwal sholat otomatis berbasis GPS, serta pengingat jadwal pengajian Abuya agar jamaah tidak tertinggal majelis ilmu.
          </p>

          <div class="about-actions">
            <RouterLink :to="{ path: '/', hash: '#download' }" class="btn btn-primary">Download on Play Store (Closed Test)</RouterLink>
            <RouterLink to="/dukungan" class="btn btn-outline">Dukung Pengembangan</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="about-pillars">
      <div class="container">
        <div class="pillars-header reveal">
          <div class="section-tag">Nilai Utama</div>
          <h2 class="section-title">Prinsip Pengembangan <em>Kunuz</em></h2>
        </div>

        <div class="pillars-grid">
          <article v-for="pillar in pillars" :key="pillar.num" class="pillar-card reveal">
            <span class="pillar-num">{{ pillar.num }}</span>
            <h3>{{ pillar.title }}</h3>
            <p>{{ pillar.desc }}</p>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-hero {
  position: relative;
  padding: calc(var(--nav-height) + 64px) 0 80px;
  background: var(--emerald-night);
  color: var(--white);
  text-align: center;
  overflow: hidden;
}

.about-hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0.4;
}

.about-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(7, 19, 12, 0.8) 0%, rgba(11, 36, 22, 0.92) 100%);
}

.about-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 720px;
}

.about-logo {
  width: 72px;
  height: 72px;
  margin: 0 auto 20px;
  object-fit: contain;
}

.about-title {
  font-family: var(--serif);
  font-size: clamp(2.4rem, 5vw, 3.8rem);
  line-height: 1.1;
  margin-bottom: 18px;
}

.about-title em {
  font-style: italic;
  color: var(--emerald);
}

.about-subtitle {
  font-size: 1.06rem;
  color: rgba(255, 255, 255, 0.74);
  line-height: 1.75;
}

.about-story {
  padding: 96px 0;
  background: var(--surface);
}

.about-story-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  align-items: center;
  gap: 56px;
}

.about-phone-stage {
  display: flex;
  justify-content: center;
  padding: 32px 20px;
  border-radius: var(--radius-xl);
  background: radial-gradient(circle at 50% 50%, rgba(46, 204, 113, 0.16) 0%, rgba(233, 249, 239, 0.5) 60%, transparent 80%);
}

.about-phone {
  width: 100%;
  max-width: 320px;
  height: auto;
  filter: drop-shadow(0 24px 40px rgba(11, 36, 22, 0.18));
}

.about-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 30px;
}

.about-pillars {
  padding: 20px 0 104px;
  background: var(--surface);
}

.pillars-header {
  text-align: center;
  margin-bottom: 44px;
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.pillar-card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 32px 28px;
  box-shadow: var(--shadow-sm);
}

.pillar-num {
  display: inline-block;
  font-family: var(--serif);
  font-size: 1.6rem;
  color: var(--emerald-mid);
  margin-bottom: 14px;
}

.pillar-card h3 {
  font-size: 1.12rem;
  font-weight: 700;
  margin-bottom: 10px;
  color: var(--ink);
}

.pillar-card p {
  font-size: 0.92rem;
  color: var(--ink-muted);
  line-height: 1.65;
}

@media (max-width: 900px) {
  .about-story-grid,
  .pillars-grid {
    grid-template-columns: 1fr;
  }
}
</style>
