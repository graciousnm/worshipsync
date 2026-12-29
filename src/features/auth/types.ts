export type MockEmailCodeRequest =
  | { ok: true; email: string }
  | { ok: false; message: string }

export type MockCodeVerification =
  | { ok: true; email: string }
  | { ok: false; message: string }

export type MockSession = {
  email: string
  fullName?: string
  profileComplete: boolean
}
