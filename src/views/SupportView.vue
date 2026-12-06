<script setup>
import supportImg from '@/assets/images/support-img.png'
import loveImg from '@/assets/images/love-img.png'
import { useReveal } from '@/composables/useReveal'
import { useToast } from '@/composables/useToast'

useReveal()
const { showToast } = useToast()

async function shareApp() {
  const shareUrl = window.location.origin
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Kunuz App — Kitab Digital Kunuzus Sa\'adah',
        text: 'Aplikasi kitab wirid digital, jadwal pengajian Abuya, dan jadwal sholat otomatis.',
        url: shareUrl
      })
      return
    } catch {
      // Fallback to clipboard copy if user cancels or share fails
    }
  }
  try {
    await navigator.clipboard.writeText(shareUrl)
    showToast('Tautan Kunuz App berhasil disalin!')
  } catch {
    showToast('Salin tautan dari bilah alamat browser Anda.')
  }
}

function handleContributeInfo(channel) {
  showToast(`Silakan hubungi tim Kunuz melalui kunuz.app@gmail.com untuk ${channel}.`)
}
</script>

<template>
  <div class="support-page">
    <section class="support-hero">
      <div class="container support-hero-grid">
        <div class="support-hero-copy">
          <div class="support-hero-badge">
            <img :src="loveImg" alt="Ikon Cinta" class="support-love-icon" />
            <div class="section-tag" style="margin-bottom: 0;">Dukung Pengembangan</div>
          </div>

          <h1 class="support-hero-title">
            Bantu Kami<br />
            Menjaga <em>Kebaikan</em>
          </h1>

          <p class="support-hero-desc">
            Setiap kontribusi kode, masukan fitur, donasi operasional, maupun penyebaran informasi sangat berarti agar Kunuz App terus bermanfaat bagi lebih banyak santri dan masyarakat.
          </p>

          <div class="support-hero-btns">
            <a href="#cara-mendukung" class="btn btn-primary">Lihat Cara Mendukung</a>
            <button type="button" class="btn btn-outline" @click="shareApp">Bagikan Aplikasi</button>
          </div>
        </div>

        <div class="support-hero-visual">
          <img
            :src="supportImg"
            alt="Ilustrasi santri berdoa dengan latar kubah hijau"
            class="support-hero-boy"
          />
        </div>
      </div>
    </section>

    <section id="cara-mendukung" class="support-options">
      <div class="container">
        <div class="options-header reveal">
          <div class="section-tag">3 Cara Berkontribusi</div>
          <h2 class="section-title">Pilih Dukungan <em>Terbaikmu</em></h2>
        </div>

        <div class="options-grid">
          <article class="option-card reveal">
            <div class="option-icon option-icon--dark">💻</div>
            <h3>Kontribusi Kode</h3>
            <p>
              Bantu tingkatkan performa, perbaiki bug, atau tambahkan fitur baru pada pengembangan aplikasi maupun situs web Kunuz.
            </p>
            <button
              type="button"
              class="btn btn-dark"
              @click="handleContributeInfo('kontribusi repository')"
            >
              Gabung Pengembang
            </button>
          </article>

          <article class="option-card option-card--featured reveal">
            <div class="option-icon option-icon--amber">
              <img :src="loveImg" alt="Donasi" class="option-love-img" />
            </div>
            <h3>Donasi Pengembangan</h3>
            <p>
              Dukungan dana membantu biaya server, publikasi toko aplikasi, serta pemeliharaan rutin agar aplikasi tetap gratis tanpa iklan.
            </p>
            <button
              type="button"
              class="btn btn-amber"
              @click="handleContributeInfo('informasi donasi')"
            >
              Donasi Sekarang
            </button>
          </article>

          <article class="option-card reveal">
            <div class="option-icon option-icon--green">📣</div>
            <h3>Bagikan ke Sesama</h3>
            <p>
              Ajak keluarga, teman pesantren, dan jamaah majelis untuk memasang Kunuz App sebagai pendamping wirid harian.
            </p>
            <button type="button" class="btn btn-outline" @click="shareApp">
              Salin Tautan
            </button>
          </article>
        </div>
      </div>
    </section>

    <section class="testimonial-section">
      <div class="container">
        <div class="testimonial-card reveal">
          <span class="quote-mark">“</span>
          <p class="testimonial-text">
            Aplikasi Kunuz sangat membantu saya menjaga wirid harian serta mengingat jadwal pengajian Abuya dengan tampilan yang bersih dan mudah dipahami.
          </p>
          <div class="testimonial-author">Ahmad Fauzi</div>
          <div class="testimonial-role">Pengguna &amp; Jamaah Majelis</div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.support-hero {
  padding-top: calc(var(--nav-height) + 44px);
  background: linear-gradient(180deg, #eaf8ef 0%, #f7fbf8 100%);
  border-bottom: 1px solid var(--border);
  overflow: hidden;
}

.support-hero-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 36px;
}

.support-hero-copy {
  padding-bottom: 56px;
}

.support-hero-badge {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.support-love-icon {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

.support-hero-title {
  font-family: var(--serif);
  font-size: clamp(2.5rem, 5vw, 4rem);
  line-height: 1.08;
  color: var(--ink);
  margin-bottom: 18px;
}

.support-hero-title em {
  font-style: italic;
  color: var(--emerald-mid);
}

.support-hero-desc {
  font-size: 1.05rem;
  color: var(--ink-muted);
  max-width: 500px;
  margin-bottom: 30px;
  line-height: 1.75;
}

.support-hero-btns {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

/* Flush to bottom edge to match flat-bottom green dome in support-img.png */
.support-hero-visual {
  align-self: end;
  display: flex;
  justify-content: center;
  align-items: flex-end;
}

.support-hero-boy {
  width: 100%;
  max-width: 450px;
  height: auto;
  display: block;
  margin-bottom: 0;
}

.support-options {
  padding: 96px 0 64px;
  background: var(--surface);
}

.options-header {
  text-align: center;
  margin-bottom: 48px;
}

.options-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.option-card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 36px 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: var(--shadow-sm);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.option-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-md);
}

.option-card--featured {
  border-color: rgba(249, 168, 38, 0.5);
  background: linear-gradient(180deg, #fffdf8 0%, #ffffff 100%);
}

.option-icon {
  width: 68px;
  height: 68px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  margin-bottom: 20px;
}

.option-icon--dark {
  background: #edf2ee;
}

.option-icon--amber {
  background: transparent;
}

.option-icon--green {
  background: var(--emerald-soft);
}

.option-love-img {
  width: 64px;
  height: 64px;
  object-fit: contain;
}

.option-card h3 {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 12px;
}

.option-card p {
  font-size: 0.92rem;
  color: var(--ink-muted);
  line-height: 1.65;
  margin-bottom: 26px;
  flex: 1;
}

.testimonial-section {
  padding: 24px 0 104px;
  background: var(--surface);
}

.testimonial-card {
  max-width: 780px;
  margin: 0 auto;
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: 48px 40px;
  text-align: center;
  box-shadow: var(--shadow-sm);
}

.quote-mark {
  display: block;
  font-family: var(--serif);
  font-size: 3.5rem;
  line-height: 0.8;
  color: var(--emerald);
  margin-bottom: 12px;
}

.testimonial-text {
  font-size: 1.12rem;
  color: var(--ink);
  line-height: 1.75;
  margin-bottom: 22px;
}

.testimonial-author {
  font-weight: 700;
  color: var(--ink);
}

.testimonial-role {
  font-size: 0.85rem;
  color: var(--ink-subtle);
}

@media (max-width: 960px) {
  .support-hero-grid,
  .options-grid {
    grid-template-columns: 1fr;
  }

  .support-hero-copy {
    text-align: center;
    padding-bottom: 16px;
  }

  .support-hero-badge,
  .support-hero-btns {
    justify-content: center;
  }

  .support-hero-desc {
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
