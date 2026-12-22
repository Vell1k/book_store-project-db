module.exports = app => {
  const book = require("../controllers/book.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Book:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         title:
   *           type: string
   *           example: Test book 1
   *         rubricId:
   *           type: integer
   *           example: 1
   *         isbn:
   *           type: string
   *           example: "978-3-16-148410-0"
   *         publishYear:
   *           type: integer
   *           example: 2024
   *         pages:
   *           type: integer
   *           example: 320
   *         binding:
   *           type: string
   *           example: hardcover
   *         description:
   *           type: string
   *           example: Book description
   *         publisherId:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/books:
   *   post:
   *     summary: Create a new Book
   *     tags: [Books]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Book'
   *     responses:
   *       200:
   *         description: Book created
   */
  router.post("/", book.create);

  /**
   * @swagger
   * /api/books:
   *   get:
   *     summary: Retrieve a list of books
   *     tags: [Books]
   *     responses:
   *       200:
   *         description: A list of books
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Book'
   */
  router.get("/", book.findAll);

  /**
   * @swagger
   * /api/books/paged:
   *   get:
   *     summary: Retrieve a paged list of books
   *     tags: [Books]
   *     parameters:
   *       - in: query
   *         name: page
   *         required: false
   *         schema:
   *           type: integer
   *           format: int64
   *         description: page number
   *       - in: query
   *         name: size
   *         required: false
   *         schema:
   *           type: integer
   *           format: int64
   *         description: page size
   *     responses:
   *       200:
   *         description: A paged list of books
   */
  router.get("/paged", book.findAllPaged);

  /**
   * @swagger
   * /api/books/{id}/rubricname:
   *   get:
   *     summary: Get rubric name by book id
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Book ID
   *     responses:
   *       200:
   *         description: Rubric name
   */
  router.get("/:id/rubricname", book.getRubricName);

  /**
   * @swagger
   * /api/books/{id}/rubric:
   *   get:
   *     summary: Get full rubric object by book id
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Book ID
   *     responses:
   *       200:
   *         description: Rubric object
   */
  router.get("/:id/rubric", book.getRubric);

  /**
   * @swagger
   * /api/books/{id}:
   *   get:
   *     summary: Retrieve a single book by id
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *           format: int64
   *         description: Book ID
   *     responses:
   *       200:
   *         description: A single book
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Book'
   */
  router.get("/:id", book.findOne);

  /**
   * @swagger
   * /api/books/{id}:
   *   put:
   *     summary: Update a book by id
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Book'
   *     responses:
   *       200:
   *         description: Book updated
   */
  router.put("/:id", book.update);

  /**
   * @swagger
   * /api/books/{id}:
   *   delete:
   *     summary: Delete a book by id
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Book deleted
   */
  router.delete("/:id", book.delete);

  /**
   * @swagger
   * /api/books:
   *   delete:
   *     summary: Delete all books
   *     tags: [Books]
   *     responses:
   *       200:
   *         description: All books deleted
   */
  router.delete("/", book.deleteAll);

  app.use('/api/books', router);
  console.log('router for /api/books initialized');
};