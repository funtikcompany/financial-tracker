import jwt from 'jsonwebtoken'

import config from '../config/default.mjs'

const expiresIn = config.jwtExpiresIn
const tokenKey = config.jwtSecret

export function parseBearer(bearer, headers) {
  let token
  if (bearer && bearer.startsWith('Bearer ')) {
    token = bearer.slice(7)
  } else {
    throw new Error('No Bearer token')
  }
  return verifyToken(token, headers)
}

export function verifyToken(token, headers) {
  try {
    const decoded = jwt.verify(token, prepareSecret(headers))
    return decoded
  } catch (err) {
    throw new Error('Invalid token')
  }
}

export function prepareToken(data, headers) {
  return jwt.sign(data, prepareSecret(headers), {
    expiresIn,
  })
}

function prepareSecret(headers) {
  return (
    tokenKey +
    (headers['user-agent'] || '') +
    (headers['accept-language'] || '')
  )
}
