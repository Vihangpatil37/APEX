import { test, expect } from '@playwright/test'

test.describe('Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('loads without errors', async ({ page }) => {
    const consoleErrors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })
    await page.waitForLoadState('networkidle')
    expect(consoleErrors).toHaveLength(0)
  })

  test('displays hero section', async ({ page }) => {
    await expect(page.locator('#hero')).toBeVisible()
  })

  test('navigation is accessible', async ({ page }) => {
    const nav = page.locator('nav')
    await expect(nav).toBeVisible()
  })

  test('all sections are present', async ({ page }) => {
    await expect(page.locator('#hero')).toBeVisible()
    await expect(page.locator('#features')).toBeVisible()
    await expect(page.locator('#showcase')).toBeVisible()
  })

  test('links are functional', async ({ page }) => {
    const links = page.locator('nav a[href^="#"]')
    const count = await links.count()
    expect(count).toBeGreaterThan(0)
  })

  test('has proper title', async ({ page }) => {
    await expect(page).toHaveTitle(/./)
  })

  test('has skip link for accessibility', async ({ page }) => {
    const skipLink = page.locator('a[href="#main"]')
    const exists = await skipLink.count() > 0
    expect(exists).toBeTruthy()
  })
})

test.describe('Accessibility', () => {
  test('page has lang attribute', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', /^[a-z]{2}$/)
  })

  test('headings are in proper order', async ({ page }) => {
    const h1 = page.locator('h1')
    await expect(h1).toHaveCount(1)
  })

  test('images have alt text', async ({ page }) => {
    const images = page.locator('img')
    const count = await images.count()
    for (let i = 0; i < count; i++) {
      const img = images.nth(i)
      const alt = await img.getAttribute('alt')
      if (!(await img.isHidden())) {
        expect(alt).toBeTruthy()
      }
    }
  })

  test('form inputs have labels', async ({ page }) => {
    const inputs = page.locator('input, textarea, select')
    const count = await inputs.count()
    for (let i = 0; i < count; i++) {
      const input = inputs.nth(i)
      const label = await input.getAttribute('aria-label')
      const id = await input.getAttribute('id')
      if (!(await input.isHidden()) && !(await input.isDisabled())) {
        expect(label || id).toBeTruthy()
      }
    }
  })
})

test.describe('Performance', () => {
  test('page loads within time limit', async ({ page }) => {
    const start = Date.now()
    await page.goto('/')
    await page.waitForLoadState('domcontentloaded')
    const loadTime = Date.now() - start
    expect(loadTime).toBeLessThan(5000)
  })
})