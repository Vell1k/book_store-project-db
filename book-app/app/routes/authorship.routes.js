/**
 * @swagger
 * /api/authorships:
 *   post:
 *     summary: Create Authorship
 *     tags: [Authorships]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Authorship created
 *   get:
 *     summary: List all Authorship
 *     tags: [Authorships]
 *     responses:
 *       200:
 *         description: List of Authorship
 *   delete:
 *     summary: Delete all Authorship
 *     tags: [Authorships]
 *     responses:
 *       200:
 *         description: All Authorship deleted
 * /api/authorships/{id}:
 *   get:
 *     summary: Get Authorship by id
 *     tags: [Authorships]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Authorship found
 *   put:
 *     summary: Update Authorship by id
 *     tags: [Authorships]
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
 *         description: Authorship updated
 *   delete:
 *     summary: Delete Authorship by id
 *     tags: [Authorships]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Authorship deleted
 */

module.exports = app => {
  const controller = require("../controllers/authorship.controller.js");

  var router = require("express").Router();

  // Create a new Authorship
  router.post("/", controller.create);

  // Retrieve all Authorship
  router.get("/", controller.findAll);

  // Retrieve a single Authorship with id
  router.get("/:id", controller.findOne);

  // Update a Authorship with id
  router.put("/:id", controller.update);

  // Delete a Authorship with id
  router.delete("/:id", controller.delete);

  // Delete all Authorship
  router.delete("/", controller.deleteAll);

  app.use('/api/authorships', router);
  console.log('router for /api/authorships initialized');
};
