# Development Guidelines

This document outlines the coding standards and best practices for this project.

## TypeScript Guidelines

### Strict Mode

This project uses TypeScript's strict mode. All types must be explicitly defined.

### Type Definitions

```typescript
// Good
interface Props {
  title: string;
  onClick: () => void;
}

// Avoid
interface Props {
  title: string;
  onClick: () => void;
  [key: string]: any;
}
```

### Type Safety

- Use `unknown` instead of `any`
- Prefer `type` over `interface` for unions and intersections
- Use type guards for runtime checks

## React Patterns

### Component Structure

```typescript
import React, { useState, useEffect } from 'react'

interface Props {
  title: string
  onClick?: () => void
}

export const Component: React.FC<Props> = ({ title, onClick }) => {
  const [state, setState] = useState(false)

  useEffect(() => {
    // Effect logic
  }, [])

  return (
    <div>
      <h1>{title}</h1>
    </div>
  )
}

export default Component
```

### Custom Hooks

```typescript
export function useHook() {
  const [state, setState] = useState(false)

  // Return tuple for state + setter
  // Return object for complex return types
  return { state, setState }
}
```

### Event Handlers

```typescript
const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
  event.preventDefault()
  onClick()
}
```

## File Organization

### Imports Order

1. React imports
2. External libraries
3. Internal components
4. Custom hooks
5. Utilities
6. Types
7. Styles

```typescript
// 1. React
import React, { useState, useEffect } from 'react'

// 2. External
import { useQuery } from '@tanstack/react-query'
import { ChevronRight } from 'lucide-react'

// 3. Internal
import Component from '@/components/Component'

// 4. Hooks
import { useHook } from '@/hooks/useHook'

// 5. Utilities
import { formatDate } from '@/utils/format'

// 6. Types
import { Type } from '@/types/type'

// 7. Styles
import './component.css'
```

### Naming Conventions

- **Components**: PascalCase (e.g., `HeroSection.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useMagnetic.ts`)
- **Utilities**: camelCase (e.g., `formatDate.ts`)
- **Types**: PascalCase (e.g., `UserType.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_ENDPOINTS.ts`)
- **CSS Classes**: kebab-case (e.g., `.hero-section`)

## Testing Guidelines

### Unit Tests

```typescript
import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import Component from './Component'

describe('Component', () => {
  beforeEach(() => {
    render(<Component title="Test" />)
  })

  it('renders title', () => {
    expect(screen.getByText('Test')).toBeInTheDocument()
  })
})
```

### E2E Tests

```typescript
import { test, expect } from '@playwright/test'

test('user flow', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
})
```

## Performance Guidelines

### Lazy Loading

All route components should be lazy loaded:

```typescript
const Component = lazy(() => import('./Component'))
```

### Memoization

Use `React.memo` for expensive components:

```typescript
export default React.memo(ExpensiveComponent)
```

### WebGL Cleanup

Always clean up Three.js resources:

```typescript
useEffect(() => {
  // Setup
  return () => {
    renderer.dispose()
    geometry.dispose()
    material.dispose()
  }
}, [])
```

## Accessibility Guidelines

### Semantic HTML

- Use `<main>`, `<nav>`, `<header>`, `<footer>` etc.
- Proper heading hierarchy (single `<h1>`)
- Skip navigation link

### ARIA

- Only use when necessary
- Ensure keyboard accessibility
- Test with screen readers

### Focus Management

- Visible focus indicators
- Logical tab order
- Focus trapping in modals

## Git Guidelines

### Commit Messages

```
feat: add new feature
fix: resolve bug
docs: update documentation
style: formatting changes
refactor: code restructuring
test: add tests
chore: maintenance
```

### Branch Naming

```
feature/add-component
fix/resolve-issue
hotfix/critical-fix
```

## Code Review Checklist

- [ ] TypeScript types are correct
- [ ] No `any` types used
- [ ] Components are accessible
- [ ] Tests pass
- [ ] No console errors
- [ ] Proper error handling
- [ ] Performance considerations
- [ ] Follows naming conventions

## Security Guidelines

### Sanitization

- Sanitize user inputs
- Use proper validation
- Implement CSRF protection

### Secrets

- Never commit secrets
- Use environment variables
- Validate env vars at runtime