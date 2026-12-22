module.exports = app => {
  const controller = require("../controllers/employee.controller.js");

  var router = require("express").Router();

  // Create a new Employee
  router.post("/", controller.create);

  // Retrieve all Employee
  router.get("/", controller.findAll);

  // Retrieve a single Employee with id
  router.get("/:id", controller.findOne);

  // Update a Employee with id
  router.put("/:id", controller.update);

  // Delete a Employee with id
  router.delete("/:id", controller.delete);

  // Delete all Employee
  router.delete("/", controller.deleteAll);

  app.use('/api/employees', router);
  console.log('router for /api/employees initialized');
};
