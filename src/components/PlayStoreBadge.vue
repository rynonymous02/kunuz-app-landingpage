<script setup>
defineProps({
  href: {
    type: String,
    required: true,
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['click'])
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="play-badge"
    :class="{ 'play-badge--compact': compact }"
    aria-label="Get it on Google Play (Closed-Test)"
    @click="$emit('click', $event)"
  >
    <svg class="play-badge-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.6 2.3a1.4 1.4 0 0 0-.6 1.17v17.06c0 .48.23.91.6 1.17l.1.06 9.55-9.55v-.22L3.7 2.24l-.1.06z" fill="#4285F4" />
      <path d="m16.9 9.26-3.19 3.19v.22l3.19 3.19.07-.04 3.78-2.15c1.08-.61 1.08-1.62 0-2.23l-3.78-2.14-.07-.04z" fill="#FBBC05" />
      <path d="M14.12 12.1 4.46 21.77c.36.38.95.42 1.62.05l10.95-6.22-2.91-3.5z" fill="#EA4335" />
      <path d="M14.12 9.9 17.03 6.4 6.08 2.18c-.67-.37-1.26-.33-1.62.05L14.12 9.9z" fill="#34A853" />
    </svg>

    <span class="play-badge-text">
      <span class="play-badge-top">
        <span class="play-badge-get">GET IT ON</span>
        <span class="play-badge-closed">Closed-Test</span>
      </span>
      <span class="play-badge-store">Google Play</span>
    </span>
  </a>
</template>

<style scoped>
.play-badge {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 9px 18px 9px 14px;
  background: #0d0f0e;
  color: #ffffff;
  border: 1.5px solid #a6a6a6;
  border-radius: 12px;
  text-decoration: none;
  box-shadow: 0 10px 24px rgba(11, 36, 22, 0.16);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  white-space: nowrap;
}

.play-badge:hover {
  transform: translateY(-2px);
  border-color: #2ecc71;
  box-shadow: 0 14px 30px rgba(11, 36, 22, 0.24);
}

.play-badge:active {
  transform: translateY(0);
}

.play-badge-icon {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
}

.play-badge-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
  text-align: left;
}

.play-badge-top {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 2px;
}

.play-badge-get {
  font-family: var(--sans);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.88);
}

.play-badge-closed {
  font-family: var(--sans);
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  padding: 1.5px 6px;
  border-radius: 999px;
  background: rgba(46, 204, 113, 0.2);
  color: #5ee694;
  border: 1px solid rgba(46, 204, 113, 0.45);
}

.play-badge-store {
  font-family: var(--sans);
  font-size: 1.16rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: #ffffff;
}

.play-badge--compact {
  padding: 6px 12px 6px 10px;
  gap: 8px;
  border-radius: 10px;
}

.play-badge--compact .play-badge-icon {
  width: 20px;
  height: 20px;
}

.play-badge--compact .play-badge-store {
  font-size: 0.9rem;
}
</style>
