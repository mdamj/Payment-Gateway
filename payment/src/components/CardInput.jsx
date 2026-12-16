import { CARD_TYPE } from '../types/payment.js'
import FormField from './FormField.jsx'

export default function CardInput({ cardType, ...props }) {
  return (
    <FormField label="Card number" inputMode="numeric" autoComplete="cc-number" {...props}>
      {cardType !== CARD_TYPE.UNKNOWN && (
        <span className="rounded border px-2 py-1 text-xs font-semibold capitalize">{cardType}</span>
      )}
    </FormField>
  )
}