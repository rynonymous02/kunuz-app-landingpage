<script setup>
import logoKunuz from '@/assets/images/logo-kunuz.png'
import { useToast } from '@/composables/useToast'

const { showToast } = useToast()
const apkUrl = `${import.meta.env.BASE_URL}apk/app-release.apk`

function onDownload() {
  showToast('Mengunduh file Kunuz-App.apk...')
}
</script>

<template>
  <section id="download" class="download-section">
    <div class="container">
      <div class="download-box reveal">
        <div class="download-left">
          <div class="download-app-head">
            <img :src="logoKunuz" alt="Ikon Kunuz App" class="download-logo" />
            <div>
              <span class="download-badge">Rilis Resmi Android</span>
              <h2 class="download-title">Pasang Kunuz App Sekarang</h2>
            </div>
          </div>
          <p class="download-desc">
            Unduh paket instalasi Android (.apk) secara langsung, gratis, ringan, dan siap menemani aktivitas wirid serta pengajian harian Anda.
          </p>
          <div class="download-actions">
            <a
              :href="apkUrl"
              download="Kunuz-App.apk"
              class="btn btn-primary"
              @click="onDownload"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download APK (Android)</span>
            </a>
            <RouterLink to="/tentang" class="btn btn-glass">
              <span>Pelajari Tentang Kunuz</span>
            </RouterLink>
          </div>
        </div>

        <div class="download-steps">
          <h3>Cara Pemasangan Singkat</h3>
          <ol class="step-list">
            <li>
              <span class="step-num">1</span>
              <span>Tekan tombol <strong>Download APK</strong> untuk mengunduh berkas aplikasi.</span>
            </li>
            <li>
              <span class="step-num">2</span>
              <span>Buka berkas <code>Kunuz-App.apk</code> dan izinkan pemasangan dari sumber tepercaya bila diminta.</span>
            </li>
            <li>
              <span class="step-num">3</span>
              <span>Aktifkan lokasi agar jadwal sholat otomatis menyesuaikan daerah Anda.</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.download-section {
  padding: 0 0 100px;
  background: var(--surface);
}

.download-box {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 40px;
  align-items: center;
  padding: 48px;
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, var(--emerald-night) 0%, var(--emerald-deep) 100%);
  color: var(--white);
  box-shadow: var(--shadow-lg);
}

.download-app-head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
}

.download-logo {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  object-fit: cover;
  flex-shrink: 0;
}

.download-badge {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--emerald);
  margin-bottom: 4px;
}

.download-title {
  font-family: var(--serif);
  font-size: clamp(1.7rem, 3vw, 2.3rem);
  line-height: 1.15;
  color: var(--white);
}

.download-desc {
  font-size: 0.98rem;
  color: rgba(255, 255, 255, 0.72);
  max-width: 520px;
  margin-bottom: 28px;
}

.download-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.download-steps {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-lg);
  padding: 28px;
}

.download-steps h3 {
  font-size: 1rem;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 18px;
}

.step-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.step-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.76);
  line-height: 1.55;
}

.step-list code {
  background: rgba(255, 255, 255, 0.12);
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 0.82rem;
  color: var(--emerald);
}

.step-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(46, 204, 113, 0.2);
  color: var(--emerald);
  font-size: 0.78rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}

@media (max-width: 900px) {
  .download-box {
    grid-template-columns: 1fr;
    padding: 32px 24px;
  }
}
</style>
