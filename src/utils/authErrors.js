const AUTH_ERROR_MAP = {
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/user-not-found': 'No account found with that email.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/email-already-in-use': 'This email is already in use.',
  'auth/weak-password': 'Password is too weak. Use at least 6 characters.',
};

export function getAuthErrorMessage(code) {
  return AUTH_ERROR_MAP[code] || 'Authentication failed. Please try again.';
}

export default AUTH_ERROR_MAP;
