import { CARD_TYPE } from '../types/payment.js'

export default function CardPreview({ cardholderName, cardNumber, expiry, cardType }) {
  return (
    <section aria-label="Card preview" className="flex aspect-[1.586] w-full max-w-sm flex-col justify-between rounded-2xl bg-gradient-to-br from-teal-900 to-slate-900 p-5 text-white shadow-lg">
      <div className="flex justify-between">
        <span className="h-8 w-11 rounded-md bg-amber-300" aria-hidden="true" />
        <span className="font-semibold capitalize">{cardType === CARD_TYPE.UNKNOWN ? '' : cardType}</span>
      </div>
      <p className="font-mono text-lg tracking-wider sm:text-xl">{cardNumber || '•••• •••• •••• ••••'}</p>
      <div className="flex justify-between gap-4 text-sm">
        <p className="truncate">{cardholderName || 'Cardholder name'}</p>
        <p className="font-mono">{expiry || 'MM/YY'}</p>
      </div>
    </section>
  )
}