import User from './User.mjs'
import MongooseCRUDManager from '../MongooseCRUDManager.mjs'

class UsersDBService extends MongooseCRUDManager {
  async getList(filters) {
    try {
      const res = await super.getList(filters, { password: 0 }, ['type'])
      return res
    } catch (error) {
      return []
    }
  }
  async findUser(filter) {
    return await this.findOne(filter, {}, ['type'])
  }

  async createUser(data) {
    const user = await this.create(data)
    return await user.populate('type')
  }

  getUserAuthInfo(user) {
    const userType = user.type && user.type.title ? user.type.title : null
    return {
      id: user._id,
      username: user.username,
      email: user.email,
      type: userType,
    }
  }
}

export default new UsersDBService(User)
