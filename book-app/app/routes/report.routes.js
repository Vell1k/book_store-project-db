module.exports = app => {
  const report = require("../controllers/report.controller.js");
  var router = require("express").Router();

  router.get("/books-by-rubric/:rubricId", report.getBooksByRubric);
  router.get("/books-by-publisher/:publisherId", report.getBooksByPublisher);
  router.get("/books-by-author/:authorId", report.getBooksByAuthor);
  router.get("/goodsgroup-parent/:id", report.getParentGoodsGroup);
  router.get("/goodsgroup-name/:id", report.getGoodsGroupNameById);
  router.get("/employee-by-payment/:paymentId", report.getEmployeeByPayment);

  app.use('/api/reports', router);
  console.log('router for /api/reports initialized');
};