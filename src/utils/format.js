export function formatPrice(value) {
  return `Rs. ${value.toLocaleString('en-LK', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
}

export function generateOrderId() {
  const stamp = Date.now().toString(36).toUpperCase()
  const rand = Math.floor(Math.random() * 9000 + 1000)
  return `NCA-${stamp}-${rand}`
}
