/**
 * @swagger
 * /api/issues:
 *   post:
 *     summary: Create Issue
 *     tags: [Issues]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Issue created
 *   get:
 *     summary: List all Issue
 *     tags: [Issues]
 *     responses:
 *       200:
 *         description: List of Issue
 *   delete:
 *     summary: Delete all Issue
 *     tags: [Issues]
 *     responses:
 *       200:
 *         description: All Issue deleted
 * /api/issues/{id}:
 *   get:
 *     summary: Get Issue by id
 *     tags: [Issues]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Issue found
 *   put:
 *     summary: Update Issue by id
 *     tags: [Issues]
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
 *         description: Issue updated
 *   delete:
 *     summary: Delete Issue by id
 *     tags: [Issues]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Issue deleted
 */

module.exports = app => {
  const controller = require("../controllers/issue.controller.js");

  var router = require("express").Router();

  // Create a new Issue
  router.post("/", controller.create);

  // Retrieve all Issue
  router.get("/", controller.findAll);

  // Retrieve a single Issue with id
  router.get("/:id", controller.findOne);

  // Update a Issue with id
  router.put("/:id", controller.update);

  // Delete a Issue with id
  router.delete("/:id", controller.delete);

  // Delete all Issue
  router.delete("/", controller.deleteAll);

  app.use('/api/issues', router);
  console.log('router for /api/issues initialized');
};
