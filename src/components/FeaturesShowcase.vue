<script setup>
import { ref, computed } from 'vue'
import featureKunuz from '@/assets/images/feature-kunuz.png'

const features = [
  {
    num: '01',
    title: 'Wirid Rekomendasi Cerdas',
    desc: 'Menampilkan bacaan wirid yang menyesuaikan waktu secara otomatis — pagi, siang, sore, hingga malam hari.',
    tag: 'Otomatis Sesuai Waktu'
  },
  {
    num: '02',
    title: 'Jadwal Pengajian Abuya',
    desc: 'Informasi lengkap jadwal rutinan pengajian Abuya beserta lokasi masjid dan kitab yang dikaji.',
    tag: 'Terjadwal Setiap Hari'
  },
  {
    num: '03',
    title: 'Jadwal Sholat Berbasis Lokasi',
    desc: 'Menghitung waktu Imsak, Subuh, Terbit, Duha, Duhur, Ashar, Maghrib, dan Isya secara akurat sesuai GPS.',
    tag: 'Kalender Masehi & Hijriah'
  },
  {
    num: '04',
    title: 'Mode Malam & Pengaturan Nyaman',
    desc: 'Tampilan bersih yang mendukung mode malam agar mata tetap nyaman saat membaca wirid di malam hari.',
    tag: 'Ramah Mata'
  }
]

const activeIndex = ref(2)
const activeFeature = computed(() => features[activeIndex.value])
</script>

<template>
  <section id="features" class="features">
    <div class="container features-grid">
      <div class="features-stage reveal">
        <div class="features-stage-glow" aria-hidden="true"></div>
        <img
          :src="featureKunuz"
          alt="Tangkapan layar fitur Kunuz App: Jadwal Pengajian Abuya, Jadwal Sholat, dan Pengaturan Mode Malam"
          class="features-collage"
        />
        <div class="features-caption">
          <span class="caption-dot"></span>
          <span>{{ activeFeature.title }} — {{ activeFeature.tag }}</span>
        </div>
      </div>

      <div class="features-content reveal">
        <div class="section-tag">Fitur Utama</div>
        <h2 class="section-title">
          Semua yang<br />
          <em>kamu butuhkan</em>
        </h2>
        <p class="section-desc">
          Dirancang agar ringan, rapi, dan mudah digunakan oleh santri maupun masyarakat umum dalam menemani rutinitas ibadah harian.
        </p>

        <div class="feat-list">
          <button
            v-for="(item, index) in features"
            :key="item.num"
            type="button"
            class="feat-card"
            :class="{ 'is-active': activeIndex === index }"
            @click="activeIndex = index"
          >
            <span class="feat-num">{{ item.num }}</span>
            <div class="feat-body">
              <div class="feat-head">
                <h3 class="feat-title">{{ item.title }}</h3>
                <span class="feat-pill">{{ item.tag }}</span>
              </div>
              <p class="feat-desc">{{ item.desc }}</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.features {
  padding: 112px 0;
  background: var(--surface);
}

.features-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 56px;
}

.features-stage {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 12px 16px;
  border-radius: var(--radius-xl);
  background: radial-gradient(circle at 50% 45%, rgba(46, 204, 113, 0.13) 0%, rgba(233, 249, 239, 0.65) 55%, transparent 78%);
}

.features-stage-glow {
  position: absolute;
  width: 72%;
  height: 72%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(249, 168, 38, 0.14) 0%, transparent 70%);
  filter: blur(40px);
  pointer-events: none;
}

.features-collage {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 580px;
  height: auto;
  object-fit: contain;
}

.features-caption {
  position: relative;
  z-index: 2;
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--white);
  border: 1px solid var(--border);
  padding: 9px 18px;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--ink);
  box-shadow: var(--shadow-sm);
}

.caption-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--emerald);
}

.features-content .section-desc {
  margin-top: 14px;
  max-width: 480px;
}

.feat-list {
  margin-top: 30px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.feat-card {
  width: 100%;
  text-align: left;
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 20px 22px;
  border-radius: var(--radius-md);
  background: var(--white);
  border: 1px solid var(--border);
  cursor: pointer;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.feat-card:hover {
  border-color: var(--emerald);
  transform: translateX(4px);
}

.feat-card.is-active {
  border-color: var(--emerald-mid);
  background: linear-gradient(135deg, #ffffff 0%, #effaf3 100%);
  box-shadow: var(--shadow-md);
}

.feat-num {
  font-family: var(--serif);
  font-size: 1.45rem;
  line-height: 1;
  color: var(--emerald-mid);
  padding-top: 2px;
  min-width: 30px;
}

.feat-body {
  flex: 1;
}

.feat-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.feat-title {
  font-size: 1.03rem;
  font-weight: 700;
  color: var(--ink);
}

.feat-pill {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--emerald-soft);
  color: var(--emerald-dark);
}

.feat-desc {
  font-size: 0.9rem;
  color: var(--ink-muted);
  line-height: 1.6;
}

@media (max-width: 960px) {
  .features {
    padding: 80px 0;
  }

  .features-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
</style>
