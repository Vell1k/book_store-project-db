/**
 * @swagger
 * /api/reports/books-by-rubric/{rubricId}:
 *   get:
 *     summary: Get books by rubric id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: rubricId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of books
 * /api/reports/books-by-author/{authorId}:
 *   get:
 *     summary: Get books by author id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: authorId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of books
 * /api/reports/books-by-publisher/{publisherId}:
 *   get:
 *     summary: Get books by publisher id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: publisherId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of books
 * /api/reports/goodsgroup-parent/{id}:
 *   get:
 *     summary: Get parent goods group by child id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Parent goods group
 * /api/reports/goodsgroup-name/{id}:
 *   get:
 *     summary: Get goods group name by id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Goods group name
 * /api/reports/employee-by-payment/{paymentId}:
 *   get:
 *     summary: Get employee by payment id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: paymentId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Employee object
 */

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