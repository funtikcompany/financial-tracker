import { Sanitizer } from '../../../../utils/sanitizer.mjs'
const userAllowedFields = ['username', 'password', 'email']

export function sanitizeUserInput(input) {
  return new Sanitizer(userAllowedFields).sanitizeInput(input)
}

export default sanitizeUserInput