export const INSTALL_DISMISS_KEY = 'training-hub:install-dismissed'

/** "Not now" hides the offer for 30 days. */
export const INSTALL_SNOOZE_MS = 30 * 24 * 60 * 60 * 1000

export type InstallOffer = 'native' | 'ios'

export function parseDismissedAt(raw: string | null): number | null {
  if (raw == null || raw.trim() === '') return null
  const value = Number(raw)
  return Number.isFinite(value) && value > 0 ? value : null
}

export function isInstallSnoozed(dismissedAt: number | null, now: number): boolean {
  return dismissedAt != null && now - dismissedAt < INSTALL_SNOOZE_MS
}

export function isIosBrowser(userAgent: string, maxTouchPoints = 0): boolean {
  if (/iPhone|iPad|iPod/i.test(userAgent)) return true
  return /Macintosh/i.test(userAgent) && maxTouchPoints > 1
}

export function installOffer(input: {
  installed: boolean
  dismissedAt: number | null
  now: number
  nativePrompt: boolean
  ios: boolean
}): InstallOffer | null {
  if (input.installed || isInstallSnoozed(input.dismissedAt, input.now)) return null
  if (input.nativePrompt) return 'native'
  if (input.ios) return 'ios'
  return null
}
