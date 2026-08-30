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
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      position: req.body.position,
      salary: req.body.salary,
      phone: req.body.phone,
      joiningDate: req.body.joiningDate,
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
    const employee = await Employee.findById(req.params.id)

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' })
    }

    if (req.body.name !== undefined) employee.name = req.body.name
    if (req.body.email !== undefined) employee.email = req.body.email
    if (req.body.department !== undefined) employee.department = req.body.department
    if (req.body.position !== undefined) employee.position = req.body.position
    if (req.body.salary !== undefined) employee.salary = req.body.salary
    if (req.body.phone !== undefined) employee.phone = req.body.phone
    if (req.body.joiningDate !== undefined) employee.joiningDate = req.body.joiningDate

    await employee.save()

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
