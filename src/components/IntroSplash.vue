<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import kunuzLogo from '@/assets/images/kunuz-flutter-logo.png'

const done = ref(false)
const layerRef = ref(null)
const contentRef = ref(null)

let cancelled = false
let holdTimer = null
const animations = []

onMounted(async () => {
  await nextTick()
  const layer = layerRef.value
  const content = contentRef.value
  if (!layer || !content) return

  holdTimer = setTimeout(() => {
    if (cancelled) return

    const screenEl = document.querySelector('.kunuz-phone-screen')
    const screen = screenEl?.getBoundingClientRect()
    const layerBox = layer.getBoundingClientRect()

    if (screenEl && screen && screen.width > 0 && screen.top < layerBox.bottom && screen.bottom < layerBox.bottom + 160) {
      const top = Math.max(0, screen.top - layerBox.top)
      const right = Math.max(0, layerBox.right - screen.right)
      const bottom = Math.max(0, layerBox.bottom - screen.bottom)
      const left = Math.max(0, screen.left - layerBox.left)
      const computedRadius = parseFloat(getComputedStyle(screenEl).borderTopLeftRadius) || 28
      const targetClip = `inset(${top.toFixed(2)}px ${right.toFixed(2)}px ${bottom.toFixed(2)}px ${left.toFixed(2)}px round ${computedRadius.toFixed(2)}px)`

      const contentAnim = content.animate(
        [
          { transform: 'scale(1)', opacity: 1 },
          { transform: 'scale(0.42)', opacity: 0 }
        ],
        {
          duration: 600,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards'
        }
      )
      animations.push(contentAnim)

      const clipAnim = layer.animate(
        [
          { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
          { clipPath: targetClip }
        ],
        {
          duration: 850,
          easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
          fill: 'forwards'
        }
      )
      animations.push(clipAnim)

      clipAnim.onfinish = () => {
        if (cancelled) return
        const fadeAnim = layer.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          {
            duration: 450,
            easing: 'ease-out',
            fill: 'forwards'
          }
        )
        animations.push(fadeAnim)
        fadeAnim.onfinish = () => {
          if (!cancelled) done.value = true
        }
      }
    } else {
      const fadeAnim = layer.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        {
          duration: 450,
          easing: 'ease-out',
          fill: 'forwards'
        }
      )
      animations.push(fadeAnim)
      fadeAnim.onfinish = () => {
        if (!cancelled) done.value = true
      }
    }
  }, 1500)
})

onUnmounted(() => {
  cancelled = true
  if (holdTimer) clearTimeout(holdTimer)
  animations.forEach((anim) => anim.cancel())
})
</script>

<template>
  <div v-if="!done" ref="layerRef" class="kunuz-splash" aria-hidden="true">
    <div ref="contentRef" class="kunuz-splash-content">
      <img :src="kunuzLogo" alt="Logo Kunuzus Sa'adah" class="kunuz-splash-logo" />
      <div class="kunuz-splash-title">Kunuz</div>
      <div class="kunuz-splash-tagline">Kitab Digital · Ponpes Darussa'adah</div>
      <div class="kunuz-splash-track">
        <span class="kunuz-splash-dot"></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kunuz-splash {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  background:
    radial-gradient(68% 46% at 50% 42%, rgba(255, 255, 255, 0.16), transparent 70%),
    linear-gradient(145deg, #2ecc71 0%, #27ae60 55%, #188647 100%);
  color: #ffffff;
  will-change: clip-path, opacity;
}

.kunuz-splash-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 24px;
  will-change: transform, opacity;
}

.kunuz-splash-logo {
  width: 96px;
  height: 96px;
  border-radius: 24px;
  object-fit: cover;
  box-shadow: 0 22px 44px -14px rgba(11, 36, 22, 0.5);
  animation: kunuzSplashPop 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.kunuz-splash-title {
  margin-top: 20px;
  font-family: var(--serif);
  font-size: 46px;
  line-height: 1;
  letter-spacing: -0.02em;
  color: #ffffff;
  animation: kunuzSplashPop 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.16s both;
}

.kunuz-splash-tagline {
  margin-top: 8px;
  font-size: 15px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.92);
  animation: kunuzSplashPop 0.55s ease 0.28s both;
}

.kunuz-splash-track {
  position: relative;
  margin-top: 38px;
  width: 184px;
  height: 0;
  border-top: 2px dashed rgba(255, 255, 255, 0.48);
}

.kunuz-splash-dot {
  position: absolute;
  top: -5px;
  left: 0;
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 0 14px rgba(255, 255, 255, 0.9);
  animation: kunuzSplashRun 1.35s cubic-bezier(0.65, 0, 0.35, 1) 0.15s both;
}

@keyframes kunuzSplashPop {
  from {
    opacity: 0;
    transform: scale(0.86) translateY(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes kunuzSplashRun {
  from {
    left: 0;
  }
  to {
    left: calc(100% - 10px);
  }
}
</style>
