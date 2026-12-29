<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import logoUrl from '../assets/worshipsync-logo.svg'
import {
  MOCK_VERIFICATION_CODE,
  saveMockSession,
  verifyMockCode,
} from '../features/auth/services/mockAuth'

const route = useRoute()
const router = useRouter()
const email = computed(() => String(route.query.email ?? ''))
const code = ref<string[]>(Array.from({ length: 6 }, () => ''))
const codeInputs = ref<HTMLInputElement[]>([])
const errorMessage = ref('')
const isLoading = ref(false)
const resendRemaining = ref(0)
const isCodeComplete = computed(() => code.value.every((digit) => digit.length === 1))
let resendTimer: number | undefined

function setCodeInput(element: HTMLInputElement | null, index: number) {
  if (element) {
    codeInputs.value[index] = element
  }
}

function focusCodeInput(index: number) {
  codeInputs.value[index]?.focus()
}

function handleInput(index: number, event: Event) {
  const input = event.target as HTMLInputElement
  const digits = input.value.replace(/\D/g, '')
  if (digits.length > 1) {
    code.value = Array.from({ length: 6 }, (_, digitIndex) => digits[index + digitIndex] ?? '')
    input.value = code.value[index] ?? ''
    void nextTick(() => focusCodeInput(Math.min(index + digits.length, 6) - 1))
    errorMessage.value = ''
    return
  }

  const value = digits.slice(-1)
  code.value[index] = value
  input.value = value
  errorMessage.value = ''

  if (value && index < code.value.length - 1) {
    focusCodeInput(index + 1)
  }
}

function handleKeydown(index: number, event: KeyboardEvent) {
  if (event.key === 'Backspace' && !code.value[index] && index > 0) {
    focusCodeInput(index - 1)
  }
}

function handlePaste(event: ClipboardEvent) {
  const pastedCode = event.clipboardData?.getData('text').replace(/\D/g, '').slice(0, 6) ?? ''
  if (!pastedCode) {
    return
  }

  code.value = Array.from({ length: 6 }, (_, index) => pastedCode[index] ?? '')
  errorMessage.value = ''
  void nextTick(() => focusCodeInput(Math.min(pastedCode.length, 6) - 1))
}

async function verifyCode() {
  if (isLoading.value || !isCodeComplete.value) {
    return
  }

  errorMessage.value = ''
  const result = verifyMockCode(email.value, code.value.join(''))
  if (!result.ok) {
    errorMessage.value = result.message
    return
  }

  isLoading.value = true
  await new Promise((resolve) => window.setTimeout(resolve, 350))
  saveMockSession(result.email)
  isLoading.value = false
  await router.push('/auth/profile')
}

function changeEmail() {
  void router.push('/auth/email')
}

function resendCode() {
  if (resendRemaining.value > 0 || isLoading.value) {
    return
  }

  code.value = Array.from({ length: 6 }, () => '')
  errorMessage.value = ''
  resendRemaining.value = 30
  focusCodeInput(0)

  resendTimer = window.setInterval(() => {
    resendRemaining.value -= 1
    if (resendRemaining.value <= 0 && resendTimer !== undefined) {
      window.clearInterval(resendTimer)
      resendTimer = undefined
    }
  }, 1000)
}

onBeforeUnmount(() => {
  if (resendTimer !== undefined) {
    window.clearInterval(resendTimer)
  }
})
</script>

<template>
  <main class="auth-screen">
    <section
      class="auth-content"
      aria-labelledby="otp-title"
    >
      <div class="auth-branding">
        <img
          :src="logoUrl"
          width="32"
          height="32"
          alt=""
          aria-hidden="true"
        >
        <h1 id="otp-title">
          WorshipSync
        </h1>
      </div>

      <form
        class="auth-form otp-form"
        novalidate
        @submit.prevent="verifyCode"
      >
        <div class="otp-heading">
          <strong>Enter verification code</strong>
          <span>{{ email }}</span>
        </div>

        <div
          class="otp-inputs"
          role="group"
          aria-label="Six-digit verification code"
          @paste.prevent="handlePaste"
        >
          <input
            v-for="(_, index) in code"
            :key="index"
            :ref="(element) => setCodeInput(element as HTMLInputElement, index)"
            :value="code[index]"
            type="text"
            inputmode="numeric"
            pattern="[0-9]*"
            maxlength="1"
            :aria-label="`Verification digit ${index + 1} of 6`"
            :autocomplete="index === 0 ? 'one-time-code' : 'off'"
            @input="handleInput(index, $event)"
            @keydown="handleKeydown(index, $event)"
          >
        </div>

        <p
          v-if="errorMessage"
          class="auth-message auth-message--error"
          role="alert"
        >
          {{ errorMessage }}
        </p>

        <button
          class="primary-button auth-submit"
          type="submit"
          :disabled="isLoading || !isCodeComplete"
        >
          {{ isLoading ? 'Verifying…' : 'Verify code' }}
        </button>

        <div class="otp-actions">
          <button
            type="button"
            @click="changeEmail"
          >
            Change email
          </button>
          <button
            type="button"
            :disabled="isLoading || resendRemaining > 0"
            @click="resendCode"
          >
            Resend code<span v-if="resendRemaining"> ({{ resendRemaining }}s)</span>
          </button>
        </div>

        <p class="visually-hidden">
          Development verification code: {{ MOCK_VERIFICATION_CODE }}
        </p>
      </form>
    </section>
  </main>
</template>
