<script setup>
import HeroSection from '@/components/HeroSection.vue'
import FeaturesShowcase from '@/components/FeaturesShowcase.vue'
import SupportBanner from '@/components/SupportBanner.vue'
import DownloadSection from '@/components/DownloadSection.vue'
import { useReveal } from '@/composables/useReveal'

useReveal()
</script>

<template>
  <div>
    <HeroSection />
    <FeaturesShowcase />
    <SupportBanner />
    <DownloadSection />
  </div>
</template>
