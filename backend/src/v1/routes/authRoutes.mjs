import express from 'express'

import AuthController from '../controllers/authController.mjs'
import {
  signupSchema,
  loginSchema,
  validate,
} from '../validators/user/userValidator.mjs'

const router = express.Router()

router.post('/signup', validate(signupSchema), AuthController.signup)
router.post('/login', validate(loginSchema), AuthController.login)
// Оновити access token за refresh-cookie
router.post('/refresh', AuthController.refresh)
// Отримати поточного користувача
router.get('/user', AuthController.currentUser)
// Logout
router.post('/logout', AuthController.logout)

export default router
