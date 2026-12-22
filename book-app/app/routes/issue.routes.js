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
