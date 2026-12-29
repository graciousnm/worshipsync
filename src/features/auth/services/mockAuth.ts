import type { MockCodeVerification, MockEmailCodeRequest, MockSession } from '../types'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const MOCK_VERIFICATION_CODE = '123456'

export function requestMockEmailCode(email: string): MockEmailCodeRequest {
  const normalizedEmail = email.trim().toLocaleLowerCase()

  if (!emailPattern.test(normalizedEmail)) {
    return { ok: false, message: 'Enter a valid email address.' }
  }

  return { ok: true, email: normalizedEmail }
}

export function verifyMockCode(email: string, code: string): MockCodeVerification {
  if (code !== MOCK_VERIFICATION_CODE) {
    return { ok: false, message: 'That verification code is not valid.' }
  }

  return { ok: true, email }
}

export function saveMockSession(email: string): void {
  const session: MockSession = {
    email,
    profileComplete: false,
  }
  window.localStorage.setItem('worshipsync.mock-session', JSON.stringify(session))
}

export function getMockSession(): MockSession | null {
  const storedSession = window.localStorage.getItem('worshipsync.mock-session')
  if (!storedSession) {
    return null
  }

  try {
    const session = JSON.parse(storedSession) as Partial<MockSession>
    if (typeof session.email !== 'string') {
      return null
    }

    return {
      email: session.email,
      fullName: typeof session.fullName === 'string' ? session.fullName : undefined,
      profileComplete: session.profileComplete === true,
    }
  } catch {
    return {
      email: storedSession,
      profileComplete: true,
    }
  }
}

export function hasMockSession(): boolean {
  return getMockSession() !== null
}
