<script setup>
import heroBg from '@/assets/images/hero-bg.webp'
import phoneAwal from '@/assets/images/phone-awal.jpeg'
import PlayStoreBadge from '@/components/PlayStoreBadge.vue'
import { useToast } from '@/composables/useToast'

const { showToast } = useToast()
const closedTestWaUrl =
  'https://wa.me/628883204563?text=' +
  encodeURIComponent("Saya ingin ikut closed test play store Kunuzus Sa'adah, ini gmail saya ...")

function handleDownloadClick() {
  showToast('Membuka WhatsApp untuk pendaftaran Closed Test Play Store...')
}
</script>

<template>
  <section class="hero">
    <div class="hero-bg" :style="{ backgroundImage: `url(${heroBg})` }" aria-hidden="true"></div>
    <div class="hero-overlay" aria-hidden="true"></div>
    <div class="hero-orb hero-orb--green" aria-hidden="true"></div>
    <div class="hero-orb hero-orb--amber" aria-hidden="true"></div>

    <div class="container hero-inner">
      <div class="hero-content">
        <div class="section-tag hero-badge">
          <span class="hero-badge-dot"></span>
          <span>Kitab Digital · Ponpes Darussa'adah</span>
        </div>

        <h1 class="hero-title">
          Kunuzus <em>Sa'adah</em><br />
          dalam Genggaman
        </h1>

        <p class="hero-desc">
          Aplikasi kitab wirid santri digital yang menghadirkan wirid rekomendasi sesuai waktu, jadwal pengajian Abuya, dan waktu sholat otomatis berbasis lokasi.
        </p>

        <div class="hero-btns">
          <PlayStoreBadge :href="closedTestWaUrl" @click="handleDownloadClick" />

          <a href="#features" class="btn btn-outline">
            <span>Lihat Fitur</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </a>
        </div>

        <div class="hero-meta">
          <div class="hero-meta-item">
            <strong>Gratis</strong>
            <span>Tanpa Iklan</span>
          </div>
          <div class="hero-meta-divider"></div>
          <div class="hero-meta-item">
            <strong>Play Store</strong>
            <span>Closed Test</span>
          </div>
          <div class="hero-meta-divider"></div>
          <div class="hero-meta-item">
            <strong>Offline</strong>
            <span>Wirid Harian</span>
          </div>
        </div>
      </div>

      <div class="hero-visual">
        <div class="hero-phone-glow" aria-hidden="true"></div>
        <div class="kunuz-phone">
          <div class="kunuz-phone-bezel">
            <div class="kunuz-phone-screen">
              <img
                :src="phoneAwal"
                alt="Tampilan utama aplikasi Kunuz App pada ponsel"
                class="kunuz-phone-img"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: calc(var(--nav-height) + 48px) 0 72px;
  background: var(--white);
  color: var(--ink);
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0.2;
  transform: scale(1.03);
  filter: saturate(0.85);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(108deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.8) 52%, rgba(255, 255, 255, 0.66) 100%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.72) 0%, transparent 28%, rgba(247, 251, 248, 0.96) 100%);
}

.hero-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(110px);
  pointer-events: none;
}

.hero-orb--green {
  width: 460px;
  height: 460px;
  right: 4%;
  top: 12%;
  background: rgba(46, 204, 113, 0.12);
}

.hero-orb--amber {
  width: 320px;
  height: 320px;
  left: -60px;
  bottom: 8%;
  background: rgba(249, 168, 38, 0.08);
}

.hero-inner {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 56px;
}

.hero-content {
  animation: fadeUp 0.65s ease both;
}

.hero-badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--emerald);
  box-shadow: 0 0 10px var(--emerald);
}

.hero-title {
  font-family: var(--serif);
  font-size: clamp(2.8rem, 5.4vw, 4.7rem);
  line-height: 1.06;
  color: var(--ink);
  margin-bottom: 22px;
}

.hero-title em {
  font-style: italic;
  color: var(--emerald-mid);
}

.hero-desc {
  font-size: 1.08rem;
  line-height: 1.75;
  color: var(--ink-muted);
  max-width: 500px;
  margin-bottom: 34px;
}

.hero-btns {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
}

.hero-meta-item {
  display: flex;
  flex-direction: column;
}

.hero-meta-item strong {
  font-size: 1rem;
  font-weight: 700;
  color: var(--ink);
}

.hero-meta-item span {
  font-size: 0.8rem;
  color: var(--ink-muted);
}

.hero-meta-divider {
  width: 1px;
  height: 30px;
  background: var(--border);
}

.hero-visual {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero-phone-glow {
  position: absolute;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(46, 204, 113, 0.28) 0%, transparent 70%);
  filter: blur(28px);
}

.kunuz-phone {
  position: relative;
  z-index: 2;
  width: 286px;
  padding: 6px;
  border-radius: 38px;
  background: linear-gradient(150deg, #9adfb8 0%, #3d6b50 24%, #101d15 54%, #5ca378 100%);
  box-shadow:
    0 32px 64px -20px rgba(11, 36, 22, 0.28),
    0 14px 32px -16px rgba(46, 204, 113, 0.2);
  animation: floatSlow 4.8s 3s ease-in-out infinite;
}

.kunuz-phone-bezel {
  padding: 5px;
  border-radius: 33px;
  background: #070b08;
}

.kunuz-phone-screen {
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  background: #ffffff;
}

.kunuz-phone-img {
  width: 100%;
  height: auto;
  display: block;
}

@media (max-width: 960px) {
  .hero-inner {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 44px;
  }

  .hero-desc {
    margin-left: auto;
    margin-right: auto;
  }

  .hero-btns,
  .hero-meta {
    justify-content: center;
  }

  .kunuz-phone {
    width: 248px;
  }
}

@media (max-width: 540px) {
  .hero-meta {
    gap: 16px;
  }
}
</style>
