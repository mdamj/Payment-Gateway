import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { processPayment } from '../services/paymentService.js'
import { MAX_ATTEMPTS, PAYMENT_STATUS } from '../types/payment.js'
import { detectCardType, onlyDigits } from '../utils/formatters.js'
import { loadHistory } from '../utils/storage.js'

export const submitPayment = createAsyncThunk('payment/submit', processPayment, {
  // Blocks double submits, a 4th attempt and re-paying a successful transaction
  condition: (payload, { getState }) => {
    const { status, history } = getState().payment
    const tx = history.find((item) => item.id === payload.transactionId)
    return status !== PAYMENT_STATUS.PROCESSING
      && tx?.status !== PAYMENT_STATUS.SUCCESS
      && (tx?.attempts ?? 0) < MAX_ATTEMPTS
  },
})

const paymentSlice = createSlice({
  name: 'payment',
  initialState: { status: PAYMENT_STATUS.IDLE, currentId: null, history: loadHistory() },
  reducers: {
    resetPayment: (state) => {
      state.status = PAYMENT_STATUS.IDLE
      state.currentId = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitPayment.pending, (state, { meta }) => {
        const payload = meta.arg
        state.status = PAYMENT_STATUS.PROCESSING
        state.currentId = payload.transactionId

        const tx = state.history.find((item) => item.id === payload.transactionId)
        if (tx) {
          tx.attempts += 1
          tx.status = PAYMENT_STATUS.PROCESSING
          delete tx.failureReason
        } else {
          state.history.unshift({
            id: payload.transactionId,
            amount: payload.amount,
            currency: payload.currency,
            status: PAYMENT_STATUS.PROCESSING,
            attempts: 1,
            cardType: detectCardType(payload.cardNumber),
            last4: onlyDigits(payload.cardNumber).slice(-4),
            timestamp: new Date().toISOString(),
          })
        }
      })
      .addCase(submitPayment.fulfilled, (state, { meta, payload }) => {
        state.status = payload.status
        const tx = state.history.find((item) => item.id === meta.arg.transactionId)
        tx.status = payload.status
        tx.failureReason = payload.reason
      })
  },
})

export const { resetPayment } = paymentSlice.actions
export default paymentSlice.reducer