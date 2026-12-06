<script setup>
import bg01 from '@/assets/images/bg01.png'
import phoneKunuz from '@/assets/images/phone_kunuz.png'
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
        <img
          :src="phoneKunuz"
          alt="Tampilan utama aplikasi Kunuz App pada ponsel"
          class="hero-phone"
        />

        <div class="hero-float hero-float--top">
          <span class="float-badge-icon float-badge-icon--amber">✦</span>
          <div>
            <div class="float-title">Wirid Rekomendasi</div>
            <div class="float-sub">Menyesuaikan waktu otomatis</div>
          </div>
        </div>

        <div class="hero-float hero-float--bottom">
          <span class="float-badge-icon float-badge-icon--green">🕌</span>
          <div>
            <div class="float-title">Jadwal Sholat</div>
            <div class="float-sub">Akurat berbasis GPS</div>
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
  animation: fadeUp 0.75s 0.12s ease both;
}

.hero-phone-glow {
  position: absolute;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(46, 204, 113, 0.28) 0%, transparent 70%);
  filter: blur(28px);
}

.hero-phone {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 390px;
  height: auto;
  animation: floatSlow 4.8s ease-in-out infinite;
  filter: drop-shadow(0 28px 48px rgba(0, 0, 0, 0.45));
}

.hero-float {
  position: absolute;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(15, 36, 23, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(14px);
  padding: 12px 16px;
  border-radius: 16px;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.28);
}

.hero-float--top {
  top: 12%;
  right: -8px;
}

.hero-float--bottom {
  bottom: 14%;
  left: -14px;
}

.float-badge-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  flex-shrink: 0;
}

.float-badge-icon--amber {
  background: rgba(249, 168, 38, 0.2);
  color: var(--amber);
}

.float-badge-icon--green {
  background: rgba(46, 204, 113, 0.2);
  color: var(--emerald);
}

.float-title {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--white);
}

.float-sub {
  font-size: 0.74rem;
  color: rgba(255, 255, 255, 0.62);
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

  .hero-phone {
    max-width: 320px;
  }

  .hero-float--top {
    right: 4%;
  }

  .hero-float--bottom {
    left: 4%;
  }
}

@media (max-width: 540px) {
  .hero-float {
    display: none;
  }

  .hero-meta {
    gap: 16px;
  }
}
</style>
