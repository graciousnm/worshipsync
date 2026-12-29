<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import logoUrl from '../assets/worshipsync-logo.svg'
import { requestMockEmailCode } from '../features/auth/services/mockAuth'

const router = useRouter()
const email = ref('')
const errorMessage = ref('')
const statusMessage = ref('')
const isLoading = ref(false)

async function submitEmail() {
  if (isLoading.value) {
    return
  }

  errorMessage.value = ''
  statusMessage.value = ''

  const result = requestMockEmailCode(email.value)
  if (!result.ok) {
    errorMessage.value = result.message
    return
  }

  isLoading.value = true
  await new Promise((resolve) => window.setTimeout(resolve, 350))
  isLoading.value = false
  email.value = result.email
  await router.push({ path: '/auth/otp', query: { email: result.email } })
}
</script>

<template>
  <main class="auth-screen">
    <section
      class="auth-content"
      aria-labelledby="auth-title"
    >
      <div class="auth-branding">
        <img
          :src="logoUrl"
          width="32"
          height="32"
          alt=""
          aria-hidden="true"
        >
        <h1 id="auth-title">
          WorshipSync
        </h1>
      </div>

      <form
        class="auth-form"
        novalidate
        @submit.prevent="submitEmail"
      >
        <label for="email">Email address</label>
        <input
          id="email"
          v-model="email"
          name="email"
          type="email"
          inputmode="email"
          autocomplete="email"
          placeholder="you@example.com"
          :aria-invalid="Boolean(errorMessage)"
          :aria-describedby="errorMessage ? 'email-error' : undefined"
        >
        <p
          v-if="errorMessage"
          id="email-error"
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
          {{ isLoading ? 'Sending…' : 'Continue' }}
        </button>

        <p
          v-if="statusMessage"
          class="auth-message auth-message--success"
          role="status"
        >
          {{ statusMessage }}
        </p>
        <p
          v-else
          class="auth-helper"
        >
          We'll send you a verification code.
        </p>
      </form>
    </section>
  </main>
</template>
