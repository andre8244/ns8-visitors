import { describe, expect, it } from 'vitest'
import { isChristmasTime } from '../../app/utils/season'

describe('Christmas time', () => {
  it('goes from 1 December to 6 January, both included', () => {
    expect(isChristmasTime(new Date(2026, 10, 30, 23, 59))).toBe(false)
    expect(isChristmasTime(new Date(2026, 11, 1, 0, 0))).toBe(true)
    expect(isChristmasTime(new Date(2026, 11, 31, 12, 0))).toBe(true)
    expect(isChristmasTime(new Date(2027, 0, 6, 23, 59))).toBe(true)
    expect(isChristmasTime(new Date(2027, 0, 7, 0, 0))).toBe(false)
  })
})
