import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import CookieConsent from '../CookieConsent';

describe('CookieConsent', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders when no consent is found', async () => {
    render(<CookieConsent />);
    
    // The component has a 1000ms delay before showing
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 1100));
    });

    expect(screen.getByText(/COOKIE CONSENT/i)).toBeDefined();
  });

  it('hides and sets localStorage on accept', async () => {
    render(<CookieConsent />);
    
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 1100));
    });

    const acceptButton = screen.getByText(/Accept/i);
    fireEvent.click(acceptButton);

    expect(localStorage.getItem('gdpr_consent')).toBe('true');
    // It should start hiding (transition-opacity)
  });
});
