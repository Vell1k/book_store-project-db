module.exports = app => {
  const controller = require("../controllers/payment.controller.js");

  var router = require("express").Router();

  // Create a new Payment
  router.post("/", controller.create);

  // Retrieve all Payment
  router.get("/", controller.findAll);

  // Retrieve a single Payment with id
  router.get("/:id", controller.findOne);

  // Update a Payment with id
  router.put("/:id", controller.update);

  // Delete a Payment with id
  router.delete("/:id", controller.delete);

  // Delete all Payment
  router.delete("/", controller.deleteAll);

  app.use('/api/payments', router);
  console.log('router for /api/payments initialized');
};
