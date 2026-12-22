/**
 * @swagger
 * /api/payments:
 *   post:
 *     summary: Create Payment
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Payment created
 *   get:
 *     summary: List all Payment
 *     tags: [Payments]
 *     responses:
 *       200:
 *         description: List of Payment
 *   delete:
 *     summary: Delete all Payment
 *     tags: [Payments]
 *     responses:
 *       200:
 *         description: All Payment deleted
 * /api/payments/{id}:
 *   get:
 *     summary: Get Payment by id
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Payment found
 *   put:
 *     summary: Update Payment by id
 *     tags: [Payments]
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
 *         description: Payment updated
 *   delete:
 *     summary: Delete Payment by id
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Payment deleted
 */

module.exports = app => {
  const controller = require("../controllers/payment.controller.js");

  var router = require("express").Router();

  // Create a new Payment
  router.post("/", controller.create);

  // Retrieve all Payment
  router.get("/", controller.findAll);

  // Retrieve a single Payment with id
  router.get("/:id", controller.findOne);

  // Update a Payment with id
  router.put("/:id", controller.update);

  // Delete a Payment with id
  router.delete("/:id", controller.delete);

  // Delete all Payment
  router.delete("/", controller.deleteAll);

  app.use('/api/payments', router);
  console.log('router for /api/payments initialized');
};
