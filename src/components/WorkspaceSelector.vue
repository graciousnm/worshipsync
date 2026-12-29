<script setup lang="ts">
import { Check, ChevronDown, UsersRound } from '@lucide/vue'
import type { Workspace } from '../features/songs/types'

defineProps<{
  currentWorkspace: Workspace
  workspaces: Workspace[]
}>()

const emit = defineEmits<{
  select: [workspace: Workspace]
}>()

const isOpen = defineModel<boolean>('open', { default: false })
</script>

<template>
  <div class="workspace-selector">
    <button
      class="workspace-trigger"
      type="button"
      :aria-expanded="isOpen"
      aria-haspopup="menu"
      @click="isOpen = !isOpen"
    >
      <UsersRound
        :size="16"
        :stroke-width="1.8"
        aria-hidden="true"
      />
      <span>{{ currentWorkspace.name }}</span>
      <ChevronDown
        :size="14"
        :stroke-width="1.8"
        aria-hidden="true"
      />
    </button>

    <div
      v-if="isOpen"
      class="workspace-menu"
      role="menu"
      aria-label="Workspaces"
    >
      <button
        v-for="workspace in workspaces"
        :key="workspace.id"
        class="workspace-option"
        type="button"
        role="menuitem"
        @click="emit('select', workspace); isOpen = false"
      >
        <span>
          <strong>{{ workspace.name }}</strong>
          <small>{{ workspace.type === 'personal' ? 'Personal' : workspace.role }}</small>
        </span>
        <Check
          v-if="workspace.id === currentWorkspace.id"
          :size="16"
          aria-hidden="true"
        />
      </button>
    </div>
  </div>
</template>
