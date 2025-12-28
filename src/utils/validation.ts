export function validateEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

export function validatePassword(password: string): boolean {
  return password.length >= 6
}

export function validateMeetingTime(startTime: Date, endTime: Date): boolean {
  return startTime < endTime && startTime > new Date()
}
