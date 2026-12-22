/**
 * @swagger
 * /api/sales:
 *   post:
 *     summary: Create Sale
 *     tags: [Sales]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Sale created
 *   get:
 *     summary: List all Sale
 *     tags: [Sales]
 *     responses:
 *       200:
 *         description: List of Sale
 *   delete:
 *     summary: Delete all Sale
 *     tags: [Sales]
 *     responses:
 *       200:
 *         description: All Sale deleted
 * /api/sales/{id}:
 *   get:
 *     summary: Get Sale by id
 *     tags: [Sales]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Sale found
 *   put:
 *     summary: Update Sale by id
 *     tags: [Sales]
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
 *         description: Sale updated
 *   delete:
 *     summary: Delete Sale by id
 *     tags: [Sales]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Sale deleted
 */

module.exports = app => {
  const controller = require("../controllers/sale.controller.js");

  var router = require("express").Router();

  // Create a new Sale
  router.post("/", controller.create);

  // Retrieve all Sale
  router.get("/", controller.findAll);

  // Retrieve a single Sale with id
  router.get("/:id", controller.findOne);

  // Update a Sale with id
  router.put("/:id", controller.update);

  // Delete a Sale with id
  router.delete("/:id", controller.delete);

  // Delete all Sale
  router.delete("/", controller.deleteAll);

  app.use('/api/sales', router);
  console.log('router for /api/sales initialized');
};
