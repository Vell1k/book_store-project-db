/**
 * @swagger
 * /api/publishers:
 *   post:
 *     summary: Create Publisher
 *     tags: [Publishers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Publisher created
 *   get:
 *     summary: List all Publisher
 *     tags: [Publishers]
 *     responses:
 *       200:
 *         description: List of Publisher
 *   delete:
 *     summary: Delete all Publisher
 *     tags: [Publishers]
 *     responses:
 *       200:
 *         description: All Publisher deleted
 * /api/publishers/{id}:
 *   get:
 *     summary: Get Publisher by id
 *     tags: [Publishers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Publisher found
 *   put:
 *     summary: Update Publisher by id
 *     tags: [Publishers]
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
 *         description: Publisher updated
 *   delete:
 *     summary: Delete Publisher by id
 *     tags: [Publishers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Publisher deleted
 */

module.exports = app => {
  const controller = require("../controllers/publisher.controller.js");

  var router = require("express").Router();

  // Create a new Publisher
  router.post("/", controller.create);

  // Retrieve all Publisher
  router.get("/", controller.findAll);

  // Retrieve a single Publisher with id
  router.get("/:id", controller.findOne);

  // Update a Publisher with id
  router.put("/:id", controller.update);

  // Delete a Publisher with id
  router.delete("/:id", controller.delete);

  // Delete all Publisher
  router.delete("/", controller.deleteAll);

  app.use('/api/publishers', router);
  console.log('router for /api/publishers initialized');
};
