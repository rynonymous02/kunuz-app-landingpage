<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import logoKunuz from '@/assets/images/logo-kunuz.png'

const route = useRoute()
const isScrolled = ref(false)
const mobileMenuOpen = ref(false)

const isDarkHeroTop = computed(() => route.name === 'home' && !isScrolled.value)

function handleScroll() {
  isScrolled.value = window.scrollY > 40
}

function closeMenu() {
  mobileMenuOpen.value = false
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="navbar" :class="{ 'navbar--dark': isDarkHeroTop, 'navbar--scrolled': isScrolled }">
    <div class="container navbar-inner">
      <RouterLink to="/" class="nav-brand" @click="closeMenu">
        <img :src="logoKunuz" alt="Logo Kunuz App" class="nav-logo" />
        <div class="nav-brand-text">
          <span class="nav-brand-name">Kunuz</span>
          <span class="nav-brand-sub">Kunuzus Sa'adah</span>
        </div>
      </RouterLink>

      <nav class="nav-links" aria-label="Navigasi Utama">
        <RouterLink to="/" class="nav-link" exact-active-class="is-active">Beranda</RouterLink>
        <RouterLink to="/tentang" class="nav-link" active-class="is-active">Tentang</RouterLink>
        <RouterLink to="/dukungan" class="nav-link" active-class="is-active">Dukungan</RouterLink>
        <RouterLink to="/kebijakan-privasi" class="nav-link" active-class="is-active">Privasi</RouterLink>
      </nav>

      <div class="nav-actions">
        <RouterLink :to="{ path: '/', hash: '#download' }" class="btn btn-primary nav-cta">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <span>Download APK</span>
        </RouterLink>

        <button
          type="button"
          class="nav-burger"
          :aria-expanded="mobileMenuOpen"
          aria-label="Buka menu navigasi"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <span :class="{ open: mobileMenuOpen }"></span>
          <span :class="{ open: mobileMenuOpen }"></span>
        </button>
      </div>
    </div>

    <transition name="slide-down">
      <div v-if="mobileMenuOpen" class="mobile-drawer">
        <RouterLink to="/" class="mobile-link" exact-active-class="is-active" @click="closeMenu">
          Beranda
        </RouterLink>
        <RouterLink to="/tentang" class="mobile-link" active-class="is-active" @click="closeMenu">
          Tentang
        </RouterLink>
        <RouterLink to="/dukungan" class="mobile-link" active-class="is-active" @click="closeMenu">
          Dukungan
        </RouterLink>
        <RouterLink to="/kebijakan-privasi" class="mobile-link" active-class="is-active" @click="closeMenu">
          Kebijakan Privasi
        </RouterLink>
        <RouterLink :to="{ path: '/', hash: '#download' }" class="btn btn-primary mobile-cta" @click="closeMenu">
          Download APK
        </RouterLink>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--nav-height);
  background: rgba(247, 251, 248, 0.88);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
  transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}

.navbar--dark {
  background: rgba(7, 19, 12, 0.55);
  border-bottom-color: rgba(255, 255, 255, 0.08);
  color: var(--white);
}

.navbar--scrolled {
  box-shadow: 0 6px 24px rgba(11, 36, 22, 0.07);
}

.navbar-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}

.nav-logo {
  width: 42px;
  height: 42px;
  border-radius: 11px;
  object-fit: cover;
  flex-shrink: 0;
}

.nav-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.nav-brand-name {
  font-family: var(--serif);
  font-size: 1.25rem;
  color: var(--ink);
}

.navbar--dark .nav-brand-name {
  color: var(--white);
}

.nav-brand-sub {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--emerald-dark);
  letter-spacing: 0.02em;
}

.navbar--dark .nav-brand-sub {
  color: var(--emerald);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-link {
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--ink-muted);
  padding: 8px 18px;
  border-radius: 999px;
  transition: all 0.2s ease;
}

.nav-link:hover {
  color: var(--ink);
  background: var(--emerald-soft);
}

.nav-link.is-active {
  background: var(--emerald);
  color: var(--emerald-night);
}

.navbar--dark .nav-link {
  color: rgba(255, 255, 255, 0.78);
}

.navbar--dark .nav-link:hover {
  color: var(--white);
  background: rgba(255, 255, 255, 0.1);
}

.navbar--dark .nav-link.is-active {
  background: var(--emerald);
  color: var(--emerald-night);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-cta {
  padding: 10px 20px;
  font-size: 0.88rem;
}

.nav-burger {
  display: none;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--white);
  cursor: pointer;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.navbar--dark .nav-burger {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}

.nav-burger span {
  width: 18px;
  height: 2px;
  background: var(--ink);
  border-radius: 2px;
  transition: transform 0.2s ease;
}

.navbar--dark .nav-burger span {
  background: var(--white);
}

.nav-burger span.open:first-child {
  transform: translateY(4px) rotate(45deg);
}

.nav-burger span.open:last-child {
  transform: translateY(-4px) rotate(-45deg);
}

.mobile-drawer {
  background: var(--white);
  border-bottom: 1px solid var(--border);
  padding: 16px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: var(--shadow-md);
}

.mobile-link {
  text-decoration: none;
  padding: 12px 16px;
  border-radius: 12px;
  font-weight: 600;
  color: var(--ink-muted);
}

.mobile-link.is-active {
  background: var(--emerald-soft);
  color: var(--emerald-dark);
}

.mobile-cta {
  margin-top: 8px;
  width: 100%;
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 768px) {
  .nav-links,
  .nav-cta {
    display: none;
  }

  .nav-burger {
    display: flex;
  }
}
</style>
