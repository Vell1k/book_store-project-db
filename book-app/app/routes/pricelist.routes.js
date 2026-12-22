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
