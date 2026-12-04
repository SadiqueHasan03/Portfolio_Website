import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactSection from './ContactSection'
import { trackEvent } from '../../utils/tracker'

const formMock = vi.hoisted(() => ({
  state: { succeeded: false, submitting: false, errors: null },
  handleSubmit: vi.fn(),
}))

vi.mock('@formspree/react', () => ({
  useForm: () => [formMock.state, formMock.handleSubmit],
  ValidationError: () => null,
}))

vi.mock('../../utils/tracker', () => ({
  trackEvent: vi.fn(),
}))

describe('ContactSection email tracking', () => {
  beforeEach(() => {
    formMock.state = { succeeded: false, submitting: false, errors: null }
    formMock.handleSubmit.mockClear()
    trackEvent.mockClear()
  })

  it('stores the consented email only after the contact message succeeds', async () => {
    const user = userEvent.setup()
    const { container, rerender } = render(<ContactSection />)

    await user.type(screen.getByLabelText('Email'), 'visitor@example.com')
    await user.click(screen.getByLabelText(/stored in a private Google Sheet/i))
    fireEvent.submit(container.querySelector('form'))

    expect(formMock.handleSubmit).toHaveBeenCalled()
    expect(trackEvent).not.toHaveBeenCalled()

    formMock.state = { succeeded: true, submitting: false, errors: null }
    rerender(<ContactSection />)

    await waitFor(() => {
      expect(trackEvent).toHaveBeenCalledWith('contact_form_submit', {
        email: 'visitor@example.com',
      })
    })
  })
})
