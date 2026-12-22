/**
 * @swagger
 * /api/pricelists:
 *   post:
 *     summary: Create PriceList
 *     tags: [PriceLists]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: PriceList created
 *   get:
 *     summary: List all PriceList
 *     tags: [PriceLists]
 *     responses:
 *       200:
 *         description: List of PriceList
 *   delete:
 *     summary: Delete all PriceList
 *     tags: [PriceLists]
 *     responses:
 *       200:
 *         description: All PriceList deleted
 * /api/pricelists/{id}:
 *   get:
 *     summary: Get PriceList by id
 *     tags: [PriceLists]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: PriceList found
 *   put:
 *     summary: Update PriceList by id
 *     tags: [PriceLists]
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
 *         description: PriceList updated
 *   delete:
 *     summary: Delete PriceList by id
 *     tags: [PriceLists]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: PriceList deleted
 */

module.exports = app => {
  const controller = require("../controllers/pricelist.controller.js");

  var router = require("express").Router();

  // Create a new PriceList
  router.post("/", controller.create);

  // Retrieve all PriceList
  router.get("/", controller.findAll);

  // Retrieve a single PriceList with id
  router.get("/:id", controller.findOne);

  // Update a PriceList with id
  router.put("/:id", controller.update);

  // Delete a PriceList with id
  router.delete("/:id", controller.delete);

  // Delete all PriceList
  router.delete("/", controller.deleteAll);

  app.use('/api/pricelists', router);
  console.log('router for /api/pricelists initialized');
};
