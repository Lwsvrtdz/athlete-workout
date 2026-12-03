import { INSTALL_DISMISS_KEY, installOffer, isInstallSnoozed, isIosBrowser, parseDismissedAt, type InstallOffer } from '~/utils/install'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const OFFER_DELAY_MS = 800

let deferred: BeforeInstallPromptEvent | null = null

export function useInstallPrompt() {
  const open = ref(false)
  const mode = ref<InstallOffer | null>(null)
  let offerTimer = 0

  function dismissedAt(): number | null {
    try {
      return parseDismissedAt(localStorage.getItem(INSTALL_DISMISS_KEY))
    } catch {
      return null
    }
  }

  function snooze() {
    try {
      localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now()))
    } catch {
      // The offer still closes for this visit when storage is blocked.
    }
  }

  function installed(): boolean {
    const display = window.matchMedia('(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)').matches
    const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true
    return display || iosStandalone
  }

  function sync() {
    mode.value = installOffer({
      installed: installed(),
      dismissedAt: dismissedAt(),
      now: Date.now(),
      nativePrompt: deferred !== null,
      ios: isIosBrowser(navigator.userAgent, navigator.maxTouchPoints),
    })
    open.value = mode.value !== null
  }

  function schedule() {
    window.clearTimeout(offerTimer)
    offerTimer = window.setTimeout(sync, OFFER_DELAY_MS)
  }

  function onBeforeInstall(event: Event) {
    if (installed()) return
    event.preventDefault()
    if (isInstallSnoozed(dismissedAt(), Date.now())) return
    deferred = event as BeforeInstallPromptEvent
    schedule()
  }

  function onInstalled() {
    deferred = null
    open.value = false
    mode.value = null
  }

  if (import.meta.client) {
    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
  }

  onMounted(schedule)

  onUnmounted(() => {
    window.clearTimeout(offerTimer)
    window.removeEventListener('beforeinstallprompt', onBeforeInstall)
    window.removeEventListener('appinstalled', onInstalled)
  })

  async function accept() {
    if (!deferred) return
    try {
      await deferred.prompt()
      const choice = await deferred.userChoice
      deferred = null
      open.value = false
      if (choice.outcome === 'dismissed') snooze()
    } catch {
      // Leave the offer open when the browser refuses the prompt.
    }
  }

  function dismiss() {
    deferred = null
    snooze()
    open.value = false
  }

  return { open, mode, accept, dismiss }
}
