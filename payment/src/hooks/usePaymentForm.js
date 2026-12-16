import { useState } from 'react'
import { CARD_TYPE } from '../types/payment.js'
import { detectCardType, formatAmount, formatCardNumber, formatExpiry, onlyDigits } from '../utils/formatters.js'
import { validatePaymentForm } from '../utils/validators.js'

const initialValues = { cardholderName: '', cardNumber: '', expiry: '', cvv: '', amount: '', currency: 'INR' }

const formatters = {
  cardNumber: formatCardNumber,
  expiry: formatExpiry,
  cvv: (value) => onlyDigits(value).slice(0, 4),
  amount: formatAmount,
}

export function usePaymentForm() {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})

  const cardType = detectCardType(values.cardNumber)
  const errors = validatePaymentForm(values)
  const isValid = Object.values(errors).every((error) => !error)

  const handleChange = ({ target: { name, value } }) => {
    const format = formatters[name]
    setValues((prev) => ({ ...prev, [name]: format ? format(value) : value }))
  }

  const handleBlur = ({ target: { name } }) => {
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  const fieldProps = (name) => ({
    name,
    value: values[name],
    error: touched[name] ? errors[name] : '',
    onChange: handleChange,
    onBlur: handleBlur,
  })

  return { values, cardType, cvvLength: cardType === CARD_TYPE.AMEX ? 4 : 3, isValid, fieldProps, handleChange }
}