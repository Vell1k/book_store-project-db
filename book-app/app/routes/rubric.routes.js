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
