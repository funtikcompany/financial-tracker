import { parseAccessBearer } from '../utils/jwtHelpers.mjs'
import config from '../config/default.mjs'

// Список відкритих шляхів (не потребують авторизації)
const openPaths = [
  '/api/v1/auth/login',
  '/api/v1/auth/signup',
  '/api/v1/auth/refresh',
  '/api/v1/products',
  '/api/v1/users',
  // Allow these to be public? Maybe not users
]

// Middleware для перевірки ролей (приклад: тільки admin)
export function requireRole(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ result: 'Forbidden: insufficient rights' })
    }
    next()
  }
}

// Middleware для аутентифікації
export function authenticate(req, res, next) {
  if (openPaths.includes(req.path)) {
    return next()
  }
  try {
    const authHeader = req.headers.authorization
    if (!authHeader) {
      return res.status(401).json({ result: 'No token provided' })
    }
    req.user = parseAccessBearer(authHeader, req.headers)
    next()
  } catch (err) {
    return res.status(401).json({ result: 'Access Denied', error: err.message })
  }
}

// Головна функція для підключення middleware
const auth = (app) => {
  // Підключення middleware для аутентифікації
  app.use(authenticate)
}

export default auth
