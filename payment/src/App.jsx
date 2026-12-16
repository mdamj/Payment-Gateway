import PaymentForm from './components/PaymentForm.jsx'

export default function App() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl p-4">
      <h1 className="mb-6 text-2xl font-semibold">Payment Gateway</h1>
      <PaymentForm onPay={() => {}} />
    </main>
  )
}