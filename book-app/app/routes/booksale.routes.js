/**
 * @swagger
 * /api/booksales:
 *   post:
 *     summary: Create BookSale
 *     tags: [BookSales]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: BookSale created
 *   get:
 *     summary: List all BookSale
 *     tags: [BookSales]
 *     responses:
 *       200:
 *         description: List of BookSale
 *   delete:
 *     summary: Delete all BookSale
 *     tags: [BookSales]
 *     responses:
 *       200:
 *         description: All BookSale deleted
 * /api/booksales/{id}:
 *   get:
 *     summary: Get BookSale by id
 *     tags: [BookSales]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: BookSale found
 *   put:
 *     summary: Update BookSale by id
 *     tags: [BookSales]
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
 *         description: BookSale updated
 *   delete:
 *     summary: Delete BookSale by id
 *     tags: [BookSales]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: BookSale deleted
 */

module.exports = app => {
  const controller = require("../controllers/booksale.controller.js");

  var router = require("express").Router();

  // Create a new BookSale
  router.post("/", controller.create);

  // Retrieve all BookSale
  router.get("/", controller.findAll);

  // Retrieve a single BookSale with id
  router.get("/:id", controller.findOne);

  // Update a BookSale with id
  router.put("/:id", controller.update);

  // Delete a BookSale with id
  router.delete("/:id", controller.delete);

  // Delete all BookSale
  router.delete("/", controller.deleteAll);

  app.use('/api/booksales', router);
  console.log('router for /api/booksales initialized');
};
