const express = require('express')
const {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee
} = require('../controllers/employeeController')
const { protect, adminOnly } = require('../middleware/auth')

const router = express.Router()

router.use(protect)

router.get('/', getEmployees)
router.get('/:id', getEmployee)
router.post('/', createEmployee)
router.put('/:id', updateEmployee)
router.delete('/:id', adminOnly, deleteEmployee)

module.exports = router
