<script setup>
import { useToast } from '@/composables/useToast'

const { toastMessage, toastVisible } = useToast()
</script>

<template>
  <transition name="toast-pop">
    <div v-if="toastVisible" class="toast" role="status" aria-live="polite">
      <span class="toast-dot"></span>
      <span>{{ toastMessage }}</span>
    </div>
  </transition>
</template>

<style scoped>
.toast {
  position: fixed;
  bottom: 28px;
  right: 28px;
  z-index: 200;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--emerald-deep);
  color: var(--white);
  border: 1px solid rgba(46, 204, 113, 0.35);
  padding: 13px 20px;
  border-radius: 14px;
  font-size: 0.9rem;
  font-weight: 500;
  box-shadow: var(--shadow-lg);
}

.toast-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--emerald);
}

.toast-pop-enter-active,
.toast-pop-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.toast-pop-enter-from,
.toast-pop-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
</style>
