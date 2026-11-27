import { describe, expect, test } from 'vitest'
import { itemsToSend, basketTotal, validateOrder, money } from './rules'

const products = [
  { id: 1, price: '45.00' },
  { id: 2, price: '60.00' },
]

describe('basket rules', () => {
  test('total adds price × quantity', () => {
    expect(basketTotal({ 1: 2, 2: 1 }, products)).toBe(150)
  })
  test('empty basket is refused', () => {
    expect(validateOrder({}, '12 Flower Street')).toBe(
      'Pick at least one item.',
    )
  })
  test('short address is refused', () => {
    expect(validateOrder({ 1: 1 }, 'St')).toBe(
      'Enter the delivery address.',
    )
  })
  test('valid order passes', () => {
    expect(validateOrder({ 1: 1 }, '12 Flower Street')).toBeNull()
  })
  test('items in the function format', () => {
    expect(itemsToSend({ 1: 2, 2: 0 })).toEqual([
      { product_id: 1, quantity: 2 },
    ])
  })
  test('money is shown in US dollars', () => {
    expect(money(45)).toBe('$45.00')
  })
})
