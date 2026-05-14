import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Newsletter from '../Newsletter';

describe('Newsletter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    global.fetch = vi.fn();
    vi.stubEnv('VITE_NEWSLETTER_ENDPOINT', 'https://api.example.com/newsletter');
  });

  it('shows error on invalid email', async () => {
    render(<Newsletter />);
    const input = screen.getByPlaceholderText(/Enter your email address/i);
    const button = screen.getByRole('button');

    fireEvent.change(input, { target: { value: 'invalid-email' } });
    fireEvent.click(button);

    expect(await screen.findByText(/INVALID EMAIL FORMAT/i)).toBeDefined();
  });

  it('handles successful subscription', async () => {
    // Mock successful fetch
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    });

    render(<Newsletter />);
    const input = screen.getByPlaceholderText(/Enter your email address/i);
    const button = screen.getByRole('button');

    fireEvent.change(input, { target: { value: 'test@example.com' } });
    fireEvent.click(button);

    // Should show loading then success
    await waitFor(() => {
      expect(screen.getByText(/SUBSCRIPTION CONFIRMED/i)).toBeDefined();
    });
  });

  it('handles API failure', async () => {
    // Mock failed fetch
    (global.fetch as any).mockRejectedValueOnce(new Error('Network error'));

    render(<Newsletter />);
    const input = screen.getByPlaceholderText(/Enter your email address/i);
    const button = screen.getByRole('button');

    fireEvent.change(input, { target: { value: 'test@example.com' } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/> CONNECTION FAILED - RETRY LATER/i)).toBeDefined();
    });
  });
});
