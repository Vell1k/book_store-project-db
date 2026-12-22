/**
 * @swagger
 * /api/rubrics:
 *   post:
 *     summary: Create Rubric
 *     tags: [Rubrics]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Rubric created
 *   get:
 *     summary: List all Rubric
 *     tags: [Rubrics]
 *     responses:
 *       200:
 *         description: List of Rubric
 *   delete:
 *     summary: Delete all Rubric
 *     tags: [Rubrics]
 *     responses:
 *       200:
 *         description: All Rubric deleted
 * /api/rubrics/{id}:
 *   get:
 *     summary: Get Rubric by id
 *     tags: [Rubrics]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Rubric found
 *   put:
 *     summary: Update Rubric by id
 *     tags: [Rubrics]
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
 *         description: Rubric updated
 *   delete:
 *     summary: Delete Rubric by id
 *     tags: [Rubrics]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Rubric deleted
 */

module.exports = app => {
  const controller = require("../controllers/rubric.controller.js");

  var router = require("express").Router();

  // Create a new Rubric
  router.post("/", controller.create);

  // Retrieve all Rubric
  router.get("/", controller.findAll);

  // Retrieve a single Rubric with id
  router.get("/:id", controller.findOne);

  // Update a Rubric with id
  router.put("/:id", controller.update);

  // Delete a Rubric with id
  router.delete("/:id", controller.delete);

  // Delete all Rubric
  router.delete("/", controller.deleteAll);

  app.use('/api/rubrics', router);
  console.log('router for /api/rubrics initialized');
};
