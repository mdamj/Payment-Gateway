import { CARD_TYPE } from '../types/payment.js'

export const onlyDigits = (value) => value.replace(/\D/g, '')

export function detectCardType(cardNumber) {
  const digits = onlyDigits(cardNumber)
  if (/^4/.test(digits)) return CARD_TYPE.VISA
  if (/^3[47]/.test(digits)) return CARD_TYPE.AMEX
  if (/^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/.test(digits)) {
    return CARD_TYPE.MASTERCARD
  }
  return CARD_TYPE.UNKNOWN
}

export function formatCardNumber(value) {
  const maxLength = detectCardType(value) === CARD_TYPE.AMEX ? 15 : 16
  const digits = onlyDigits(value).slice(0, maxLength)
  return digits.replace(/(.{4})(?=.)/g, '$1 ')
}

export function formatExpiry(value) {
  const digits = onlyDigits(value).slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

export function formatAmount(value) {
  const [whole, ...rest] = value.replace(/[^\d.]/g, '').split('.')
  return rest.length ? `${whole}.${rest.join('').slice(0, 2)}` : whole
}

export const formatMoney = (amount, currency) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency }).format(amount)