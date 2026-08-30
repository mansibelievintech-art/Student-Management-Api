const Employee = require('../models/Employee')

const getEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find().populate('createdBy', 'name email')
    res.json({ count: employees.length, employees })
  } catch (error) {
    next(error)
  }
}

const getEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id).populate('createdBy', 'name email')

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' })
    }

    res.json({ employee })
  } catch (error) {
    next(error)
  }
}

const createEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.create({
      ...req.body,
      createdBy: req.user._id
    })

    res.status(201).json({
      message: 'Employee created successfully',
      employee
    })
  } catch (error) {
    next(error)
  }
}

const updateEmployee = async (req, res, next) => {
  try {
    const allowedFields = ['name', 'email', 'department', 'position', 'salary', 'phone', 'joiningDate']
    const updates = {}

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field]
      }
    })

    const employee = await Employee.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    })

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' })
    }

    res.json({ message: 'Employee updated successfully', employee })
  } catch (error) {
    next(error)
  }
}

const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id)

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' })
    }

    res.json({ message: 'Employee deleted successfully' })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee
}
