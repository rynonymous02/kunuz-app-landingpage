<script setup>
import bg01 from '@/assets/images/bg01.png'
import phoneAwal from '@/assets/images/phone-awal.jpeg'
import { useToast } from '@/composables/useToast'

const { showToast } = useToast()
const apkUrl = `${import.meta.env.BASE_URL}apk/app-release.apk`

function handleDownloadClick() {
  showToast('Mengunduh Kunuz App (APK)...')
}
</script>

<template>
  <section class="hero">
    <div class="hero-bg" :style="{ backgroundImage: `url(${bg01})` }" aria-hidden="true"></div>
    <div class="hero-overlay" aria-hidden="true"></div>
    <div class="hero-orb hero-orb--green" aria-hidden="true"></div>
    <div class="hero-orb hero-orb--amber" aria-hidden="true"></div>

    <div class="container hero-inner">
      <div class="hero-content">
        <div class="section-tag section-tag--dark hero-badge">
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
          <a
            :href="apkUrl"
            download="Kunuz-App.apk"
            class="btn btn-primary"
            @click="handleDownloadClick"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Download APK</span>
          </a>

          <a href="#features" class="btn btn-glass">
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
            <strong>Android</strong>
            <span>APK Siap Pasang</span>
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
  background: var(--emerald-night);
  color: var(--white);
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0.52;
  transform: scale(1.04);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(110deg, rgba(7, 19, 12, 0.92) 0%, rgba(11, 36, 22, 0.72) 52%, rgba(7, 19, 12, 0.88) 100%),
    linear-gradient(180deg, rgba(7, 19, 12, 0.4) 0%, transparent 35%, rgba(7, 19, 12, 0.96) 100%);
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
  background: rgba(46, 204, 113, 0.22);
}

.hero-orb--amber {
  width: 320px;
  height: 320px;
  left: -60px;
  bottom: 8%;
  background: rgba(249, 168, 38, 0.14);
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
  color: var(--white);
  margin-bottom: 22px;
}

.hero-title em {
  font-style: italic;
  color: var(--emerald);
}

.hero-desc {
  font-size: 1.08rem;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.74);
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
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.hero-meta-item {
  display: flex;
  flex-direction: column;
}

.hero-meta-item strong {
  font-size: 1rem;
  font-weight: 700;
  color: var(--white);
}

.hero-meta-item span {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.56);
}

.hero-meta-divider {
  width: 1px;
  height: 30px;
  background: rgba(255, 255, 255, 0.14);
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
    0 40px 80px -24px rgba(0, 0, 0, 0.65),
    0 18px 36px -18px rgba(46, 204, 113, 0.25);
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
