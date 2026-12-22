module.exports = app => {
  const controller = require("../controllers/book.controller.js");

  var router = require("express").Router();

  // Create a new Book
  router.post("/", controller.create);

  // Retrieve all Book
  router.get("/", controller.findAll);

  // Retrieve a single Book with id
  router.get("/:id", controller.findOne);

  // Update a Book with id
  router.put("/:id", controller.update);

  // Delete a Book with id
  router.delete("/:id", controller.delete);

  // Delete all Book
  router.delete("/", controller.deleteAll);

  // Get rubric name for book
  router.get("/:id/rubricname", controller.getRubricName);

  // Get full rubric object for book
  router.get("/:id/rubric", controller.getRubric);

  app.use('/api/books', router);
  console.log('router for /api/books initialized');
};
