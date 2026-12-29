import { describe, expect, it, beforeEach } from 'vitest'
import { saveMockSession } from '../../auth/services/mockAuth'
import { saveMockProfile } from './mockOnboarding'

describe('mock onboarding service', () => {
  beforeEach(() => {
    const values = new Map<string, string>()
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      value: {
        localStorage: {
          clear: () => values.clear(),
          getItem: (key: string) => values.get(key) ?? null,
          setItem: (key: string, value: string) => values.set(key, value),
        },
      },
    })
    saveMockSession('musician@example.com')
  })

  it('trims and saves a full name to the mock session', () => {
    expect(saveMockProfile('  Alex   Morgan  ')).toEqual({
      ok: true,
      fullName: 'Alex Morgan',
    })
    expect(JSON.parse(window.localStorage.getItem('worshipsync.mock-session') ?? '{}')).toMatchObject({
      email: 'musician@example.com',
      fullName: 'Alex Morgan',
      profileComplete: true,
    })
  })

  it('rejects an empty name', () => {
    expect(saveMockProfile('   ')).toEqual({
      ok: false,
      message: 'Enter your full name.',
    })
  })
})
