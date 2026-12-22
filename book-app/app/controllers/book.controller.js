const { QueryTypes } = require("sequelize");
const db = require("../models");
const Entity = db.book;
const Op = db.Sequelize.Op;

// Create and Save a new Book
exports.create = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    res.status(400).send({
      message: "Content can not be empty!"
    });
    return;
  }

  Entity.create(req.body)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Book."
      });
    });
};

// Retrieve all Book from the database.
exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = (name && Entity.rawAttributes.name)
    ? { name: { [Op.iLike]: `%${name}%` } }
    : null;

  Entity.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving Book."
      });
    });
};

// Find a single Book with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Entity.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Book with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Book with id=" + id
      });
    });
};

// Update a Book by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Entity.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Book was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Book with id=${id}. Maybe Book was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Book with id=" + id
      });
    });
};

// Delete a Book with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Entity.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Book was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete Book with id=${id}. Maybe Book was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Book with id=" + id
      });
    });
};

// Delete all Book from the database.
exports.deleteAll = (req, res) => {
  Entity.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Book were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all Book."
      });
    });
};

// 1. Получить название рубрики (категории) для книги с заданным id
// Вариант со строковой подстановкой ${id}
exports.getRubricName = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    `SELECT r.name FROM rubrics r LEFT JOIN books b ON r.id = b.rubric_id WHERE b.id = ${id}`,
    {
      type: QueryTypes.SELECT,
    }
  )
    .then(result => {
      res.send({
        name: `${result[0] && result[0].name ? result[0].name : 'NO_NAME_ERROR'}`
      });
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while getting book rubric name."
      });
    });
};

// 2. Получить всю запись о рубрике для книги с заданным id
// Вариант с параметрами замещения replacements и маппингом на модель 
exports.getRubric = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    'SELECT r.* FROM rubrics r LEFT JOIN books b ON r.id = b.rubric_id WHERE b.id = :id',
    {
      model: db.rubric,
      mapToModel: true,
      replacements: { id: id },
      type: QueryTypes.SELECT,
    }
  )
    .then(result => {
      console.log(JSON.stringify(result[0]));
      res.send(result[0]);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while getting book rubric."
      });
    });
};

// Retrieve all Books with pagination
exports.findAllPaged = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const size = parseInt(req.query.size) || 10;

  const offset = (page - 1) * size;

  try {
    const { count, rows } = await db.book.findAndCountAll({
      limit: size,
      offset: offset,
    });

    res.json({
      totalItems: count,
      totalPages: Math.ceil(count / size),
      currentPage: page,
      items: rows,
    });
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};