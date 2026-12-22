module.exports = app => {
  const controller = require("../controllers/booksale.controller.js");

  var router = require("express").Router();

  // Create a new BookSale
  router.post("/", controller.create);

  // Retrieve all BookSale
  router.get("/", controller.findAll);

  // Retrieve a single BookSale with id
  router.get("/:id", controller.findOne);

  // Update a BookSale with id
  router.put("/:id", controller.update);

  // Delete a BookSale with id
  router.delete("/:id", controller.delete);

  // Delete all BookSale
  router.delete("/", controller.deleteAll);

  app.use('/api/booksales', router);
  console.log('router for /api/booksales initialized');
};
