const dotenv = require('dotenv')

dotenv.config()

const app = require('./src/app')
const connectDatabase = require('./src/config/database')

const port = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectDatabase()
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`)
    })
  } catch (error) {
    console.log(error.message)
    process.exit(1)
  }
}

startServer()
