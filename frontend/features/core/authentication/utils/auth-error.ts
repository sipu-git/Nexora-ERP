export function getAuthErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) return error.message
  return 'Authentication failed. Check your details and try again.'
}
