<script setup lang="ts">
import { ListMusic, Radio, Settings, Music2 } from '@lucide/vue'

const navigationItems = [
  { label: 'Songs', to: '/songs', icon: Music2 },
  { label: 'Setlists', to: '/setlists', icon: ListMusic },
  { label: 'Live', to: '/live', icon: Radio },
  { label: 'Settings', to: '/settings', icon: Settings },
]
</script>

<template>
  <nav
    class="bottom-navigation"
    aria-label="Main navigation"
  >
    <RouterLink
      v-for="item in navigationItems"
      :key="item.to"
      :to="item.to"
      class="navigation-item"
      active-class="navigation-item--active"
    >
      <component
        :is="item.icon"
        :size="18"
        :stroke-width="1.8"
        aria-hidden="true"
      />
      <span>{{ item.label }}</span>
    </RouterLink>
  </nav>
</template>
