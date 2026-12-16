import { PAYMENT_STATUS } from '../types/payment.js'

const KEY = 'payment-history'

export function loadHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? []
    // A refresh during processing would otherwise leave it stuck
    return saved.map((tx) => tx.status === PAYMENT_STATUS.PROCESSING
      ? { ...tx, status: PAYMENT_STATUS.TIMEOUT, failureReason: 'Page closed before the payment finished.' }
      : tx)
  } catch {
    return []
  }
}

export function saveHistory(history) {
  try {
    localStorage.setItem(KEY, JSON.stringify(history))
  } catch {
    // Storage is full or blocked: the app still works for this session
  }
}