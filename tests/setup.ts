import { expect, afterEach, beforeEach } from 'vitest'
import { cleanup } from '@testing-library/vue'
import * as matchers from '@testing-library/jest-dom/matchers'
import { createPinia, setActivePinia } from 'pinia'

// Add jest-dom matchers
expect.extend(matchers)

// Clean up after each test
afterEach(() => {
  cleanup()
  localStorage.clear()
})
  beforeEach(() => {
    setActivePinia(createPinia())
  })