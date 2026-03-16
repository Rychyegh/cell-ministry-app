export interface AuthUser {
  id: string
  fullName: string
  email: string
}

export interface StoredUser extends AuthUser {
  passwordHash: string
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const bytes = new Uint8Array(hashBuffer)
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function makeId(): string {
  return Math.random().toString(16).slice(2) + Date.now().toString(16)
}

