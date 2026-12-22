const db = require("../models");
const { QueryTypes } = require("sequelize");

// 1. Книги заданной рубрики (маппинг на Book)
exports.getBooksByRubric = (req, res) => {
  const rubricId = req.params.rubricId;
  db.sequelize.query(
    'SELECT b.* FROM books b INNER JOIN rubrics r ON r.id = b.rubric_id WHERE r.id = :rubricId',
    {
      model: db.book,
      mapToModel: true,
      replacements: { rubricId },
      type: QueryTypes.SELECT
    }
  )
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 2. Книги заданного издательства (маппинг на Book)
exports.getBooksByPublisher = (req, res) => {
  const publisherId = req.params.publisherId;
  db.sequelize.query(
    'SELECT b.* FROM books b INNER JOIN publishers p ON p.id = b.publisher_id WHERE p.id = :publisherId',
    {
      model: db.book,
      mapToModel: true,
      replacements: { publisherId },
      type: QueryTypes.SELECT
    }
  )
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 3. Книги заданного автора (через authorships)
exports.getBooksByAuthor = (req, res) => {
  const authorId = req.params.authorId;
  db.sequelize.query(
    'SELECT b.* FROM books b INNER JOIN authorships a ON a.book_id = b.id WHERE a.author_id = :authorId',
    {
      model: db.book,
      mapToModel: true,
      replacements: { authorId },
      type: QueryTypes.SELECT
    }
  )
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 4. Родительская товарная группа для заданной (self-join, маппинг на GoodsGroup)
exports.getParentGoodsGroup = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    'SELECT parent.* FROM goodsgroups child LEFT JOIN goodsgroups parent ON child.base_goods_group = parent.id WHERE child.id = :id',
    {
      model: db.goodsGroup,
      mapToModel: true,
      replacements: { id },
      type: QueryTypes.SELECT
    }
  )
    .then(data => res.send(data[0] || null))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 5. Название товарной группы по её id (SELECT без маппинга)
exports.getGoodsGroupNameById = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(
    'SELECT name FROM goodsgroups WHERE id = :id',
    {
      replacements: { id },
      type: QueryTypes.SELECT
    }
  )
    .then(data => res.send({ name: data[0] ? data[0].name : 'NO_NAME_ERROR' }))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 6. Сотрудник-кассир по id платежа (маппинг на Employee)
exports.getEmployeeByPayment = (req, res) => {
  const paymentId = req.params.paymentId;
  db.sequelize.query(
    'SELECT e.* FROM employees e INNER JOIN payments p ON p.cashier_id = e.id WHERE p.id = :paymentId',
    {
      model: db.employee,
      mapToModel: true,
      replacements: { paymentId },
      type: QueryTypes.SELECT
    }
  )
    .then(data => res.send(data[0] || null))
    .catch(err => res.status(500).send({ message: err.message }));
};