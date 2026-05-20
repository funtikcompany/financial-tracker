import UsersDBService from '../models/user/UsersDBService.mjs'
import { prepareToken } from '../../../utils/jwtHelpers.mjs'
import config from '../../../config/default.mjs'

class AuthController {
  static async signup(req, res) {
    try {
      const { email, username, password } = req.body

      // Перевіряємо, чи існує користувач
      const existing = await UsersDBService.findOne({ email })
      if (existing) {
        return res.status(409).json({ error: 'Email already in use', success: false })
      }

      // Створюємо нового користувача
      const savedUser = await UsersDBService.createUser({
        email,
        username,
        password,
      })

      // Формуємо payload для токена
      const userInfo = UsersDBService.getUserAuthInfo(savedUser)

      const token = prepareToken(userInfo, req.headers)

      res.cookie(config.jwtCookieName, token, {
        httpOnly: true,
        sameSite: config.cookieSameSite,
        secure: config.cookieSecure,
        maxAge: config.cookieMaxAge,
      })

      res.status(201).json({
        result: 'Signed up successfully',
        user: userInfo,
        success: true,
      })
    } catch (err) {
      res.status(500).json({ error: 'Signup error', success: false })
    }
  }

  static async login(req, res) {
    try {
      // Знаходимо користувача з populated type
      const user = await UsersDBService.findUser({ email: req.body.email })

      if (!user) {
        return res.status(401).json({ error: 'Email or password is incorrect' })
      }

      const isValid = await user.validPassword(req.body.password)
      if (!isValid) {
        return res.status(401).json({ error: 'Email or password is incorrect' })
      }

      // Формуємо payload
      const userInfo = UsersDBService.getUserAuthInfo(user)

      const token = prepareToken(userInfo, req.headers)

      res.cookie(config.jwtCookieName, token, {
        httpOnly: true,
        sameSite: config.cookieSameSite,
        secure: config.cookieSecure,
        maxAge: config.cookieMaxAge,
      })

      res.json({
        result: 'Authorized',
        user: userInfo,
        success: true,
      })
    } catch (err) {
      res.status(500).json({ error: 'Login error', success: false })
    }
  }

  // Endpoint для отримання поточного користувача
  static async currentUser(req, res) {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' })
    }
    // req.user вже містить декодовані дані, але якщо треба свіжі з бази:
    // const user = await UsersDBService.findUserById(req.user.id);
    // return res.json(UsersDBService.getUserAuthInfo(user));

    // Поки що повертаємо те, що в токені (як було раніше, але красивіше)
    res.json({
      id: req.user.id,
      username: req.user.username,
      email: req.user.email,
      type: req.user.type,
    })
  }

  // Endpoint для logout
  static async logout(req, res) {
    res.clearCookie(config.jwtCookieName, {
      httpOnly: true,
      sameSite: config.cookieSameSite,
      secure: config.cookieSecure,
    })
    res.json({ result: 'Logged out' })
  }
}

export default AuthController
