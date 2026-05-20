import UsersDBService from '../models/user/UsersDBService.mjs'
import TypesDBService from '../models/type/TypesDBService.mjs'
import sanitizeUserInput from '../validators/user/userSanitize.mjs'

class UserController {
  static async usersList(req, res) {
    try {
      const filters = {}
      for (const key in req.query) {
        if (req.query[key]) filters[key] = req.query[key]
      }

      const dataList = await UsersDBService.getList(filters)
      res.status(200).json({
        users: dataList,
        user: req.user,
      })
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

  static async registerUser(req, res) {
    try {
      const dataObj = sanitizeUserInput(req.validated ?? req.body)
      if (req.file) dataObj.img = req.file.filename

      if (req.params.id) {
        await UsersDBService.update(req.params.id, dataObj)
      } else {
        await UsersDBService.create(dataObj)
      }

      res.status(200).json({ message: 'User registered successfully' })
    } catch (err) {
      res.status(500).json({ errors: [{ msg: err.message }] })
    }
  }

  static async deleteUser(req, res) {
    try {
      await UsersDBService.deleteById(req.body.id)
      res.status(200).json({ success: true })
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to delete user' })
    }
  }
}

export default UserController
