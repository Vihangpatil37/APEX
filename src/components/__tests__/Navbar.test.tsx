import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import Navbar from '../Navbar';

describe('Navbar', () => {
  it('renders logo and navigation links', async () => {
    render(<Navbar />);
    
    // Wait for the mounted state animation delay
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
    });

    expect(screen.getByText('APEX F1')).toBeDefined();
    expect(screen.getAllByText('Engineering').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Performance').length).toBeGreaterThan(0);
  });

  it('updates background on scroll', async () => {
    render(<Navbar />);
    
    // Initial state (not scrolled)
    const nav = screen.getByRole('navigation');
    expect(nav.className).toContain('bg-transparent');

    // Simulate scroll
    act(() => {
      window.scrollY = 100;
      window.dispatchEvent(new Event('scroll'));
    });

    expect(nav.className).toContain('bg-black/95');
  });

  it('toggles mobile menu', () => {
    render(<Navbar />);
    
    const menuButton = screen.getByRole('navigation').querySelector('.lg\\:hidden');
    expect(menuButton).toBeTruthy();

    if (menuButton) {
      fireEvent.click(menuButton);
      // Check if EXPERIENCE is now visible in the mobile menu
      expect(screen.getAllByText('EXPERIENCE').length).toBeGreaterThan(0);
    }
  });
});
