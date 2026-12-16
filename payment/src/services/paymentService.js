import { PAYMENT_STATUS, TIMEOUT_MS } from '../types/payment.js'
import { mockGateway } from './mockGateway.js'

export async function processPayment(payload) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const response = await mockGateway(payload, controller.signal)
    return response.status === 'success'
      ? { status: PAYMENT_STATUS.SUCCESS }
      : { status: PAYMENT_STATUS.FAILED, reason: response.reason }
  } catch (error) {
    if (error.name === 'AbortError') {
      return { status: PAYMENT_STATUS.TIMEOUT, reason: 'The bank took too long to respond.' }
    }
    return { status: PAYMENT_STATUS.FAILED, reason: 'Network problem. Check your connection and try again.' }
  } finally {
    clearTimeout(timer)
  }
}