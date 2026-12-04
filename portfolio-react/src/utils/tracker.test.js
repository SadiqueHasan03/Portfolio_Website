import { afterEach, describe, expect, it, vi } from 'vitest'
import { trackEvent } from './tracker'

describe('trackEvent', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('sends event data to the configured Apps Script URL', async () => {
    vi.stubEnv('VITE_GOOGLE_SCRIPT_URL', 'https://script.google.com/macros/s/test/exec')
    window.history.replaceState({}, '', '/projects')
    const fetch = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('fetch', fetch)

    await trackEvent('project_view', { project: 'Portfolio' })

    expect(fetch).toHaveBeenCalledWith(
      'https://script.google.com/macros/s/test/exec',
      expect.objectContaining({
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({
          event: 'project_view',
          page: '/projects',
          details: { project: 'Portfolio' },
        }),
      }),
    )
  })

  it('does not make a request when the endpoint is not configured', () => {
    vi.stubEnv('VITE_GOOGLE_SCRIPT_URL', '')
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    vi.spyOn(console, 'warn').mockImplementation(() => {})

    trackEvent('page_view')

    expect(fetch).not.toHaveBeenCalled()
  })
})
