import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import App from '../App'

describe('App', () => {
  beforeEach(() => {
    render(<App />)
  })

  it('renders without crashing', async () => {
    await waitFor(() => {
      expect(screen.getAllByText(/2025 Season/i).length).toBeGreaterThan(0)
    })
  })

  it('renders navigation', async () => {
    await waitFor(() => {
      expect(screen.getByRole('navigation')).toBeTruthy()
    })
  })

  it('has correct lang attribute', () => {
    const html = document.documentElement
    expect(html.lang).toBe('en')
  })
})