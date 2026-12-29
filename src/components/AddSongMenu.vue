<script setup lang="ts">
import { FilePlus2, Upload } from '@lucide/vue'

defineProps<{
  canManage: boolean
}>()

const isOpen = defineModel<boolean>({ default: false })
</script>

<template>
  <div class="add-song-menu">
    <button
      class="primary-button"
      type="button"
      :aria-expanded="isOpen"
      aria-haspopup="menu"
      @click="isOpen = !isOpen"
    >
      <span aria-hidden="true">+</span>
      Add song
    </button>

    <div
      v-if="isOpen"
      class="action-menu"
      role="menu"
      aria-label="Add song actions"
    >
      <button
        class="action-menu-item"
        type="button"
        role="menuitem"
        :disabled="!canManage"
      >
        <FilePlus2
          :size="17"
          aria-hidden="true"
        />
        <span>
          <strong>Create song</strong>
          <small>Write a new chord chart.</small>
        </span>
      </button>
      <button
        class="action-menu-item"
        type="button"
        role="menuitem"
        :disabled="!canManage"
      >
        <Upload
          :size="17"
          aria-hidden="true"
        />
        <span>
          <strong>Import songs</strong>
          <small>Import existing chord charts.</small>
        </span>
      </button>
    </div>
  </div>
</template>
