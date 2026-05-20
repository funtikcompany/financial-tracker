import session from 'express-session'

const sessionConfig = session({
  secret: process.env.SESSION_SECRET || 'default_session_secret',
  resave: false,
  saveUninitialized: false,
})

export default sessionConfig
