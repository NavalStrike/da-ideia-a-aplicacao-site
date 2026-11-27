// Change to your shop's currency: an ISO 4217 code (for example 'USD',
// 'EUR', 'GBP') and the number format of your language (for example
// 'en-GB').
export const CURRENCY = { code: 'USD', locale: 'en-US' }

export function money(value) {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: 'currency',
    currency: CURRENCY.code,
  }).format(Number(value))
}

export function basketTotal(basket, products) {
  return products.reduce(
    (sum, p) => sum + (basket[p.id] || 0) * Number(p.price),
    0,
  )
}

export function validateOrder(basket, address) {
  const items = Object.values(basket).filter(q => q > 0)
  if (items.length === 0) return 'Pick at least one item.'
  if (address.trim().length < 5) return 'Enter the delivery address.'
  return null
}

export function itemsToSend(basket) {
  return Object.entries(basket)
    .filter(([, q]) => q > 0)
    .map(([id, q]) => ({ product_id: Number(id), quantity: q }))
}
