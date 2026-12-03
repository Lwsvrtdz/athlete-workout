import { describe, expect, it } from 'vitest'
import {
  INSTALL_SNOOZE_MS,
  installOffer,
  isInstallSnoozed,
  isIosBrowser,
  parseDismissedAt,
} from '../utils/install'

const now = Date.parse('2026-12-04T00:00:00Z')

describe('parseDismissedAt', () => {
  it('reads a timestamp and ignores anything else', () => {
    expect(parseDismissedAt(null)).toBeNull()
    expect(parseDismissedAt('')).toBeNull()
    expect(parseDismissedAt('later')).toBeNull()
    expect(parseDismissedAt('0')).toBeNull()
    expect(parseDismissedAt(String(now))).toBe(now)
  })
})

describe('isInstallSnoozed', () => {
  it('hides the offer for 30 days after Not now', () => {
    expect(isInstallSnoozed(null, now)).toBe(false)
    expect(isInstallSnoozed(now - INSTALL_SNOOZE_MS + 1, now)).toBe(true)
    expect(isInstallSnoozed(now - INSTALL_SNOOZE_MS, now)).toBe(false)
  })
})

describe('isIosBrowser', () => {
  it('recognises iPhone, iPad and iPadOS desktop mode', () => {
    expect(isIosBrowser('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)')).toBe(true)
    expect(isIosBrowser('Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)')).toBe(true)
    expect(isIosBrowser('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5)).toBe(true)
    expect(isIosBrowser('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 0)).toBe(false)
    expect(isIosBrowser('Mozilla/5.0 (Linux; Android 14)')).toBe(false)
  })
})

describe('installOffer', () => {
  const ready = { installed: false, dismissedAt: null, now, nativePrompt: false, ios: false }

  it('stays quiet when the app is already installed or recently dismissed', () => {
    expect(installOffer({ ...ready, installed: true, nativePrompt: true, ios: true })).toBeNull()
    expect(installOffer({ ...ready, dismissedAt: now - 1000, nativePrompt: true })).toBeNull()
  })

  it('uses the browser install prompt when one is available', () => {
    expect(installOffer({ ...ready, nativePrompt: true, ios: true })).toBe('native')
  })

  it('explains the Safari steps on iPhone when the browser has no install prompt', () => {
    expect(installOffer({ ...ready, ios: true })).toBe('ios')
    expect(installOffer(ready)).toBeNull()
    expect(installOffer({ ...ready, dismissedAt: now - INSTALL_SNOOZE_MS, ios: true })).toBe('ios')
  })
})
