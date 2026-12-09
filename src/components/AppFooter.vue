<script setup>
import logoKunuz from '@/assets/images/logo-kunuz.png'
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <RouterLink to="/" class="footer-logo-wrap">
            <img :src="logoKunuz" alt="Logo Kunuz App" class="footer-logo" />
            <div>
              <div class="footer-brand-name">Kunuz App</div>
              <div class="footer-brand-sub">Kitab Digital · Ponpes Darussa'adah</div>
            </div>
          </RouterLink>
          <p class="footer-desc">
            Aplikasi kitab Kunuzus Sa'adah digital yang menghadirkan wirid harian, jadwal pengajian Abuya, dan waktu sholat otomatis untuk menemani ibadahmu.
          </p>
        </div>

        <div class="footer-col">
          <h4>Navigasi</h4>
          <RouterLink to="/">Beranda</RouterLink>
          <RouterLink to="/tentang">Tentang Kami</RouterLink>
          <RouterLink to="/dukungan">Dukungan</RouterLink>
          <RouterLink :to="{ path: '/', hash: '#features' }">Fitur Aplikasi</RouterLink>
        </div>

        <div class="footer-col">
          <h4>Aplikasi</h4>
          <RouterLink :to="{ path: '/', hash: '#download' }">Play Store Closed Test</RouterLink>
          <RouterLink to="/dukungan">Kontribusi GitHub</RouterLink>
          <RouterLink to="/dukungan">Donasi Pengembangan</RouterLink>
          <RouterLink to="/kebijakan-privasi">Kebijakan Privasi</RouterLink>
        </div>

        <div class="footer-col">
          <h4>Kontak</h4>
          <p>kunuz.app@gmail.com</p>
          <p>Ponpes Darussa'adah</p>
          <p>Jawa Timur, Indonesia</p>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; {{ new Date().getFullYear() }} Kunuz App. Seluruh hak cipta dilindungi.</span>
        <span>Dibuat dengan khidmat untuk santri &amp; umat.</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--emerald-night);
  color: rgba(255, 255, 255, 0.72);
  padding: 72px 0 36px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.8fr 1fr 1fr 1.2fr;
  gap: 48px;
  margin-bottom: 52px;
}

.footer-logo-wrap {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  margin-bottom: 16px;
}

.footer-logo {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  object-fit: cover;
}

.footer-brand-name {
  font-family: var(--serif);
  font-size: 1.25rem;
  color: var(--white);
}

.footer-brand-sub {
  font-size: 0.74rem;
  color: var(--emerald);
  font-weight: 600;
}

.footer-desc {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.56);
  max-width: 320px;
  line-height: 1.7;
}

.footer-col h4 {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--emerald);
  margin-bottom: 18px;
}

.footer-col a,
.footer-col p {
  display: block;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.62);
  text-decoration: none;
  margin-bottom: 11px;
  transition: color 0.2s ease;
}

.footer-col a:hover {
  color: var(--white);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 26px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  font-size: 0.84rem;
  color: rgba(255, 255, 255, 0.42);
}

@media (max-width: 900px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 36px;
  }
}

@media (max-width: 560px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
}
</style>
