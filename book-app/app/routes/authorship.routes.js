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
