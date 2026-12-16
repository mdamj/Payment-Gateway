import { usePaymentForm } from '../hooks/usePaymentForm.js'
import { CURRENCIES } from '../types/payment.js'
import CardInput from './CardInput.jsx'
import CardPreview from './CardPreview.jsx'
import FormField from './FormField.jsx'

export default function PaymentForm({ onPay }) {
  const { values, cardType, cvvLength, isValid, fieldProps, handleChange } = usePaymentForm()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (isValid) onPay(values)
  }

  return (
    <div className="grid items-start gap-8 md:grid-cols-2">
      <CardPreview {...values} cardType={cardType} />
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField label="Cardholder name" autoComplete="cc-name" {...fieldProps('cardholderName')} />
        <CardInput cardType={cardType} {...fieldProps('cardNumber')} />
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Expiry (MM/YY)" inputMode="numeric" autoComplete="cc-exp" {...fieldProps('expiry')} />
          <FormField label="CVV" type="password" inputMode="numeric" autoComplete="cc-csc" maxLength={cvvLength} {...fieldProps('cvv')} />
        </div>
        <div className="grid grid-cols-[6rem_1fr] items-start gap-4">
          <label className="text-sm font-medium">
            Currency
            <select name="currency" value={values.currency} onChange={handleChange} className="mt-1 block w-full rounded-lg border border-slate-400 px-2 py-2">
              {CURRENCIES.map((code) => <option key={code}>{code}</option>)}
            </select>
          </label>
          <FormField label="Amount" inputMode="decimal" {...fieldProps('amount')} />
        </div>
        <button type="submit" disabled={!isValid} className="w-full rounded-lg bg-teal-800 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
          Pay now
        </button>
      </form>
    </div>
  )
}