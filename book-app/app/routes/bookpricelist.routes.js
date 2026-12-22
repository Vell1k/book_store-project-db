/**
 * @swagger
 * /api/bookpricelists:
 *   post:
 *     summary: Create BookPriceList
 *     tags: [BookPriceLists]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: BookPriceList created
 *   get:
 *     summary: List all BookPriceList
 *     tags: [BookPriceLists]
 *     responses:
 *       200:
 *         description: List of BookPriceList
 *   delete:
 *     summary: Delete all BookPriceList
 *     tags: [BookPriceLists]
 *     responses:
 *       200:
 *         description: All BookPriceList deleted
 * /api/bookpricelists/{id}:
 *   get:
 *     summary: Get BookPriceList by id
 *     tags: [BookPriceLists]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: BookPriceList found
 *   put:
 *     summary: Update BookPriceList by id
 *     tags: [BookPriceLists]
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
 *         description: BookPriceList updated
 *   delete:
 *     summary: Delete BookPriceList by id
 *     tags: [BookPriceLists]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: BookPriceList deleted
 */

module.exports = app => {
  const controller = require("../controllers/bookpricelist.controller.js");

  var router = require("express").Router();

  // Create a new BookPriceList
  router.post("/", controller.create);

  // Retrieve all BookPriceList
  router.get("/", controller.findAll);

  // Retrieve a single BookPriceList with id
  router.get("/:id", controller.findOne);

  // Update a BookPriceList with id
  router.put("/:id", controller.update);

  // Delete a BookPriceList with id
  router.delete("/:id", controller.delete);

  // Delete all BookPriceList
  router.delete("/", controller.deleteAll);

  app.use('/api/bookpricelists', router);
  console.log('router for /api/bookpricelists initialized');
};
