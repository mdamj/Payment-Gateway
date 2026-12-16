const FAILURE_REASONS = ['Insufficient funds', 'Card declined by bank', 'Incorrect card details']

export function mockGateway(payload, signal) {
  return new Promise((resolve, reject) => {
    const abortError = () => new DOMException('Request aborted', 'AbortError')

    if (signal?.aborted) return reject(abortError())
    if (!navigator.onLine) return reject(new TypeError('Network unavailable'))

    const roll = Math.random()
    const delay = roll < 0.85 ? 2000 : 8000

    const onAbort = () => {
      clearTimeout(timer)
      reject(abortError())
    }

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      if (roll >= 0.6 && roll < 0.85) {
        const reason = FAILURE_REASONS[Math.floor(Math.random() * FAILURE_REASONS.length)]
        resolve({ status: 'failed', transactionId: payload.transactionId, reason })
      } else {
        // Includes the slow 15%, which the client aborts before it arrives
        resolve({ status: 'success', transactionId: payload.transactionId })
      }
    }, delay)

    signal?.addEventListener('abort', onAbort, { once: true })
  })
}