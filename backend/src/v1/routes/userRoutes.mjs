import express from 'express'
import UserController from '../controllers/userController.mjs'
import { signupSchema, validate } from '../validators/user/userValidator.mjs'

const router = express.Router()

router.get('/', UserController.usersList)

router.post(
  '/signup',
  validate(signupSchema),
  UserController.registerUser,
)

router.delete('/', UserController.deleteUser)

export default router
