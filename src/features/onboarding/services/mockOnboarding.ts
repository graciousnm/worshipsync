import { getMockSession } from '../../auth/services/mockAuth'

export type MockProfileSave =
  | { ok: true; fullName: string }
  | { ok: false; message: string }

export function saveMockProfile(fullName: string): MockProfileSave {
  const normalizedName = fullName.trim().replace(/\s+/g, ' ')
  if (!normalizedName) {
    return { ok: false, message: 'Enter your full name.' }
  }

  const session = getMockSession()
  if (!session) {
    return { ok: false, message: 'Your mock session has expired.' }
  }

  window.localStorage.setItem('worshipsync.mock-session', JSON.stringify({
    ...session,
    fullName: normalizedName,
    profileComplete: true,
  }))

  return { ok: true, fullName: normalizedName }
}
