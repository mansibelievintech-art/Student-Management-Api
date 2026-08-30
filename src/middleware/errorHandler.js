const errorHandler = (error, req, res, next) => {
  if (error.code === 11000) {
    const field = Object.keys(error.keyValue)[0]
    return res.status(409).json({ message: `${field} already exists` })
  }

  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map(item => item.message)
    return res.status(400).json({ message: messages[0] })
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid id' })
  }

  res.status(error.status || 500).json({
    message: error.message || 'Server error'
  })
}

module.exports = errorHandler
