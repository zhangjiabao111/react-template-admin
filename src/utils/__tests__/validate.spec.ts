import { describe, it, expect } from 'vitest'
import { isExternal, validUsername, validEmail, validPhone } from '../validate'

describe('Validate Utils', () => {
  describe('isExternal', () => {
    it('should return true for external URLs', () => {
      expect(isExternal('https://example.com')).toBe(true)
      expect(isExternal('http://example.com')).toBe(true)
      expect(isExternal('mailto:test@example.com')).toBe(true)
      expect(isExternal('tel:1234567890')).toBe(true)
    })

    it('should return false for internal paths', () => {
      expect(isExternal('/dashboard')).toBe(false)
      expect(isExternal('dashboard')).toBe(false)
    })
  })

  describe('validUsername', () => {
    it('should return true for valid usernames', () => {
      expect(validUsername('admin')).toBe(true)
      expect(validUsername('editor')).toBe(true)
    })

    it('should return false for invalid usernames', () => {
      expect(validUsername('user')).toBe(false)
      expect(validUsername('test')).toBe(false)
    })
  })

  describe('validEmail', () => {
    it('should return true for valid emails', () => {
      expect(validEmail('test@example.com')).toBe(true)
      expect(validEmail('user.name@domain.co.uk')).toBe(true)
    })

    it('should return false for invalid emails', () => {
      expect(validEmail('invalid-email')).toBe(false)
      expect(validEmail('@example.com')).toBe(false)
      expect(validEmail('test@')).toBe(false)
    })
  })

  describe('validPhone', () => {
    it('should return true for valid phone numbers', () => {
      expect(validPhone('13800138000')).toBe(true)
      expect(validPhone('15912345678')).toBe(true)
    })

    it('should return false for invalid phone numbers', () => {
      expect(validPhone('1234567890')).toBe(false)
      expect(validPhone('1380013800')).toBe(false)
      expect(validPhone('138001380000')).toBe(false)
    })
  })
})
