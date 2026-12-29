<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ArrowDownAZ, Check, ChevronRight, MoreVertical, Search, X } from '@lucide/vue'
import BottomNavigation from '../components/BottomNavigation.vue'
import AddSongMenu from '../components/AddSongMenu.vue'
import WorkspaceSelector from '../components/WorkspaceSelector.vue'
import {
  canManageSongs,
  filterSongs,
  getSongsForWorkspace,
  getWorkspaces,
  sortSongs,
} from '../features/songs/services/songLibrary'
import type { SongSort, Workspace } from '../features/songs/types'

const workspaces = getWorkspaces()
const currentWorkspace = ref<Workspace>(workspaces[0])
const workspaceMenuOpen = ref(false)
const addSongMenuOpen = ref(false)
const overflowMenuOpen = ref(false)
const searchQuery = ref('')
const sortDirection = ref<SongSort>('asc')
const selectionMode = ref(false)
const selectedSongIds = ref<string[]>([])

const allSongs = computed(() => getSongsForWorkspace(currentWorkspace.value.id))
const visibleSongs = computed(() =>
  sortSongs(filterSongs(allSongs.value, searchQuery.value), sortDirection.value),
)
const canManage = computed(() => canManageSongs(currentWorkspace.value))
const selectedCount = computed(() => selectedSongIds.value.length)

function closeMenusOnOutsideClick(event: MouseEvent) {
  const target = event.target
  if (!(target instanceof Element)) {
    return
  }

  if (!target.closest('.workspace-selector')) {
    workspaceMenuOpen.value = false
  }
  if (!target.closest('.add-song-menu')) {
    addSongMenuOpen.value = false
  }
  if (!target.closest('.overflow-container')) {
    overflowMenuOpen.value = false
  }
}

function selectWorkspace(workspace: Workspace) {
  currentWorkspace.value = workspace
  selectedSongIds.value = []
  selectionMode.value = false
  searchQuery.value = ''
  addSongMenuOpen.value = false
}

function toggleSelection(songId: string) {
  selectedSongIds.value = selectedSongIds.value.includes(songId)
    ? selectedSongIds.value.filter((id) => id !== songId)
    : [...selectedSongIds.value, songId]
}

function enterSelectionMode() {
  selectionMode.value = true
  overflowMenuOpen.value = false
}

function exitSelectionMode() {
  selectionMode.value = false
  selectedSongIds.value = []
}

function toggleSortDirection() {
  sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
}

watch(currentWorkspace, () => {
  selectedSongIds.value = []
})

onMounted(() => document.addEventListener('pointerdown', closeMenusOnOutsideClick))
onBeforeUnmount(() => document.removeEventListener('pointerdown', closeMenusOnOutsideClick))
</script>

<template>
  <div class="app-screen">
    <main class="songs-screen">
      <header class="screen-header">
        <WorkspaceSelector
          v-model:open="workspaceMenuOpen"
          :current-workspace="currentWorkspace"
          :workspaces="workspaces"
          @select="selectWorkspace"
        />

        <div class="overflow-container">
          <button
            class="icon-button"
            type="button"
            aria-label="More song actions"
            :aria-expanded="overflowMenuOpen"
            aria-haspopup="menu"
            @click="overflowMenuOpen = !overflowMenuOpen"
          >
            <MoreVertical
              :size="19"
              aria-hidden="true"
            />
          </button>

          <div
            v-if="overflowMenuOpen"
            class="overflow-menu"
            role="menu"
          >
            <button
              type="button"
              role="menuitem"
              @click="enterSelectionMode"
            >
              <Check
                :size="16"
                aria-hidden="true"
              />
              Select songs
            </button>
          </div>
        </div>
      </header>

      <section
        class="songs-content"
        aria-labelledby="songs-heading"
      >
        <div class="page-heading-row">
          <h1 id="songs-heading">
            Songs
          </h1>
          <AddSongMenu
            v-if="canManage"
            v-model="addSongMenuOpen"
            :can-manage="canManage"
          />
        </div>

        <label class="search-field">
          <Search
            :size="17"
            aria-hidden="true"
          />
          <span class="visually-hidden">Search songs</span>
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search songs..."
          >
          <button
            v-if="searchQuery"
            class="search-clear"
            type="button"
            aria-label="Clear search"
            @click="searchQuery = ''"
          >
            <X
              :size="16"
              aria-hidden="true"
            />
          </button>
        </label>

        <div
          v-if="selectionMode"
          class="selection-toolbar"
          aria-live="polite"
        >
          <strong>{{ selectedCount }} selected</strong>
          <div class="selection-actions">
            <button
              v-if="canManage"
              type="button"
              disabled
            >
              Copy songs
            </button>
            <button
              v-if="canManage"
              type="button"
              disabled
            >
              Add to setlist
            </button>
            <button
              class="toolbar-done"
              type="button"
              @click="exitSelectionMode"
            >
              Done
            </button>
          </div>
        </div>

        <div
          v-else
          class="list-meta"
        >
          <span>{{ visibleSongs.length }} {{ visibleSongs.length === 1 ? 'song' : 'songs' }}</span>
          <button
            type="button"
            class="sort-button"
            @click="toggleSortDirection"
          >
            <span>Title {{ sortDirection === 'asc' ? 'A–Z' : 'Z–A' }}</span>
            <ArrowDownAZ
              :size="15"
              aria-hidden="true"
            />
          </button>
        </div>

        <div
          v-if="visibleSongs.length"
          class="song-list"
          aria-label="Songs"
        >
          <div
            v-for="song in visibleSongs"
            :key="song.id"
            class="song-row"
          >
            <label
              v-if="selectionMode"
              class="song-checkbox"
            >
              <input
                type="checkbox"
                :checked="selectedSongIds.includes(song.id)"
                :aria-label="`Select ${song.title}`"
                @change="toggleSelection(song.id)"
              >
              <span aria-hidden="true" />
            </label>
            <div class="song-details">
              <strong>{{ song.title }}</strong>
              <span v-if="song.artist">{{ song.artist }}</span>
            </div>
            <span class="song-key">{{ song.key }}</span>
            <ChevronRight
              class="song-chevron"
              :size="17"
              aria-hidden="true"
            />
          </div>
        </div>

        <div
          v-else
          class="empty-state"
          role="status"
        >
          <p>{{ searchQuery ? 'No songs match your search.' : 'No songs in this workspace yet.' }}</p>
          <button
            v-if="searchQuery"
            type="button"
            @click="searchQuery = ''"
          >
            Clear search
          </button>
          <button
            v-else-if="canManage"
            type="button"
            @click="addSongMenuOpen = true"
          >
            Add a song
          </button>
        </div>
      </section>
    </main>

    <BottomNavigation />
  </div>
</template>
