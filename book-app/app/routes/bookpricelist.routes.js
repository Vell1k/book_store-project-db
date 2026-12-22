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
