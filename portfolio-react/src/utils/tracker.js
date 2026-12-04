let warnedAboutMissingEndpoint = false

export function trackEvent(event, details = {}) {
  const endpoint = import.meta.env.VITE_GOOGLE_SCRIPT_URL

  if (!endpoint) {
    if (import.meta.env.DEV && !warnedAboutMissingEndpoint) {
      console.warn('Event tracking is disabled: VITE_GOOGLE_SCRIPT_URL is not configured.')
      warnedAboutMissingEndpoint = true
    }
    return
  }

  const payload = {
    event,
    page: window.location.pathname,
    source: new URLSearchParams(window.location.search).get('utm_source')
      || (document.referrer ? new URL(document.referrer).hostname : 'direct'),
    details,
  }

  return fetch(endpoint, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: JSON.stringify(payload),
  }).catch((error) => {
    console.error('Tracking failed:', error)
  })
}
