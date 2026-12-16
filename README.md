# Payment Gateway UI

A card payment flow built in React with a mock gateway. No third-party payment SDK is used.

**Live demo:** https://payment-gateway-pied-pi.vercel.app

## Features
- Card form with per-field validation
- Card number auto-formatting and Visa, Mastercard and Amex detection
- Expiry and CVV checks (4-digit CVV for Amex)
- INR and USD currencies
- Live card preview
- Idle, Processing, Success, Failed and Timeout states
- 6-second timeout using AbortController
- Up to 3 attempts per transaction, reusing the same transaction ID
- Transaction history saved in localStorage, with a details view
- Responsive layout, visible labels, linked error messages and focus management

## Tech stack
React, Vite, JavaScript, Redux Toolkit, Tailwind CSS

## Setup
Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/mdamj/Payment-Gateway.git
cd Payment-Gateway/payment
npm install
npm run dev
```

Open http://localhost:5173. For a production build, run `npm run build`.

## Test cards
Use any name, a future expiry such as 12/29, and any amount above 0.

| Card | Number | CVV |
|---|---|---|
| Visa | 4242 4242 4242 4242 | 123 |
| Mastercard | 5555 5555 5555 4444 | 123 |
| Amex | 3782 822463 10005 | 1234 |

The outcome is random and does not depend on the card used.

## Mock gateway
| Outcome | Chance | Response time |
|---|---|---|
| Success | about 60% | 2 seconds |
| Failed, with a reason | about 25% | 2 seconds |
| Slow response | about 15% | 8 seconds, aborted by the app at 6 seconds |

Going offline produces a separate network error message.

## Folder structure
    payment/src/
      components/   UI: form, inputs, card preview, status screen, history
      hooks/        Form and payment logic
      services/     Mock gateway and timeout handling
      store/        Redux store and payment slice
      types/        Constants and JSDoc data shapes
      utils/        Formatting, validation and storage

## Design decisions
- **Redux Toolkit:** state changes are explicit, and `createAsyncThunk` handles the async lifecycle.
- **Double submission:** the thunk blocks a new request while one is processing.
- **Idempotency:** `crypto.randomUUID()` creates one ID per payment, and retries update the same history entry.
- **Card data:** the full number and CVV are never saved. History keeps the card type and last 4 digits.
- **DevTools:** Redux DevTools is disabled so card details don't appear in it.

## Assumptions and limitations
- The 3-attempt limit includes the first attempt.
- Card numbers are grouped in fours for all types, as the brief specifies.
- Card numbers are not checked with the Luhn algorithm.
- A payment cannot be retried after a page refresh or after starting a new payment.
- A payment interrupted by a refresh is marked as timed out.
- Editing the middle of a card number may move the cursor to the end.
- There are no automated tests.
