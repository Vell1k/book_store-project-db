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
