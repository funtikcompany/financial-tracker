import dotenv from 'dotenv'
dotenv.config()

export default Object.freeze({
  databaseName: process.env.DATABASE_NAME,
  databaseUrl: process.env.MONGODB_URL,
  mongoURI: `${process.env.MONGODB_URL}${process.env.DATABASE_NAME}`,
  port: process.env.PORT,
  jwtCookieName: 'jwt_token',
  cookieMaxAge: 60 * 60 * 1000, // 1 hour
  cookieSecure: process.env.NODE_ENV === 'production',
  cookieSameSite: 'lax',
  jwtSecret: process.env.JWT_SECRET || 'default_jwt_secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '60m',
})
