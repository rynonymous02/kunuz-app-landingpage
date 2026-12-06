<script setup>
import supportImg from '@/assets/images/support-img.png'
import loveImg from '@/assets/images/love-img.png'
</script>

<template>
  <section class="support-section">
    <div class="container">
      <div class="support-card reveal">
        <div class="support-content">
          <div class="support-badge-row">
            <img :src="loveImg" alt="Ikon Hati" class="love-emblem" />
            <div class="section-tag" style="margin-bottom: 0;">Dukung Kami</div>
          </div>

          <h2 class="section-title">
            Bantu kami tumbuh<br />
            <em>bersama umat</em>
          </h2>

          <p class="section-desc">
            Dukung pengembangan dan publikasi Kunuz App melalui kontribusi kode di GitHub maupun donasi agar lebih banyak santri dan masyarakat dapat merasakan manfaatnya.
          </p>

          <div class="support-btns">
            <RouterLink to="/dukungan" class="btn btn-dark">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
              </svg>
              <span>Kontribusi &amp; GitHub</span>
            </RouterLink>

            <RouterLink to="/dukungan" class="btn btn-amber">
              <span>Lihat Cara Donasi</span>
            </RouterLink>
          </div>
        </div>

        <div class="support-visual">
          <img
            :src="supportImg"
            alt="Ilustrasi santri berdoa dengan latar kubah hijau"
            class="support-boy"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.support-section {
  padding: 40px 0 96px;
  background: var(--surface);
}

.support-card {
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  align-items: center;
  gap: 32px;
  background: linear-gradient(135deg, #ffffff 0%, #eaf8ef 100%);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.support-content {
  padding: 56px 0 56px 56px;
}

.support-badge-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.love-emblem {
  width: 44px;
  height: 44px;
  object-fit: contain;
  filter: drop-shadow(0 6px 14px rgba(249, 168, 38, 0.3));
}

.support-content .section-desc {
  margin-top: 16px;
  margin-bottom: 32px;
  max-width: 480px;
}

.support-btns {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.support-visual {
  align-self: end;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding-top: 28px;
  padding-right: 24px;
}

.support-boy {
  width: 100%;
  max-width: 440px;
  height: auto;
  display: block;
  margin-bottom: 0;
}

@media (max-width: 960px) {
  .support-card {
    grid-template-columns: 1fr;
  }

  .support-content {
    padding: 40px 28px 16px;
    text-align: center;
  }

  .support-badge-row,
  .support-btns {
    justify-content: center;
  }

  .support-content .section-desc {
    margin-left: auto;
    margin-right: auto;
  }

  .support-visual {
    padding: 0 20px;
  }

  .support-boy {
    max-width: 360px;
  }
}
</style>
