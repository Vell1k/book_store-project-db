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
