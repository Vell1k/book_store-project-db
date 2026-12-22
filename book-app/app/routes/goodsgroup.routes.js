/**
 * @swagger
 * /api/goodsgroups:
 *   post:
 *     summary: Create GoodsGroup
 *     tags: [GoodsGroups]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: GoodsGroup created
 *   get:
 *     summary: List all GoodsGroup
 *     tags: [GoodsGroups]
 *     responses:
 *       200:
 *         description: List of GoodsGroup
 *   delete:
 *     summary: Delete all GoodsGroup
 *     tags: [GoodsGroups]
 *     responses:
 *       200:
 *         description: All GoodsGroup deleted
 * /api/goodsgroups/{id}:
 *   get:
 *     summary: Get GoodsGroup by id
 *     tags: [GoodsGroups]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: GoodsGroup found
 *   put:
 *     summary: Update GoodsGroup by id
 *     tags: [GoodsGroups]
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
 *         description: GoodsGroup updated
 *   delete:
 *     summary: Delete GoodsGroup by id
 *     tags: [GoodsGroups]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: GoodsGroup deleted
 */

module.exports = app => {
  const goodsgroup = require("../controllers/goodsgroup.controller.js");

  var router = require("express").Router();

  // Create a new GoodsGroup
  router.post("/", goodsgroup.create);

  // Retrieve all GoodsGroup
  router.get("/", goodsgroup.findAll);

  // Retrieve a single GoodsGroup with id
  router.get("/:id", goodsgroup.findOne);

  // Update a GoodsGroup with id
  router.put("/:id", goodsgroup.update);

  // Delete a GoodsGroup with id
  router.delete("/:id", goodsgroup.delete);

  // Delete all GoodsGroup
  router.delete("/", goodsgroup.deleteAll);

  app.use('/api/goodsgroups', router);
  console.log('router for /api/goodsgroups initialized');
};