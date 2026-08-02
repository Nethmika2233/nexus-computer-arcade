export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function isValidPhone(value) {
  return /^[+\d][\d\s-]{6,}$/.test(value.trim())
}
