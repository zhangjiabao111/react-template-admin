import { describe, it, expect } from 'vitest'
import { debounce, throttle, formatDateTime, generateUUID } from '@utils/func'

describe('Utility Functions', () => {
  describe('debounce', () => {
    it('should debounce function calls', async () => {
      let counter = 0
      const increment = debounce(() => counter++, 100)

      increment()
      increment()
      increment()

      expect(counter).toBe(0)

      await new Promise((resolve) => setTimeout(resolve, 150))
      expect(counter).toBe(1)
    })
  })

  describe('throttle', () => {
    it('should throttle function calls', async () => {
      let counter = 0
      const increment = throttle(() => counter++, 100)

      increment()
      increment()
      increment()

      expect(counter).toBe(1)

      await new Promise((resolve) => setTimeout(resolve, 150))
      increment()
      expect(counter).toBe(2)
    })
  })

  describe('formatDateTime', () => {
    it('should format date correctly', () => {
      const date = new Date('2024-01-15T10:30:45')
      const formatted = formatDateTime(date, 'YYYY-MM-DD HH:mm:ss')

      expect(formatted).toBe('2024-01-15 10:30:45')
    })

    it('should use default format', () => {
      const date = new Date('2024-01-15T10:30:45')
      const formatted = formatDateTime(date)

      expect(formatted).toContain('2024-01-15')
    })
  })

  describe('generateUUID', () => {
    it('should generate valid UUID', () => {
      const uuid = generateUUID()
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/

      expect(uuidRegex.test(uuid)).toBe(true)
    })

    it('should generate unique UUIDs', () => {
      const uuids = new Set()
      for (let i = 0; i < 100; i++) {
        uuids.add(generateUUID())
      }

      expect(uuids.size).toBe(100)
    })
  })
})
