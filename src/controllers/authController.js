const jwt = require('jsonwebtoken')
const User = require('../models/User')

const createToken = user => {
  const data = { id: user._id, role: user.role }
  const options = { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  return jwt.sign(data, process.env.JWT_SECRET, options)
}

const register = async (req, res, next) => {
  try {
    const name = req.body.name
    const email = req.body.email
    const password = req.body.password

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' })
    }

    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(409).json({ message: 'Email already exists' })
    }

    const user = await User.create({ name, email, password })
    const token = createToken(user)

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    next(error)
  }
}

const login = async (req, res, next) => {
  try {
    const email = req.body.email
    const password = req.body.password

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const user = await User.findOne({ email }).select('+password')

    if (!user || !(await user.checkPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const token = createToken(user)

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    next(error)
  }
}

const profile = async (req, res) => {
  res.json({ user: req.user })
}

module.exports = { register, login, profile }
