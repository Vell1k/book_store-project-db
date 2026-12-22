const db = require("../models");
const Entity = db.bookPriceList;
const Op = db.Sequelize.Op;

// Create and Save a new BookPriceList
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
        message: err.message || "Some error occurred while creating the BookPriceList."
      });
    });
};

// Retrieve all BookPriceList from the database.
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
        message: err.message || "Some error occurred while retrieving BookPriceList."
      });
    });
};

// Find a single BookPriceList with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Entity.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find BookPriceList with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving BookPriceList with id=" + id
      });
    });
};

// Update a BookPriceList by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Entity.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "BookPriceList was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update BookPriceList with id=${id}. Maybe BookPriceList was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating BookPriceList with id=" + id
      });
    });
};

// Delete a BookPriceList with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Entity.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "BookPriceList was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete BookPriceList with id=${id}. Maybe BookPriceList was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete BookPriceList with id=" + id
      });
    });
};

// Delete all BookPriceList from the database.
exports.deleteAll = (req, res) => {
  Entity.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} BookPriceList were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all BookPriceList."
      });
    });
};
