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
