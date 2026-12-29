import { describe, expect, it } from 'vitest'
import { MOCK_VERIFICATION_CODE, requestMockEmailCode, verifyMockCode } from './mockAuth'

describe('mock authentication service', () => {
  it('normalizes a valid email before requesting a code', () => {
    expect(requestMockEmailCode('  MUSICIAN@EXAMPLE.COM ')).toEqual({
      ok: true,
      email: 'musician@example.com',
    })
  })

  it('rejects an invalid email without sending a code', () => {
    expect(requestMockEmailCode('not-an-email')).toEqual({
      ok: false,
      message: 'Enter a valid email address.',
    })
  })

  it('accepts the documented development verification code', () => {
    expect(verifyMockCode('musician@example.com', MOCK_VERIFICATION_CODE)).toEqual({
      ok: true,
      email: 'musician@example.com',
    })
  })

  it('rejects an incorrect verification code', () => {
    expect(verifyMockCode('musician@example.com', '000000')).toEqual({
      ok: false,
      message: 'That verification code is not valid.',
    })
  })
})
