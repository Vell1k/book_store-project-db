/**
 * @swagger
 * /api/authors:
 *   post:
 *     summary: Create Author
 *     tags: [Authors]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Author created
 *   get:
 *     summary: List all Author
 *     tags: [Authors]
 *     responses:
 *       200:
 *         description: List of Author
 *   delete:
 *     summary: Delete all Author
 *     tags: [Authors]
 *     responses:
 *       200:
 *         description: All Author deleted
 * /api/authors/{id}:
 *   get:
 *     summary: Get Author by id
 *     tags: [Authors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Author found
 *   put:
 *     summary: Update Author by id
 *     tags: [Authors]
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
 *         description: Author updated
 *   delete:
 *     summary: Delete Author by id
 *     tags: [Authors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Author deleted
 */

module.exports = app => {
  const controller = require("../controllers/author.controller.js");

  var router = require("express").Router();

  // Create a new Author
  router.post("/", controller.create);

  // Retrieve all Author
  router.get("/", controller.findAll);

  // Retrieve a single Author with id
  router.get("/:id", controller.findOne);

  // Update a Author with id
  router.put("/:id", controller.update);

  // Delete a Author with id
  router.delete("/:id", controller.delete);

  // Delete all Author
  router.delete("/", controller.deleteAll);

  app.use('/api/authors', router);
  console.log('router for /api/authors initialized');
};
