import { useRef } from 'react'
import PaymentForm from './components/PaymentForm.jsx'
import StatusScreen from './components/StatusScreen.jsx'
import { usePayment } from './hooks/usePayment.js'
import { PAYMENT_STATUS } from './types/payment.js'

export default function App() {
  const { status, transaction, pay, retry, reset } = usePayment()
  const titleRef = useRef(null)

  const startOver = () => {
    reset()
    titleRef.current.focus()
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl p-4">
      <h1 ref={titleRef} tabIndex={-1} className="mb-6 text-2xl font-semibold">Payment Gateway</h1>
      {status === PAYMENT_STATUS.IDLE ? (
        <PaymentForm onPay={pay} />
      ) : (
        <StatusScreen status={status} transaction={transaction} onRetry={retry} onReset={startOver} />
      )}
    </main>
  )
}