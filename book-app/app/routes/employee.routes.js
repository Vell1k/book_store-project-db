/**
 * @swagger
 * /api/employees:
 *   post:
 *     summary: Create Employee
 *     tags: [Employees]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Employee created
 *   get:
 *     summary: List all Employee
 *     tags: [Employees]
 *     responses:
 *       200:
 *         description: List of Employee
 *   delete:
 *     summary: Delete all Employee
 *     tags: [Employees]
 *     responses:
 *       200:
 *         description: All Employee deleted
 * /api/employees/{id}:
 *   get:
 *     summary: Get Employee by id
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Employee found
 *   put:
 *     summary: Update Employee by id
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Employee updated
 *   delete:
 *     summary: Delete Employee by id
 *     tags: [Employees]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Employee deleted
 */

module.exports = app => {
  const controller = require("../controllers/employee.controller.js");

  var router = require("express").Router();

  // Create a new Employee
  router.post("/", controller.create);

  // Retrieve all Employee
  router.get("/", controller.findAll);

  // Retrieve a single Employee with id
  router.get("/:id", controller.findOne);

  // Update a Employee with id
  router.put("/:id", controller.update);

  // Delete a Employee with id
  router.delete("/:id", controller.delete);

  // Delete all Employee
  router.delete("/", controller.deleteAll);

  app.use('/api/employees', router);
  console.log('router for /api/employees initialized');
};
