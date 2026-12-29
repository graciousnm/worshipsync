<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import logoUrl from '../assets/worshipsync-logo.svg'
import { saveMockProfile } from '../features/onboarding/services/mockOnboarding'

const router = useRouter()
const fullName = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

async function submitProfile() {
  if (isLoading.value) {
    return
  }

  errorMessage.value = ''
  const result = saveMockProfile(fullName.value)
  if (!result.ok) {
    errorMessage.value = result.message
    return
  }

  isLoading.value = true
  await new Promise((resolve) => window.setTimeout(resolve, 250))
  isLoading.value = false
  fullName.value = result.fullName
  await router.push('/onboarding/workspace')
}
</script>

<template>
  <main class="auth-screen">
    <section
      class="auth-content"
      aria-labelledby="profile-title"
    >
      <div class="auth-branding">
        <img
          :src="logoUrl"
          width="32"
          height="32"
          alt=""
          aria-hidden="true"
        >
        <h1 id="profile-title">
          WorshipSync
        </h1>
      </div>

      <form
        class="auth-form profile-form"
        novalidate
        @submit.prevent="submitProfile"
      >
        <h2>Set up your profile</h2>
        <label for="full-name">Full name</label>
        <input
          id="full-name"
          v-model="fullName"
          name="fullName"
          type="text"
          autocomplete="name"
          placeholder="Enter your name"
          :aria-invalid="Boolean(errorMessage)"
          :aria-describedby="errorMessage ? 'profile-error' : undefined"
        >
        <p
          v-if="errorMessage"
          id="profile-error"
          class="auth-message auth-message--error"
          role="alert"
        >
          {{ errorMessage }}
        </p>

        <button
          class="primary-button auth-submit"
          type="submit"
          :disabled="isLoading"
        >
          {{ isLoading ? 'Saving…' : 'Continue' }}
        </button>
      </form>
    </section>
  </main>
</template>
