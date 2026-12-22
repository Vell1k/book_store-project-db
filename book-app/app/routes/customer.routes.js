/**
 * @swagger
 * /api/customers:
 *   post:
 *     summary: Create Customer
 *     tags: [Customers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Customer created
 *   get:
 *     summary: List all Customer
 *     tags: [Customers]
 *     responses:
 *       200:
 *         description: List of Customer
 *   delete:
 *     summary: Delete all Customer
 *     tags: [Customers]
 *     responses:
 *       200:
 *         description: All Customer deleted
 * /api/customers/{id}:
 *   get:
 *     summary: Get Customer by id
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Customer found
 *   put:
 *     summary: Update Customer by id
 *     tags: [Customers]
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
 *         description: Customer updated
 *   delete:
 *     summary: Delete Customer by id
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Customer deleted
 */

module.exports = app => {
  const controller = require("../controllers/customer.controller.js");

  var router = require("express").Router();

  // Create a new Customer
  router.post("/", controller.create);

  // Retrieve all Customer
  router.get("/", controller.findAll);

  // Retrieve a single Customer with id
  router.get("/:id", controller.findOne);

  // Update a Customer with id
  router.put("/:id", controller.update);

  // Delete a Customer with id
  router.delete("/:id", controller.delete);

  // Delete all Customer
  router.delete("/", controller.deleteAll);

  app.use('/api/customers', router);
  console.log('router for /api/customers initialized');
};
