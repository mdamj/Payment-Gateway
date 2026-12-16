import { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { resetPayment, submitPayment } from '../store/paymentSlice.js'

export function usePayment() {
  const dispatch = useDispatch()
  const payloadRef = useRef(null)
  const { status, currentId, history } = useSelector((state) => state.payment)
  const transaction = history.find((item) => item.id === currentId)

  const pay = (values) => {
    payloadRef.current = { ...values, amount: Number(values.amount), transactionId: crypto.randomUUID() }
    dispatch(submitPayment(payloadRef.current))
  }
  const retry = () => dispatch(submitPayment(payloadRef.current))
  const reset = () => {
    payloadRef.current = null
    dispatch(resetPayment())
  }

  return { status, transaction, pay, retry, reset }
}