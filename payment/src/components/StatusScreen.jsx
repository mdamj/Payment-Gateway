import { useEffect, useRef, useState } from 'react'
import { MAX_ATTEMPTS, PAYMENT_STATUS } from '../types/payment.js'
import { formatMoney } from '../utils/formatters.js'

const TITLES = {
  [PAYMENT_STATUS.PROCESSING]: 'Processing payment',
  [PAYMENT_STATUS.SUCCESS]: 'Payment successful',
  [PAYMENT_STATUS.FAILED]: 'Payment failed',
  [PAYMENT_STATUS.TIMEOUT]: 'Payment timed out',
}

function SlowNotice() {
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  return <p role="status">{slow ? 'This is taking longer than usual.' : 'Please don’t close this page.'}</p>
}

export default function StatusScreen({ status, transaction, onRetry, onReset }) {
  const headingRef = useRef(null)
  const processing = status === PAYMENT_STATUS.PROCESSING
  const unsuccessful = status === PAYMENT_STATUS.FAILED || status === PAYMENT_STATUS.TIMEOUT
  const canRetry = unsuccessful && transaction.attempts < MAX_ATTEMPTS

  useEffect(() => {
    headingRef.current.focus()
  }, [status])

  return (
    <section className="mx-auto max-w-md space-y-3 rounded-xl border border-slate-300 p-6 text-center">
      <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold">{TITLES[status]}</h2>
      {processing && (
        <>
          <span aria-hidden="true" className="mx-auto block h-8 w-8 animate-spin rounded-full border-4 border-teal-800 border-t-transparent motion-reduce:animate-none" />
          <SlowNotice />
        </>
      )}
      <p className="text-2xl">{formatMoney(transaction.amount, transaction.currency)}</p>
      {unsuccessful && <p>{transaction.failureReason}</p>}
      <p className="text-sm">Attempt {transaction.attempts} of {MAX_ATTEMPTS}</p>
      <p className="break-all text-xs">Transaction ID: {transaction.id}</p>
      {unsuccessful && !canRetry && (
        <p role="alert" className="font-medium text-red-600">All {MAX_ATTEMPTS} attempts have failed. Try another card or contact your bank.</p>
      )}
      {canRetry && (
        <button type="button" onClick={onRetry} className="w-full rounded-lg bg-teal-800 py-3 font-semibold text-white">Retry payment</button>
      )}
      {!processing && (
        <button type="button" onClick={onReset} className="w-full rounded-lg border border-slate-400 py-3">New payment</button>
      )}
    </section>
  )
}