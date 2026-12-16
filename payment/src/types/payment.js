export const PAYMENT_STATUS = Object.freeze({
  IDLE: 'idle',
  PROCESSING: 'processing',
  SUCCESS: 'success',
  FAILED: 'failed',
  TIMEOUT: 'timeout',
})

export const CARD_TYPE = Object.freeze({
  VISA: 'visa',
  MASTERCARD: 'mastercard',
  AMEX: 'amex',
  UNKNOWN: 'unknown',
})

export const CURRENCIES = Object.freeze(['INR', 'USD'])

export const MAX_ATTEMPTS = 3
export const TIMEOUT_MS = 6000

/**
 * @typedef {Object} PaymentPayload
 * @property {string} transactionId
 * @property {string} cardholderName
 * @property {string} cardNumber
 * @property {string} expiry  MM/YY
 * @property {string} cvv
 * @property {number} amount
 * @property {'INR'|'USD'} currency
 */

/**
 * Saved in history. Never holds the full card number or CVV.
 * @typedef {Object} Transaction
 * @property {string} id
 * @property {number} amount
 * @property {'INR'|'USD'} currency
 * @property {string} status  one of PAYMENT_STATUS
 * @property {number} attempts
 * @property {string} cardType  one of CARD_TYPE
 * @property {string} last4
 * @property {string} [failureReason]
 * @property {string} timestamp  ISO date
 */