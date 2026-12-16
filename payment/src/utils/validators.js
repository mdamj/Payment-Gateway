import { CARD_TYPE } from '../types/payment.js'
import { detectCardType, onlyDigits } from './formatters.js'

export function validateName(name) {
  if (!name.trim()) return 'Cardholder name is required'
  if (!/^\p{L}[\p{L} .'-]+$/u.test(name.trim())) return 'Enter a valid name'
  return ''
}

export function validateCardNumber(value) {
  const digits = onlyDigits(value)
  if (!digits) return 'Card number is required'
  const type = detectCardType(digits)
  if (type === CARD_TYPE.UNKNOWN) return 'Use a Visa, Mastercard or Amex card'
  const length = type === CARD_TYPE.AMEX ? 15 : 16
  return digits.length === length ? '' : `Card number must be ${length} digits`
}

export function validateExpiry(value, now = new Date()) {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value)
  if (!match) return 'Enter expiry as MM/YY'
  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  // Month is 0-based here, so this is the first day after the expiry month
  return new Date(year, month, 1) > now ? '' : 'Card has expired'
}

export function validateCvv(cvv, cardType) {
  const length = cardType === CARD_TYPE.AMEX ? 4 : 3
  return new RegExp(`^\\d{${length}}$`).test(cvv) ? '' : `CVV must be ${length} digits`
}

export function validateAmount(value) {
  return Number(value) > 0 ? '' : 'Enter an amount greater than 0'
}

export function validatePaymentForm(values) {
  return {
    cardholderName: validateName(values.cardholderName),
    cardNumber: validateCardNumber(values.cardNumber),
    expiry: validateExpiry(values.expiry),
    cvv: validateCvv(values.cvv, detectCardType(values.cardNumber)),
    amount: validateAmount(values.amount),
  }
}