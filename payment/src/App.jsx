import PaymentForm from './components/PaymentForm.jsx'
import { usePayment } from './hooks/usePayment.js'
import { MAX_ATTEMPTS, PAYMENT_STATUS } from './types/payment.js'

export default function App() {
  const { status, transaction, pay, retry, reset } = usePayment()
  const canRetry = [PAYMENT_STATUS.FAILED, PAYMENT_STATUS.TIMEOUT].includes(status)
    && transaction.attempts < MAX_ATTEMPTS

  return (
    <main className="mx-auto min-h-screen max-w-5xl p-4">
      <h1 className="mb-6 text-2xl font-semibold">Payment Gateway</h1>
      {status === PAYMENT_STATUS.IDLE ? (
        <PaymentForm onPay={pay} />
      ) : (
        <div className="space-y-3">
          <p>{status}: attempt {transaction.attempts} of {MAX_ATTEMPTS}</p>
          {canRetry && <button onClick={retry} className="mr-4 underline">Retry</button>}
          {status !== PAYMENT_STATUS.PROCESSING && <button onClick={reset} className="underline">New payment</button>}
        </div>
      )}
    </main>
  )
}