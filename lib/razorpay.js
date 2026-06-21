// ─── CLIENT SIDE: Load Razorpay script ────────────────────────────────────────
export function loadRazorpay() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true)
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

// ─── CLIENT SIDE: Open Razorpay checkout ─────────────────────────────────────
export async function openRazorpayCheckout({ orderId, amount, name, description, prefill, onSuccess, onFailure }) {
  const loaded = await loadRazorpay()
  if (!loaded) {
    alert('Razorpay failed to load. Check your internet connection.')
    return
  }

  const options = {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    amount: amount * 100, // Razorpay takes amount in paise
    currency: 'INR',
    name: 'PlayHop',
    description,
    order_id: orderId,
    prefill: {
      name: prefill?.name || '',
      contact: prefill?.phone || '',
      email: prefill?.email || '',
    },
    theme: { color: '#ff6b35' },
    handler: (response) => {
      // response = { razorpay_payment_id, razorpay_order_id, razorpay_signature }
      onSuccess(response)
    },
    modal: {
      ondismiss: () => {
        if (onFailure) onFailure('Payment cancelled')
      }
    }
  }

  const rzp = new window.Razorpay(options)
  rzp.open()
}
